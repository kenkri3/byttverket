"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Onske } from "@/lib/types";
import { SEED_ONSKER } from "@/lib/seed";
import { hentOnsker, imgSrc, kr } from "@/lib/api";

export default function OnsketavlaClient() {
  const [onsker, setOnsker] = useState<Onske[]>(SEED_ONSKER);
  const [live, setLive] = useState(false);
  const [filter, setFilter] = useState("alle");

  useEffect(() => {
    let aktiv = true;
    hentOnsker().then(({ onsker: o, live: l }) => {
      if (!aktiv) return;
      // Demo-innsendte oensker fra backend foerst
      setOnsker(o);
      setLive(l);
    });
    return () => { aktiv = false; };
  }, []);

  const fagValg = useMemo(
    () => Array.from(new Set(onsker.map((o) => o.onskerFag))).sort(),
    [onsker]
  );
  const vist = filter === "alle" ? onsker : onsker.filter((o) => o.onskerFag === filter);

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:grid-cols-[auto_1fr_auto] sm:items-center">
        <label className="flex flex-col gap-1 text-sm font-semibold text-pine-950 sm:flex-row sm:items-center sm:gap-2">
          <span>Ønsket fag:</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-base font-normal outline-none focus:border-pine-700 sm:w-auto">
            <option value="alle">Alle ønsker</option>
            {fagValg.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
        <span className="text-xs text-stone-500 sm:justify-self-start">
          {vist.length} ønsker · {live ? "levende fra backend" : "demo-data"}
        </span>
        <Link href="/lag-onske/" className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-amber-400 px-4 text-sm font-bold text-pine-950 hover:bg-amber-300 sm:w-auto sm:justify-self-end">
          + Legg inn ditt ønske
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vist.map((o) => (
          <article key={o.id} className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            <div className="relative h-36 bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(o.bilde)} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
              <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-pine-950">
                Ønsker: {o.onskerFag}
              </span>
              {o.demoInnsendt && (
                <span className="absolute right-3 top-3 rounded-full bg-pine-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">Nytt fra backend</span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <h2 className="font-bold leading-snug text-pine-950">{o.tittel}</h2>
              <p className="line-clamp-3 text-sm leading-relaxed text-stone-600">{o.beskrivelse}</p>
              <dl className="mt-auto space-y-1 border-t border-stone-100 pt-3 text-xs text-stone-500">
                <div className="flex justify-between gap-3"><dt className="shrink-0">Fra</dt><dd className="break-words text-right font-semibold text-pine-950">{o.fag} · {o.sted}</dd></div>
                <div className="flex justify-between gap-3"><dt className="shrink-0">Bytteverdi ca.</dt><dd className="text-right font-semibold text-pine-950">{kr(o.verdiKr)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="shrink-0">Tidsvindu</dt><dd className="text-right font-semibold text-pine-950">{o.tidsvindu}</dd></div>
              </dl>
              <div className="flex gap-2 pt-1">
                <Link
                  href={`/lag-onske/?${new URLSearchParams({
                    tittel: `Bytte: ${o.onskerFag} mot ${o.fag}`,
                    fag: o.onskerFag,
                    onskerFag: o.fag,
                    sted: o.sted.split(",")[0]?.trim() || o.sted,
                    verdiKr: String(o.verdiKr),
                    tidsvindu: o.tidsvindu,
                    beskrivelse: `Jeg kan bidra med ${o.onskerFag.toLowerCase()} til ønsket «${o.tittel}» i ${o.sted}.`
                  }).toString()}`}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-pine-900 px-3 text-center text-xs font-bold text-white hover:bg-pine-700"
                >
                  Jeg kan bytte dette
                </Link>
                {o.profilId && (
                  <Link href={`/profil/${o.profilId}/`} className="inline-flex min-h-11 items-center rounded-full border border-pine-900 px-3 text-xs font-bold text-pine-900 hover:bg-pine-50">
                    Se profil
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
