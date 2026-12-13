import type { Metadata } from "next";
import UtforskClient from "@/components/UtforskClient";
import AiMatchPanel from "@/components/AiMatchPanel";

export const metadata: Metadata = {
  title: "Utforsk fagfolk — Byttverket",
  description: "Finn snekkere, elektrikere, rørleggere, arkitekter og andre fagfolk som bytter tjenester i Norge."
};

export default function UtforskSide() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-pine-950">Utforsk fagfolk</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        Alle profiler bor på den åpne backend-en — ingen innlogging kreves for å se dem. Filtrer på fag og sted,
        og se hvem som tilbyr det du ønsker, eller ønsker det du tilbyr.
      </p>
      <div className="mt-6 space-y-6">
        <AiMatchPanel />
        <UtforskClient />
      </div>
    </div>
  );
}
