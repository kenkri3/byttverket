"use client";

import { useEffect, useRef, useState } from "react";
import { aiChat, type AiMelding } from "@/lib/api";

const VELKOMST: AiMelding = {
  rolle: "assistent",
  tekst: "Hei! Jeg er Aina, AI-assistenten på Byttverket (DeepSeek via Opper). Spør meg om fagfolk, bytteringer eller regler — så svarer jeg basert på ekte data fra siden. Hva leter du etter?"
};

const FORSLAG = [
  "Hvem kan bytte med en snekker i Vestfold?",
  "Finn en byttering til et hytteprosjekt",
  "Må jeg betale skatt av et bytte?",
  "Er det noen elektriker som ønsker snekker?"
];

export default function AiWidget() {
  const [apen, setApen] = useState(false);
  const [meldinger, setMeldinger] = useState<AiMelding[]>([VELKOMST]);
  const [input, setInput] = useState("");
  const [sender, setSender] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [meldinger, apen, sender]);

  useEffect(() => {
    const onAi = () => setApen((a) => !a);
    window.addEventListener("byttverket:ai", onAi);
    return () => window.removeEventListener("byttverket:ai", onAi);
  }, []);

  useEffect(() => {
    if (!apen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setApen(false);
    };
    window.addEventListener("keydown", onKey);
    const mobil = window.matchMedia("(max-width: 639px)").matches;
    const forrige = document.body.style.overflow;
    if (mobil) document.body.style.overflow = "hidden";
    else inputRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = forrige;
    };
  }, [apen]);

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
    <>
      {apen && (
        <div
          aria-hidden="true"
          onClick={() => setApen(false)}
          className="fixed inset-0 z-40 bg-pine-950/40 backdrop-blur-[1px] sm:hidden"
        />
      )}
      <div className="ai-widget fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-50 flex flex-col items-end gap-3 sm:right-4 print:hidden">
        {apen && (
          <section
            role="dialog"
            aria-modal="true"
            aria-label="AI-assistenten Aina"
            className="flex h-[min(78dvh,620px)] max-h-[calc(100dvh-5.5rem)] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-stone-300 bg-white shadow-2xl sm:h-[min(72vh,540px)] sm:w-[384px]"
          >
            <div className="flex items-center gap-3 bg-pine-900 px-4 py-3 text-white">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-base font-black text-pine-950" aria-hidden>✦</span>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold leading-tight">Aina · AI-assistent</p>
                <p className="truncate text-[11px] text-emerald-100/85">DeepSeek via Opper · EU-inferens · svarer på norsk</p>
              </div>
              <button
                type="button"
                onClick={() => setApen(false)}
                aria-label="Lukk AI-assistenten"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl leading-none hover:bg-white/10"
              >
                ×
              </button>
            </div>

            <p
              role="note"
              className="shrink-0 border-b border-stone-200 bg-amber-50 px-3.5 py-2 text-[11px] leading-relaxed text-pine-950"
            >
              Du snakker med en AI-assistent. Svarene er AI-genererte og kan inneholde feil.
            </p>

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
              <div className="flex gap-2 overflow-x-auto border-t border-stone-100 bg-white px-3 py-2">
                {FORSLAG.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => void send(f)}
                    className="flex min-h-11 shrink-0 items-center rounded-full border border-pine-700 px-3 text-xs font-semibold text-pine-800 hover:bg-pine-50"
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}

            <form
              className="flex items-center gap-2 border-t border-stone-200 bg-white px-3 pb-3 pt-2"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              <label htmlFor="aina-input" className="sr-only">Skriv til Aina</label>
              <input
                ref={inputRef}
                id="aina-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Spør om fagfolk, bytte eller regler …"
                maxLength={1000}
                className="min-w-0 flex-1 rounded-full border border-stone-300 px-3.5 py-2.5 text-base outline-none focus:border-pine-700"
              />
              <button
                type="submit"
                disabled={sender || !input.trim()}
                className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-pine-900 px-4 text-sm font-bold text-white hover:bg-pine-700 disabled:opacity-40"
              >
                Send
              </button>
            </form>
            <p className="bg-stone-50 px-3 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] text-center text-xs leading-snug text-stone-500 sm:pb-1.5">
              AI kan ta feil — sjekk profiler og regler selv før dere avtaler bytte.
            </p>
          </section>
        )}

        <button
          type="button"
          onClick={() => setApen((a) => !a)}
          aria-expanded={apen}
          aria-label={apen ? "Lukk AI-assistenten" : "Åpne AI-assistenten Aina"}
          className="hidden h-14 w-14 flex-col items-center justify-center rounded-full bg-pine-900 text-white shadow-xl ring-1 ring-white/20 hover:bg-pine-700 sm:flex sm:h-auto sm:w-auto sm:flex-row sm:gap-2 sm:py-3 sm:pl-4 sm:pr-5"
        >
          <span className="text-lg leading-none sm:text-base" aria-hidden>✦</span>
          <span className="text-[10px] font-bold leading-none sm:hidden" aria-hidden>AI</span>
          <span className="hidden text-sm font-extrabold sm:inline">{apen ? "Lukk Aina" : "Spør Aina (AI)"}</span>
          {!apen && <span className="hidden h-2 w-2 animate-pulse rounded-full bg-emerald-300 sm:inline-block" aria-hidden />}
        </button>
      </div>
    </>
  );
}
