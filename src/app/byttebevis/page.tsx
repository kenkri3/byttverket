import type { Metadata } from "next";
import ByttebevisClient from "@/components/ByttebevisClient";

export const metadata: Metadata = {
  title: "Byttebevis-generator — Byttverket",
  description: "Lag et dokumentert byttebevis med avtalt verdi — grunnlaget for riktig skatt og regnskap ved tjenestebytte."
};

export default function ByttebevisSide() {
  return (
    <div>
      <div className="no-print">
        <h1 className="text-3xl font-extrabold text-pine-950">Byttebevis-generator</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">
          Ren byttehandel uten papirer er fort glemt — og skattesaker blir vanskelige. Velg to fagfolk, beskriv
          arbeidene begge veier og sett en ærlig markedsverdi. Beviset er gratis å skrive ut eller lagre som PDF.
        </p>
      </div>
      <div className="mt-6">
        <ByttebevisClient />
      </div>
    </div>
  );
}
