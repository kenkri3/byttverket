"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { sendOnske, aiFormuler, kr } from "@/lib/api";
import type { Onske } from "@/lib/types";

const FAG_VALG = [
  "Snekker", "Elektriker", "Rørlegger", "Arkitekt", "Maler", "Murer", "Flislegger",
  "Interiørarkitekt", "Landskapsarkitekt", "Takstmann", "Bilmekaniker", "Fotograf",
  "Webutvikler", "Webdesign", "Graving og transport", "Privatperson", "Annet fag"
];

const inputCls = "mt-1 min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100";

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

  // AI-hjelp til formulering (DeepSeek via backend)
  const [aiUtkast, setAiUtkast] = useState("");
  const [aiLaster, setAiLaster] = useState(false);
  const [aiFeil, setAiFeil] = useState<string | null>(null);
  const [aiMelding, setAiMelding] = useState<string | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const hent = (nøkkel: string) => p.get(nøkkel);
    setSkjema((s) => {
      const neste = { ...s };
      const tittel = hent("tittel");
      const fag = hent("fag");
      const onskerFag = hent("onskerFag");
      const sted = hent("sted");
      const verdiKr = hent("verdiKr");
      const tidsvindu = hent("tidsvindu");
      const beskrivelse = hent("beskrivelse");
      if (tittel) neste.tittel = tittel;
      if (fag) neste.fag = fag;
      if (onskerFag) neste.onskerFag = onskerFag;
      if (sted) neste.sted = sted;
      if (verdiKr) neste.verdiKr = verdiKr;
      if (tidsvindu) neste.tidsvindu = tidsvindu;
      if (beskrivelse) neste.beskrivelse = beskrivelse;
      return neste;
    });
  }, []);

  const [fagValg, setFagValg] = useState<string[]>(FAG_VALG);
  useEffect(() => {
    setFagValg((velg) => {
      const ut = [...velg];
      if (skjema.fag && !ut.includes(skjema.fag)) ut.push(skjema.fag);
      if (skjema.onskerFag && !ut.includes(skjema.onskerFag)) ut.push(skjema.onskerFag);
      return ut;
    });
  }, [skjema.fag, skjema.onskerFag]);

  function oppdater(felt: keyof typeof skjema, verdi: string) {
    setSkjema((s) => ({ ...s, [felt]: verdi }));
  }

  async function aiHjelp() {
    setAiFeil(null);
    setAiMelding(null);
    if (aiUtkast.trim().length < 10) {
      setAiFeil("Skriv noen ord om ønsket først — hva trenger du, og hva kan du tilby tilbake? — så formulerer Aina det for deg.");
      return;
    }
    setAiLaster(true);
    try {
      const resultat = await aiFormuler({ tekst: aiUtkast.trim(), fag: skjema.fag, onskerFag: skjema.onskerFag });
      setSkjema((s) => ({
        ...s,
        tittel: resultat.tittel || s.tittel,
        beskrivelse: resultat.beskrivelse || s.beskrivelse,
        verdiKr: resultat.verdiForslag > 0 ? String(resultat.verdiForslag) : s.verdiKr
      }));
      setAiMelding("AI-utkast lagt inn i skjemaet — les gjennom og juster før du publiserer.");
    } catch (err) {
      setAiFeil(err instanceof Error ? err.message : "AI-hjelpen feilet. Skriv ønsket selv under.");
    } finally {
      setAiLaster(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeil(null);
    setSender(true);
    const payload = { ...skjema, verdiKr: Number(skjema.verdiKr) || 0 };
    // Lokal kopi uansett (demo): ønsket ligger i nettleseren selv om API-et er nede.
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
          <button type="button" onClick={() => { setFerdig(null); setSkjema({ tittel: "", fag: "Snekker", onskerFag: "Elektriker", sted: "", verdiKr: "30000", tidsvindu: "Etter avtale", beskrivelse: "" }); setAiUtkast(""); setAiMelding(null); }}
            className="rounded-full border border-pine-900 px-5 py-2.5 text-sm font-bold text-pine-900 hover:bg-white">
            Legg inn et ønske til
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="rounded-3xl border border-pine-700 bg-pine-50 p-5 shadow-sm" aria-label="AI-hjelp til formulering">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine-900 text-white" aria-hidden>✦</span>
          <div>
            <h2 className="font-extrabold text-pine-950">Sliter du med ordlyden? La Aina formulere</h2>
            <p className="text-sm text-stone-600">Skriv grovt hva du trenger og hva du tilbyr — AI-en gjør det til en klar overskrift, beskrivelse og et verdianslag.</p>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <label htmlFor="ai-utkast" className="sr-only">Grovt utkast til ønsket</label>
          <textarea
            id="ai-utkast"
            value={aiUtkast}
            onChange={(e) => setAiUtkast(e.target.value)}
            rows={3}
            maxLength={800}
            placeholder="F.eks.: trenger nytt el-anlegg på hytta til sommeren, er snekker og kan bygge terrasse tilbake …"
          className="w-full rounded-2xl border border-stone-300 bg-white px-3.5 py-2.5 text-base outline-none focus:border-pine-700"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => void aiHjelp()} disabled={aiLaster} className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-50 sm:w-auto">
              {aiLaster ? "Aina formulerer …" : "✦ Formuler med AI"}
            </button>
            {aiMelding && <span className="text-sm font-medium text-emerald-800">{aiMelding}</span>}
          </div>
          {aiFeil && <p className="text-sm font-medium text-red-700" role="alert">{aiFeil}</p>}
        </div>
      </section>

      <form onSubmit={onSubmit} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
        {feil && (
          <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{feil}</p>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-pine-950 sm:col-span-2">
            Overskrift på ønsket
            <input required value={skjema.tittel} onChange={(e) => oppdater("tittel", e.target.value)} placeholder="F.eks. Snekker ønsker elektriker til hytte i Rauland" className={inputCls} maxLength={120} />
          </label>
          <label className="block text-sm font-semibold text-pine-950">
            Ditt fag
            <select value={skjema.fag} onChange={(e) => oppdater("fag", e.target.value)} className={inputCls}>
              {fagValg.map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold text-pine-950">
            Jeg ønsker
            <select value={skjema.onskerFag} onChange={(e) => oppdater("onskerFag", e.target.value)} className={inputCls}>
              {fagValg.map((f) => <option key={f}>{f}</option>)}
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
        <button type="submit" disabled={sender} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-pine-900 px-6 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-50 sm:w-auto">
          {sender ? "Sender til backend …" : "Publiser ønske på tavla →"}
        </button>
      </form>
    </div>
  );
}
