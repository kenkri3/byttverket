"use client";

import { useState } from "react";
import { aiMatch, type AiMatchForslag } from "@/lib/api";

export default function AiMatchPanel() {
  const [laster, setLaster] = useState(false);
  const [feil, setFeil] = useState<string | null>(null);
  const [forslag, setForslag] = useState<AiMatchForslag[] | null>(null);

  async function hent() {
    setLaster(true);
    setFeil(null);
    try {
      const f = await aiMatch();
      setForslag(f);
    } catch (err) {
      setFeil(err instanceof Error ? err.message : "AI-match feilet. Prøv igjen.");
    } finally {
      setLaster(false);
    }
  }

  return (
    <section className="rounded-3xl border border-pine-700 bg-pine-50 p-5 shadow-sm" aria-label="AI-forslag til bytter">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine-900 text-white" aria-hidden>✦</span>
          <div className="min-w-0 flex-1">
            <h2 className="font-extrabold text-pine-950">Finn bytter-ringer med AI</h2>
            <p className="text-sm text-stone-600">
              Aina (DeepSeek) ser alle profiler og ønsker samtidig og foreslår direktebytter og ringer (A→B→C→A) som ellers er vanskelige å se.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void hent()}
          disabled={laster}
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-50 sm:w-auto"
        >
          {laster ? "Aina analyserer …" : forslag ? "Foreslå på nytt" : "Foreslå bytter nå"}
        </button>
      </div>

      {feil && (
        <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{feil}</p>
      )}

      {forslag && forslag.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {forslag.map((f, i) => (
            <article key={i} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
              <span className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${String(f.type).toLowerCase().includes("ring") ? "bg-pine-900 text-white" : "bg-amber-400 text-pine-950"}`}>
                {f.type}
              </span>
              <h3 className="mt-2 font-bold text-pine-950">{f.tittel}</h3>
              <p className="mt-1 text-sm font-semibold text-pine-800">{(f.parter || []).join("  →  ")}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{f.begrunnelse}</p>
              <p className="mt-2 text-xs font-medium text-stone-500">Neste steg: {f.nesteSteg}</p>
            </article>
          ))}
        </div>
      )}
      {forslag && (
        <p className="mt-3 text-xs text-stone-500">AI-forslag på demo-data — sjekk profilene selv og avtal verdi med byttebevis før dere starter.</p>
      )}
    </section>
  );
}
