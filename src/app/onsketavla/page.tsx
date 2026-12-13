import type { Metadata } from "next";
import OnsketavlaClient from "@/components/OnsketavlaClient";

export const metadata: Metadata = {
  title: "Ønsketavla — Byttverket",
  description: "Åpne ønsker etter håndverkstjenester: arkitekt ønsker snekker, snekker ønsker elektriker. Legg inn ditt eget ønske uten innlogging."
};

export default function OnsketavlaSide() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-pine-950">Ønsketavla</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        Her står fagfolk og hytteeiere og sier høyt hva de ønsker seg i bytte. Finner du noe du kan levere?
        Foreslå et bytte — eller legg inn ditt eget ønske og bli kontaktertabellen du selv er med på å bygge.
        Dataene hentes levende fra den åpne backend-en.
      </p>
      <div className="mt-6">
        <OnsketavlaClient />
      </div>
    </div>
  );
}
