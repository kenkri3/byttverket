"use client";

import { useCallback, useEffect, useState } from "react";
import { API_URL, hentHelse, hentOnsker, hentProfiler } from "@/lib/api";

const ENDEPUNKTER = [
  { sti: "/", navn: "API-oversikt (JSON)" },
  { sti: "/api/health", navn: "Helsestatus" },
  { sti: "/api/profiler", navn: "Alle profiler" },
  { sti: "/api/profiler/ole-snekker", navn: "Én profil (eksempel)" },
  { sti: "/api/onsker", navn: "Alle ønsker på tavla" },
  { sti: "/api/prosjekter", navn: "Samarbeidsprosjekter" },
  { sti: "/api/kategorier", navn: "Kategorier" }
];

function formaterTid(iso: string): string {
  try {
    return new Intl.DateTimeFormat("nb-NO", { dateStyle: "medium", timeStyle: "medium" }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function BackendClient() {
  const [laster, setLaster] = useState(true);
  const [live, setLive] = useState(false);
  const [startTid, setStartTid] = useState("");
  const [tid, setTid] = useState("");
  const [antallProfiler, setAntallProfiler] = useState(12);
  const [antallOnsker, setAntallOnsker] = useState(8);
  const [aiAktiv, setAiAktiv] = useState(false);
  const [aiModell, setAiModell] = useState("");

  const oppdater = useCallback(async () => {
    setLaster(true);
    const [h, p, o] = await Promise.all([hentHelse(), hentProfiler(), hentOnsker()]);
    setLive(h.live);
    if (h.helse) {
      setStartTid(h.helse.startTid);
      setTid(h.helse.tid);
      setAiAktiv(Boolean(h.helse.ai?.aktiv));
      setAiModell(h.helse.ai?.modell || "");
    }
    setAntallProfiler(p.profiler.length);
    setAntallOnsker(o.onsker.length);
    setLaster(false);
  }, []);

  useEffect(() => { void oppdater(); }, [oppdater]);

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm" aria-live="polite">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${live ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}>
            <span className={`h-2.5 w-2.5 rounded-full ${live ? "bg-emerald-500" : "bg-amber-500"}`} />
            {laster ? "Sjekker …" : live ? "Backend svarer live" : "Backend ikke nådd — demo-data vises"}
          </span>
          <button type="button" onClick={() => void oppdater()} disabled={laster} className="inline-flex min-h-11 items-center rounded-full border border-pine-900 px-4 text-sm font-bold text-pine-900 hover:bg-pine-50 disabled:opacity-50">
            {laster ? "Oppdaterer …" : "↻ Sjekk på nytt"}
          </button>
        </div>
        <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-stone-50 p-3"><dt className="text-stone-500">Tjeneste</dt><dd className="font-bold text-pine-950">byttverket-api (Railway)</dd></div>
          <div className="rounded-xl bg-stone-50 p-3"><dt className="text-stone-500">Startet</dt><dd className="font-bold text-pine-950">{startTid ? formaterTid(startTid) : "—"}</dd></div>
          <div className="rounded-xl bg-stone-50 p-3"><dt className="text-stone-500">Profiler via API</dt><dd className="font-bold text-pine-950">{antallProfiler}</dd></div>
          <div className="rounded-xl bg-stone-50 p-3"><dt className="text-stone-500">Ønsker via API</dt><dd className="font-bold text-pine-950">{antallOnsker}</dd></div>
          <div className="rounded-xl bg-pine-50 p-3 sm:col-span-2 lg:col-span-4">
            <dt className="text-stone-500">AI (Opper DeepSeek)</dt>
            <dd className="font-bold text-pine-950">{aiAktiv ? "Aktiv · DeepSeek V4.1 Flash (EU-inferens)" : "Ikke konfigurert"}</dd>
            {aiModell && <dd className="mt-1 break-all font-mono text-xs text-stone-600">{aiModell}</dd>}
          </div>
        </dl>
        {tid && <p className="mt-3 text-xs text-stone-500">Siste svar fra /api/health: {formaterTid(tid)} · Ingen innlogging kreves for å lese noe av dette.</p>}
      </section>

      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
        <h2 className="border-b border-stone-100 p-5 font-extrabold text-pine-950">Åpne endepunkter — prøv dem i nettleseren</h2>
        <ul className="divide-y divide-stone-100">
          {ENDEPUNKTER.map((e) => (
            <li key={e.sti} className="flex flex-col gap-1 px-5 py-3 text-sm sm:flex-row sm:items-center sm:gap-3">
              <span className="shrink-0 font-semibold text-pine-950 sm:w-44">{e.navn}</span>
              <a href={`${API_URL}${e.sti}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center break-all font-mono text-xs text-pine-700 underline hover:text-pine-900 sm:text-sm">
                {API_URL}{e.sti}
              </a>
            </li>
          ))}
        </ul>
        <p className="bg-stone-50 px-5 py-4 text-xs leading-relaxed text-stone-500">
          POST /api/onsker er den eneste skrivende ruten (demo, uten innlogging, med rate-limit). All lesing er offentlig
          med vilje i MVP-en, slik at du kan se backend-en jobbe — helt uten konto.
        </p>
      </section>
    </div>
  );
}
