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
export interface HelseSvar {
  ok: boolean;
  tjeneste: string;
  tid: string;
  startTid: string;
  ai?: { aktiv: boolean; modell: string | null };
}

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

// ---------- AI via backend-proxy (Opper DeepSeek). Noekkelen finnes kun i backend. ----------

export interface AiMelding { rolle: "bruker" | "assistent"; tekst: string }

export interface AiMatchForslag {
  type: string;
  tittel: string;
  parter: string[];
  begrunnelse: string;
  nesteSteg: string;
}

export interface AiProsjektplan {
  oversikt: string;
  faser: { tittel: string; innhold: string }[];
  sjekkliste: string[];
  nesteSteg: string[];
}

async function postAi<T>(sti: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${sti}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.feil || `AI-tjenesten svarte med HTTP ${res.status}. Prøv igjen om et øyeblikk.`);
  }
  return json as T;
}

export async function aiChat(meldinger: AiMelding[]): Promise<string> {
  const data = await postAi<{ ok: boolean; svar: string }>("/api/ai/chat", { meldinger });
  return data.svar;
}

export async function aiMatch(): Promise<AiMatchForslag[]> {
  const data = await postAi<{ ok: boolean; forslag: AiMatchForslag[] }>("/api/ai/match", {});
  return data.forslag || [];
}

export async function aiFormuler(payload: { tekst: string; fag: string; onskerFag: string }): Promise<{
  tittel: string;
  beskrivelse: string;
  verdiForslag: number;
}> {
  return postAi("/api/ai/formuler", payload);
}

export async function aiProsjektplan(prosjektId: string): Promise<AiProsjektplan> {
  const data = await postAi<{ ok: boolean; plan: AiProsjektplan }>("/api/ai/prosjektplan", { prosjektId });
  return data.plan;
}
