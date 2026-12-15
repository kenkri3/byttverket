import type { Metadata } from "next";
import Link from "next/link";
import { imgSrc } from "@/lib/api";

export const metadata: Metadata = {
  title: "Slik bytter du — Byttverket",
  description: "Tre måter å bytte på: direktebytte, bytteringer og prosjektsamarbeid i team. Fiverr uten lønnskostnad."
};

const FORMER = [
  {
    tittel: "1 · Direktebytte (en-til-en)",
    bilde: "snekker.jpg",
    alt: "Snekker i arbeid med tre",
    tekst: "Du tilbyr terrasse, kollegaen tilbyr el-anlegg — dere bytter timer mot timer med avtalt kr-verdi. Enklest og vanligst: to parter, ett byttebevis, ferdig.",
    eksempel: "Ole (snekker) bygger terrasse til Ida. Ida bytter tavle og lys hos Ole. Byttebevis: 42 000 kr hver vei."
  },
  {
    tittel: "2 · Byttering (tre eller flere)",
    bilde: "arkitekt.jpg",
    alt: "Arkitekttegninger på bord",
    tekst: "Ønskene klaffer ikke to-og-to, men i en sirkel: A vil ha B, B vil ha C, C vil ha A. Plattformen foreslår ringen, partene signerer én felles avtale med verdibalanse.",
    eksempel: "Arkitekt → snekker → elektriker → arkitekt (hytteprosjekt). Ingen kontanter — bare dokumenterte verdier."
  },
  {
    tittel: "3 · Prosjektsamarbeid i team",
    bilde: "hytte.jpg",
    alt: "Hytte i fjellet",
    tekst: "Store jobber deles mellom fagene: arkitekt tegner og søker, snekker bygger, elektriker og rørlegger ferdigstiller. Hvert fag bytter mot de andre i teamet, og prosjektrommet holder orden på faser, roller og sjekklister.",
    eksempel: "Hytte i Rauland til 1,45 mill. i bytteverdi, der fire fag deler regningen seg imellom over en sesong."
  }
];

export default function SlikSide() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold text-pine-950">Slik bytter du</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">
          Tenk Fiverr — men med bytte i stedet for prisliste. Du viser fram hva du kan, sier hva du ønsker,
          og plattformen hjelper deg å finne motparten. Uten lønn, uten kontanter i plattformen, men alltid
          med dokumentert verdi.
        </p>
      </div>

      <div className="space-y-6">
        {FORMER.map((f) => (
          <article key={f.tittel} className="grid grid-cols-1 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm md:grid-cols-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc(f.bilde)} alt={f.alt} className="h-48 w-full bg-stone-100 object-cover md:col-span-2 md:aspect-[4/3] md:h-auto" loading="lazy" decoding="async" />
            <div className="p-6 md:col-span-3">
              <h2 className="text-xl font-extrabold text-pine-950">{f.tittel}</h2>
              <p className="mt-2 leading-relaxed text-stone-700">{f.tekst}</p>
              <p className="mt-3 rounded-xl bg-pine-50 p-3 text-sm font-medium text-pine-900">Eksempel: {f.eksempel}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="font-extrabold text-pine-950">Steg for steg</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-stone-700">
            <li>Legg inn ønske: fag, sted, verdi og tidsvindu.</li>
            <li>Finn motpart i Utforsk eller på Ønsketavla — eller få foreslått en ring.</li>
            <li>Bli enige om verdi og lag byttebevis <em>før</em> dere starter.</li>
            <li>Utfør arbeidet. Sjekk HMS og evt. søknadsplikt underveis.</li>
            <li>Bekreft ferdig — begge signerer/bytteregistrerer, og verdien er klar for skatt.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="font-extrabold text-pine-950">Byttepoeng (senere)</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-700">
            I fase 2 kan utført bytte gi poeng du kan bruke mot andre senere — som en timebank. Poeng er
            <strong> ikke penger</strong>: de kan ikke tas ut i kontanter, men verdien du har mottatt er
            likevel skattepliktig når arbeidet er utført. Derfor dokumenterer vi alt fra dag én.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <h2 className="font-extrabold text-amber-950">Viktig om penger</h2>
          <p className="mt-3 text-sm leading-relaxed text-amber-950">
            Plattformen formidler ingen betalinger i MVP-en. Er byttet skjevt, kan differansen faktureres
            mellom partene som et normalt salg — åpent og med kvittering, aldri kontant svart.
          </p>
          <Link href="/regler/" className="mt-3 inline-flex min-h-11 items-center font-bold text-pine-800 underline">Les regler og skatt →</Link>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/utforsk/" className="inline-flex min-h-11 items-center justify-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700">Utforsk fagfolk</Link>
        <Link href="/onsketavla/" className="inline-flex min-h-11 items-center justify-center rounded-full border border-pine-900 px-5 text-sm font-bold text-pine-900 hover:bg-pine-50">Se Ønsketavla</Link>
        <Link href="/lag-onske/" className="inline-flex min-h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-bold text-pine-950 hover:bg-amber-300">Legg inn ønske</Link>
      </div>
    </div>
  );
}
