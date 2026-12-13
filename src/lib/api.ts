import type { Onske, Profil, Prosjekt } from "./types";
import { SEED_ONSKER, SEED_PROFILER, SEED_PROSJEKTER } from "./seed";

// Aapen backend-API (Railway). Ingen innlogging kreves for aa lese data.
// Miljoe-variabelen overstyrer i bygg; standard er den offentlige Railway-URL-en.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://byttverket-api-production.up.railway.app";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Bildesti som virker baade lokalt og under /byttverket/ paa GitHub Pages. */
export function imgSrc(bilde: string): string {
  return `${BASE_PATH}/images/${bilde}`;
}

export function kr(n: number): string {
  return new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 }).format(n) + " kr";
}

async function getJson<T>(sti: string, fallback: T): Promise<{ data: T; live: boolean }> {
  try {
    const res = await fetch(`${API_URL}${sti}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return { data: json as T, live: true };
  } catch {
    return { data: fallback, live: false };
  }
}

export interface ProfilerSvar { ok: boolean; antall: number; profiler: Profil[] }
export interface OnskerSvar { ok: boolean; antall: number; onsker: Onske[] }
export interface ProsjekterSvar { ok: boolean; antall: number; prosjekter: Prosjekt[] }
export interface HelseSvar { ok: boolean; tjeneste: string; tid: string; startTid: string }

export async function hentProfiler(): Promise<{ profiler: Profil[]; live: boolean }> {
  const fallback: ProfilerSvar = { ok: true, antall: SEED_PROFILER.length, profiler: SEED_PROFILER };
  const { data, live } = await getJson<ProfilerSvar>("/api/profiler", fallback);
  return { profiler: data.profiler?.length ? data.profiler : SEED_PROFILER, live };
}

export async function hentOnsker(): Promise<{ onsker: Onske[]; live: boolean }> {
  const fallback: OnskerSvar = { ok: true, antall: SEED_ONSKER.length, onsker: SEED_ONSKER };
  const { data, live } = await getJson<OnskerSvar>("/api/onsker", fallback);
  return { onsker: data.onsker?.length ? data.onsker : SEED_ONSKER, live };
}

export async function hentProsjekter(): Promise<{ prosjekter: Prosjekt[]; live: boolean }> {
  const fallback: ProsjekterSvar = { ok: true, antall: SEED_PROSJEKTER.length, prosjekter: SEED_PROSJEKTER };
  const { data, live } = await getJson<ProsjekterSvar>("/api/prosjekter", fallback);
  return { prosjekter: data.prosjekter?.length ? data.prosjekter : SEED_PROSJEKTER, live };
}

export async function hentHelse(): Promise<{ helse: HelseSvar | null; live: boolean }> {
  const { data, live } = await getJson<HelseSvar>("/api/health", { ok: false, tjeneste: "", tid: "", startTid: "" });
  return { helse: live ? data : null, live };
}

/** Legg inn et nytt oensle i backend (demo, uten innlogging). Kaster ved feil. */
export async function sendOnske(payload: {
  tittel: string;
  fag: string;
  onskerFag: string;
  sted: string;
  verdiKr: number;
  tidsvindu: string;
  beskrivelse: string;
}): Promise<Onske> {
  const res = await fetch(`${API_URL}/api/onsker`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.feil || `HTTP ${res.status}`);
  return json.onsk as Onske;
}
