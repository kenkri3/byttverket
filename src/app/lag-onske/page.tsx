import type { Metadata } from "next";
import LagOnskeClient from "@/components/LagOnskeClient";

export const metadata: Metadata = {
  title: "Legg inn ønske — Byttverket",
  description: "Fortell hva du ønsker i bytte: elektriker, arkitekt, rørlegger eller annet fag. Synlig uten innlogging i demoen."
};

export default function LagOnskeSide() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-extrabold text-pine-950">Legg inn et ønske</h1>
      <p className="mt-2 leading-relaxed text-stone-600">
        Skriv hva du ser etter og hva du kan tilby tilbake. Ønsket sendes til den åpne backend-en og vises
        straks på Ønsketavla — ingen konto eller innlogging i demo-MVP-en.
      </p>
      <div className="mt-6">
        <LagOnskeClient />
      </div>
    </div>
  );
}
