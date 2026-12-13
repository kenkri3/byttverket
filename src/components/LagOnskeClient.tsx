"use client";

import Link from "next/link";
import { useState } from "react";
import { sendOnske, kr } from "@/lib/api";
import type { Onske } from "@/lib/types";

const FAG_VALG = [
  "Snekker", "Elektriker", "Rørlegger", "Arkitekt", "Maler", "Murer", "Flislegger",
  "Interiørarkitekt", "Landskapsarkitekt", "Takstmann", "Bilmekaniker", "Fotograf",
  "Webutvikler", "Graving og transport", "Annet fag"
];

const inputCls = "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100";

export default function LagOnskeClient() {
  const [skjema, setSkjema] = useState({
    tittel: "",
    fag: "Snekker",
    onskerFag: "Elektriker",
    sted: "",
    verdiKr: "30000",
    tidsvindu: "Etter avtale",
    beskrivelse: ""
  });
  const [sender, setSender] = useState(false);
  const [feil, setFeil] = useState<string | null>(null);
  const [ferdig, setFerdig] = useState<Onske | null>(null);

  function oppdater(felt: keyof typeof skjema, verdi: string) {
    setSkjema((s) => ({ ...s, [felt]: verdi }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeil(null);
    setSender(true);
    const payload = { ...skjema, verdiKr: Number(skjema.verdiKr) || 0 };
    // Lokal kopi uansett (demo): oensket ligger i nettleseren selv om API-et er nede.
    try {
      const mine = JSON.parse(localStorage.getItem("byttverket-mine-onsker") || "[]");
      localStorage.setItem("byttverket-mine-onsker", JSON.stringify([{ ...payload, lokalTid: new Date().toISOString() }, ...mine]));
    } catch { /* localStorage utilgjengelig */ }
    try {
      const nytt = await sendOnske(payload);
      setFerdig(nytt);
    } catch (err) {
      setFeil(err instanceof Error ? err.message : "Sendingen feilet. Ønsket er lagret lokalt i nettleseren din (demo).");
    } finally {
      setSender(false);
    }
  }

  if (ferdig) {
    return (
      <div className="rounded-3xl border border-emerald-300 bg-emerald-50 p-6">
        <h2 className="text-xl font-extrabold text-emerald-950">Ønsket er ute på tavla ✓</h2>
        <p className="mt-2 text-sm leading-relaxed text-emerald-900">
          Backend-en bekreftet «{ferdig.tittel}» ({ferdig.sted}, ca. {kr(ferdig.verdiKr)}). I demoen lagres det i
          API-minnet og nullstilles ved redeploy — i produksjon persisteres det i databasen.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/onsketavla/" className="rounded-full bg-pine-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-pine-700">Se Ønsketavla</Link>
          <button type="button" onClick={() => { setFerdig(null); setSkjema({ tittel: "", fag: "Snekker", onskerFag: "Elektriker", sted: "", verdiKr: "30000", tidsvindu: "Etter avtale", beskrivelse: "" }); }}
            className="rounded-full border border-pine-900 px-5 py-2.5 text-sm font-bold text-pine-900 hover:bg-white">
            Legg inn et ønske til
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      {feil && (
        <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{feil}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-pine-950 sm:col-span-2">
          Overskrift på ønsket
          <input required value={skjema.tittel} onChange={(e) => oppdater("tittel", e.target.value)} placeholder="F.eks. Snekker ønsker elektriker til hytte i Rauland" className={inputCls} maxLength={120} />
        </label>
        <label className="block text-sm font-semibold text-pine-950">
          Ditt fag
          <select value={skjema.fag} onChange={(e) => oppdater("fag", e.target.value)} className={inputCls}>
            {FAG_VALG.map((f) => <option key={f}>{f}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-pine-950">
          Jeg ønsker
          <select value={skjema.onskerFag} onChange={(e) => oppdater("onskerFag", e.target.value)} className={inputCls}>
            {FAG_VALG.map((f) => <option key={f}>{f}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-pine-950">
          Sted
          <input required value={skjema.sted} onChange={(e) => oppdater("sted", e.target.value)} placeholder="F.eks. Tønsberg, Vestfold" className={inputCls} maxLength={80} />
        </label>
        <label className="block text-sm font-semibold text-pine-950">
          Ca. bytteverdi (kr)
          <input type="number" min={0} step={500} value={skjema.verdiKr} onChange={(e) => oppdater("verdiKr", e.target.value)} className={inputCls} />
        </label>
        <label className="block text-sm font-semibold text-pine-950 sm:col-span-2">
          Tidsvindu
          <input value={skjema.tidsvindu} onChange={(e) => oppdater("tidsvindu", e.target.value)} placeholder="F.eks. Februar-mars 2027" className={inputCls} maxLength={60} />
        </label>
        <label className="block text-sm font-semibold text-pine-950 sm:col-span-2">
          Beskrivelse — hva tilbyr du i bytte?
          <textarea required value={skjema.beskrivelse} onChange={(e) => oppdater("beskrivelse", e.target.value)} rows={4} placeholder="Fortell kort hva jobben gjelder, og hva du kan gi i bytte (timer, materialer, to jobber splittet opp …)." className={inputCls} maxLength={600} />
          <span className="mt-1 block text-xs font-normal text-stone-500">{skjema.beskrivelse.length}/600 tegn · Demo: sendes til åpen backend uten innlogging.</span>
        </label>
      </div>
      <button type="submit" disabled={sender} className="mt-5 rounded-full bg-pine-900 px-6 py-3 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-50">
        {sender ? "Sender til backend …" : "Publiser ønske på tavla →"}
      </button>
    </form>
  );
}
