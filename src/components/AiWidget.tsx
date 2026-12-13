"use client";

import { useEffect, useRef, useState } from "react";
import { aiChat, type AiMelding } from "@/lib/api";

const VELKOMST: AiMelding = {
  rolle: "assistent",
  tekst: "Hei! Jeg er Aina, AI-assistenten på Byttverket (DeepSeek via Opper). Spør meg om fagfolk, bytteringer eller regler — så svarer jeg basert på ekte data fra siden. Hva leter du etter?"
};

const FORSLAG = [
  "Hvem kan bytte med en snekker i Vestfold?",
  "Finn en bytterring til et hytteprosjekt",
  "Må jeg betale skatt av et bytte?",
  "Er det noen elektriker som ønsker snekker?"
];

export default function AiWidget() {
  const [apen, setApen] = useState(false);
  const [meldinger, setMeldinger] = useState<AiMelding[]>([VELKOMST]);
  const [input, setInput] = useState("");
  const [sender, setSender] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [meldinger, apen, sender]);

  async function send(tekstRaa: string) {
    const tekst = tekstRaa.trim();
    if (!tekst || sender) return;
    const nyBruker: AiMelding = { rolle: "bruker", tekst };
    const historikk = [...meldinger, nyBruker];
    setMeldinger(historikk);
    setInput("");
    setSender(true);
    try {
      const svar = await aiChat(historikk.slice(-8));
      setMeldinger((m) => [...m, { rolle: "assistent", tekst: svar }]);
    } catch (err) {
      const feil = err instanceof Error ? err.message : "AI svarte ikke. Prøv igjen.";
      setMeldinger((m) => [
        ...m,
        { rolle: "assistent", tekst: `Beklager, jeg fikk ikke svart nå (${feil}) Du kan gå til Utforsk eller Ønsketavla i menyen så lenge.` }
      ]);
    } finally {
      setSender(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {apen && (
        <section
          aria-label="AI-assistenten Aina"
          className="flex h-[min(72vh,540px)] w-[min(92vw,384px)] flex-col overflow-hidden rounded-3xl border border-stone-300 bg-white shadow-2xl"
        >
          <header className="flex items-center gap-3 bg-pine-900 px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-base font-black text-pine-950" aria-hidden>✦</span>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold leading-tight">Aina · AI-assistent</p>
              <p className="truncate text-[11px] text-emerald-100/80">DeepSeek via Opper · EU-inferens · svarer på norsk</p>
            </div>
            <button type="button" onClick={() => setApen(false)} aria-label="Lukk AI-assistenten" className="rounded-full px-2 py-1 text-lg leading-none hover:bg-white/10">
              ×
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-paper px-3 py-3" aria-live="polite">
            {meldinger.map((m, i) => (
              <div key={i} className={m.rolle === "bruker" ? "flex justify-end" : "flex justify-start"}>
                <p
                  className={
                    m.rolle === "bruker"
                      ? "max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-amber-400 px-3.5 py-2.5 text-sm font-medium text-pine-950"
                      : "max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-md border border-stone-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-800 shadow-sm"
                  }
                >
                  {m.tekst}
                </p>
              </div>
            ))}
            {sender && (
              <div className="flex justify-start" aria-label="Aina skriver">
                <p className="rounded-2xl rounded-bl-md border border-stone-200 bg-white px-4 py-3 text-sm text-stone-500 shadow-sm">
                  <span className="animate-pulse">Aina tenker …</span>
                </p>
              </div>
            )}
          </div>

          {meldinger.length <= 2 && !sender && (
            <div className="flex flex-wrap gap-1.5 border-t border-stone-100 bg-white px-3 py-2">
              {FORSLAG.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => void send(f)}
                  className="rounded-full border border-pine-700 px-2.5 py-1 text-[11px] font-semibold text-pine-800 hover:bg-pine-50"
                >
                  {f}
                </button>
              ))}
            </div>
          )}

          <form
            className="flex items-center gap-2 border-t border-stone-200 bg-white p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <label htmlFor="aina-input" className="sr-only">Skriv til Aina</label>
            <input
              id="aina-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Spør om fagfolk, bytte eller regler …"
              maxLength={1000}
              className="min-w-0 flex-1 rounded-full border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-pine-700"
            />
            <button
              type="submit"
              disabled={sender || !input.trim()}
              className="shrink-0 rounded-full bg-pine-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-40"
            >
              Send
            </button>
          </form>
          <p className="bg-stone-50 px-3 py-1.5 text-center text-[10px] leading-snug text-stone-400">
            AI kan ta feil — sjekk profiler og regler selv før dere avtaler bytte.
          </p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setApen((a) => !a)}
        aria-expanded={apen}
        aria-label={apen ? "Lukk AI-assistenten" : "Åpne AI-assistenten Aina"}
        className="flex items-center gap-2 rounded-full bg-pine-900 py-3 pl-4 pr-5 text-sm font-extrabold text-white shadow-xl ring-1 ring-white/20 hover:bg-pine-700"
      >
        <span className="text-base" aria-hidden>✦</span>
        {apen ? "Lukk Aina" : "Spør Aina (AI)"}
        {!apen && <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" aria-hidden />}
      </button>
    </div>
  );
}
