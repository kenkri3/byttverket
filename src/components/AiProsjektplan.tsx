"use client";

import { useState } from "react";
import { aiProsjektplan, type AiProsjektplan as PlanType } from "@/lib/api";

export default function AiProsjektplan({ prosjektId }: { prosjektId: string }) {
  const [laster, setLaster] = useState(false);
  const [feil, setFeil] = useState<string | null>(null);
  const [plan, setPlan] = useState<PlanType | null>(null);

  async function lagPlan() {
    setLaster(true);
    setFeil(null);
    try {
      setPlan(await aiProsjektplan(prosjektId));
    } catch (err) {
      setFeil(err instanceof Error ? err.message : "AI-planen feilet. Prøv igjen.");
    } finally {
      setLaster(false);
    }
  }

  return (
    <section className="rounded-3xl border border-pine-700 bg-pine-50 p-6 shadow-sm" aria-label="AI-prosjektplan">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine-900 text-white" aria-hidden>✦</span>
          <div className="min-w-0 flex-1">
            <h2 className="font-extrabold text-pine-950">Prosjektplan fra AI-en</h2>
            <p className="text-sm text-stone-600">
              Aina ser team, faser og åpne roller i dette prosjektet — og lager en plan med sjekkliste for søknad, HMS og fagkrav.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void lagPlan()}
          disabled={laster}
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-50 sm:w-auto"
        >
          {laster ? "Aina planlegger …" : plan ? "Lag planen på nytt" : "Lag prosjektplan"}
        </button>
      </div>

      {feil && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">{feil}</p>}

      {plan && (
        <div className="mt-5 space-y-5">
          {plan.oversikt && <p className="leading-relaxed text-stone-700">{plan.oversikt}</p>}
          {plan.faser.length > 0 && (
            <div>
              <h3 className="font-bold text-pine-950">Faser</h3>
              <ol className="mt-2 space-y-2">
                {plan.faser.map((f, i) => (
                  <li key={i} className="flex gap-3 rounded-xl bg-white p-3 text-sm shadow-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-pine-950">{i + 1}</span>
                    <span><strong className="text-pine-950">{f.tittel}.</strong> <span className="text-stone-600">{f.innhold}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {plan.sjekkliste.length > 0 && (
            <div>
              <h3 className="font-bold text-pine-950">Sjekkliste før dere starter</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-stone-700">
                {plan.sjekkliste.map((s, i) => <li key={i}>☐ {s}</li>)}
              </ul>
            </div>
          )}
          {plan.nesteSteg.length > 0 && (
            <div>
              <h3 className="font-bold text-pine-950">Neste steg</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
                {plan.nesteSteg.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>
          )}
          <p className="text-xs text-stone-500">AI-plan som arbeidsutkast — bekreft søknadsplikt og fagkrav med kommune og fagfolk før start.</p>
        </div>
      )}
    </section>
  );
}
