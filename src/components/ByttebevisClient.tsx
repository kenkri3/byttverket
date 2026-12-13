"use client";

import { useMemo, useState } from "react";
import { SEED_PROFILER } from "@/lib/seed";
import { kr } from "@/lib/api";

const inputCls = "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-pine-700";

export default function ByttebevisClient() {
  const [aId, setAId] = useState("ole-snekker");
  const [bId, setBId] = useState("ida-elektriker");
  const [arbeidA, setArbeidA] = useState("Terrasse på 24 m² bygget ferdig (materialer etter avtale med eier)");
  const [arbeidB, setArbeidB] = useState("Ny tavle, lysanlegg og elbil-lader montert og dokumentert");
  const [verdi, setVerdi] = useState("42000");

  const a = useMemo(() => SEED_PROFILER.find((p) => p.id === aId)!, [aId]);
  const b = useMemo(() => SEED_PROFILER.find((p) => p.id === bId)!, [bId]);
  const verdiTall = Number(verdi) || 0;
  const dato = new Intl.DateTimeFormat("nb-NO", { dateStyle: "long" }).format(new Date());

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form className="h-fit rounded-3xl border border-stone-200 bg-white p-6 shadow-sm" onSubmit={(e) => e.preventDefault()}>
        <h2 className="font-extrabold text-pine-950">Fyll inn byttet</h2>
        <div className="mt-4 space-y-4">
          <label className="block text-sm font-semibold text-pine-950">
            Part A (tilbyr først)
            <select value={aId} onChange={(e) => setAId(e.target.value)} className={inputCls}>
              {SEED_PROFILER.map((p) => <option key={p.id} value={p.id}>{p.navn} — {p.fag} ({p.sted})</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold text-pine-950">
            Arbeid fra A
            <input value={arbeidA} onChange={(e) => setArbeidA(e.target.value)} className={inputCls} maxLength={160} />
          </label>
          <label className="block text-sm font-semibold text-pine-950">
            Part B (tilbyr tilbake)
            <select value={bId} onChange={(e) => setBId(e.target.value)} className={inputCls}>
              {SEED_PROFILER.map((p) => <option key={p.id} value={p.id}>{p.navn} — {p.fag} ({p.sted})</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold text-pine-950">
            Arbeid fra B
            <input value={arbeidB} onChange={(e) => setArbeidB(e.target.value)} className={inputCls} maxLength={160} />
          </label>
          <label className="block text-sm font-semibold text-pine-950">
            Avtalt bytteverdi (kr, markedsverdi av hvert arbeid)
            <input type="number" min={0} step={500} value={verdi} onChange={(e) => setVerdi(e.target.value)} className={inputCls} />
          </label>
        </div>
        <button type="button" onClick={() => window.print()} className="mt-5 rounded-full bg-pine-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-pine-700 print:hidden">
          Skriv ut / lagre som PDF
        </button>
        <p className="mt-3 text-xs leading-relaxed text-stone-500">
          Demo-generator: byttebeviset viser eksempeldata. Begge parter bør signere før arbeidet starter og bekrefte ved ferdigstillelse.
        </p>
      </form>

      <article className="rounded-3xl border-2 border-dashed border-pine-700 bg-white p-6 shadow-sm print:border-stone-400" aria-label="Forhåndsvisning av byttebevis">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-pine-700">Byttverket · Byttebevis</p>
        <h2 className="mt-1 text-center text-2xl font-extrabold text-pine-950">Dokumentert tjenestebytte</h2>
        <p className="mt-1 text-center text-xs text-stone-500">Dato: {dato} · Generert i demo (MVP)</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-pine-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-pine-700">Part A</p>
            <p className="mt-1 font-extrabold text-pine-950">{a.navn}</p>
            <p className="text-sm text-stone-600">{a.tittel} · {a.sted}{a.orgNr ? ` · Org.nr. ${a.orgNr} (demo)` : ""}</p>
            <p className="mt-2 text-sm"><strong>Utfører:</strong> {arbeidA || "—"}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-700">Part B</p>
            <p className="mt-1 font-extrabold text-pine-950">{b.navn}</p>
            <p className="text-sm text-stone-600">{b.tittel} · {b.sted}{b.orgNr ? ` · Org.nr. ${b.orgNr} (demo)` : ""}</p>
            <p className="mt-2 text-sm"><strong>Utfører:</strong> {arbeidB || "—"}</p>
          </div>
        </div>

        <dl className="mt-5 space-y-2 text-sm">
          <div className="flex justify-between border-b border-stone-100 pb-2"><dt className="text-stone-500">Avtalt verdi per arbeid</dt><dd className="font-bold text-pine-950">{kr(verdiTall)} pr. part</dd></div>
          <div className="flex justify-between border-b border-stone-100 pb-2"><dt className="text-stone-500">Kontantoppgjør</dt><dd className="font-semibold text-pine-950">Ingen — rent bytte (ev. tillegg faktureres)</dd></div>
          <div className="flex justify-between border-b border-stone-100 pb-2"><dt className="text-stone-500">Skatteplikt</dt><dd className="text-right font-medium text-pine-950">Begge fører {kr(verdiTall)} som inntekt/omsetning*</dd></div>
        </dl>

        <div className="mt-6 grid grid-cols-2 gap-8 text-xs text-stone-500">
          <div><div className="mb-1 h-10 border-b border-stone-400" /><p>Signatur {a.navn.split(" ")[0]} (Part A) — ved ferdigstilling</p></div>
          <div><div className="mb-1 h-10 border-b border-stone-400" /><p>Signatur {b.navn.split(" ")[0]} (Part B) — ved ferdigstilling</p></div>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-stone-500">
          *Veiledning, ikke rådgivning: Byttehandel er skattepliktig til markedsverdi. Næringsdrivende utsteder faktura
          med motregning notert; privatpersoner bør vurdere føring i skattemeldingen ved gjentatt/regelmessig bytte.
          Regulerte arbeider (elektrisk, rør) kun av registrert virksomhet. Sjekk Skatteetaten.no for gjeldende regler.
        </p>
      </article>
    </div>
  );
}
