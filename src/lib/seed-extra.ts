import { SEED_PROFILER } from "./seed";
import type { Profil } from "./types";

/** Oppslagstabell id -> profil (brukt av prosjekt-siden). */
export const SEED_PROFIL_BY_ID: Record<string, Profil> = Object.fromEntries(
  SEED_PROFILER.map((p) => [p.id, p])
);
