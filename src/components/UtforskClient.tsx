"use client";

import { useEffect, useMemo, useState } from "react";
import type { Profil } from "@/lib/types";
import { SEED_PROFILER } from "@/lib/seed";
import { hentProfiler } from "@/lib/api";
import ProfilKort from "./ProfilKort";

export default function UtforskClient() {
  const [profiler, setProfiler] = useState<Profil[]>(SEED_PROFILER);
  const [live, setLive] = useState(false);
  const [q, setQ] = useState("");
  const [fag, setFag] = useState("alle");
  const [sted, setSted] = useState("alle");
  const [kunVerifisert, setKunVerifisert] = useState(false);

  useEffect(() => {
    // Startsoek fra hero/kategory-lenker: /utforsk/?q=snekker
    const param = new URLSearchParams(window.location.search).get("q");
    if (param) setQ(param);
    let aktiv = true;
    hentProfiler().then(({ profiler: p, live: l }) => {
      if (!aktiv) return;
      setProfiler(p);
      setLive(l);
    });
    return () => { aktiv = false; };
  }, []);

  const fagValg = useMemo(() => Array.from(new Set(profiler.map((p) => p.fag))).sort(), [profiler]);
  const stedValg = useMemo(() => Array.from(new Set(profiler.map((p) => p.sted))).sort(), [profiler]);

  const filtrert = useMemo(() => {
    const sok = q.trim().toLowerCase();
    return profiler.filter((p) => {
      if (fag !== "alle" && p.fag !== fag) return false;
      if (sted !== "alle" && p.sted !== sted) return false;
      if (kunVerifisert && !p.verifisert) return false;
      if (!sok) return true;
      const hay = [p.navn, p.fag, p.tittel, p.sted, p.fylke, ...p.tilbyr, ...p.onsker].join(" ").toLowerCase();
      return sok.split(/\s+/).every((ord) => hay.includes(ord));
    });
  }, [profiler, q, fag, sted, kunVerifisert]);

  return (
    <div>
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-sm">
            <span className="mb-1 block font-semibold text-pine-950">Søk</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Fag, sted eller tjeneste …"
              className="min-h-11 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-base outline-none focus:border-pine-700"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-semibold text-pine-950">Fag</span>
            <select value={fag} onChange={(e) => setFag(e.target.value)} className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base">
              <option value="alle">Alle fag</option>
              {fagValg.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-semibold text-pine-950">Sted</span>
            <select value={sted} onChange={(e) => setSted(e.target.value)} className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base">
              <option value="alle">Hele landet</option>
              {stedValg.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 pb-2.5 text-sm font-medium text-pine-950">
            <input type="checkbox" checked={kunVerifisert} onChange={(e) => setKunVerifisert(e.target.checked)} className="h-4 w-4 accent-emerald-800" />
            Kun verifisert bedrift
          </label>
        </div>
        <p className="mt-3 text-xs text-stone-500">
          {filtrert.length} profiler · data: {live ? "levende fra backend-API (åpen, uten innlogging)" : "demo-data (backend svarte ikke)"}
          {" · "}Tips: søk viser folk som tilbyr fag/et *eller* ønsker det — det er sånn byttematcher finnes.
        </p>
      </div>

      {filtrert.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
          <p className="font-bold text-pine-950">Ingen treff på det søket ennå</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-stone-500">
            Prøv et videre søk — eller legg inn ønsket ditt på Ønsketavla, så kan fagfolk komme til deg.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtrert.map((p) => <ProfilKort key={p.id} profil={p} />)}
        </div>
      )}
    </div>
  );
}
