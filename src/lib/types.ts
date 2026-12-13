export interface Profil {
  id: string;
  navn: string;
  fag: string;
  tittel: string;
  sted: string;
  fylke: string;
  tilbyr: string[];
  onsker: string[];
  verdiTilbyrKr: number;
  verdiOnskerKr: number;
  orgNr: string | null;
  verifisert: boolean;
  regulert: boolean;
  rating: number;
  anmeldelser: number;
  bilde: string;
  om: string;
  tilgjengelighet: string;
}

export interface Onske {
  id: string;
  tittel: string;
  fag: string;
  onskerFag: string;
  sted: string;
  verdiKr: number;
  tidsvindu: string;
  beskrivelse: string;
  profilId: string | null;
  bilde: string;
  demoInnsendt?: boolean;
}

export interface TeamMedlem {
  profilId: string;
  rolle: string;
}

export interface Prosjekt {
  id: string;
  tittel: string;
  sted: string;
  bilde: string;
  beskrivelse: string;
  team: TeamMedlem[];
  apneRoller: string[];
  faser: string[];
  totalVerdiKr: number;
  status: string;
}

export interface Kategori {
  slug: string;
  navn: string;
  bilde: string;
  tekst: string;
  regulert?: boolean;
}
