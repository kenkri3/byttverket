import type { Metadata } from "next";
import Link from "next/link";
import { SEED_PROSJEKTER } from "@/lib/seed";
import { imgSrc, kr } from "@/lib/api";

export const metadata: Metadata = {
  title: "Samarbeidsprosjekter — Byttverket",
  description: "Arkitekt, snekker, elektriker og rørlegger i ett team: bygg hytte eller renover bad som bytteprosjekt."
};

export default function ProsjekterSide() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-pine-950">Samarbeid om prosjekter</h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Noen jobber er for store for to personer. I et teamprosjekt bytter hvert fag mot de andre:
          arkitekten tegner, snekkeren bygger, elektrikeren og rørleggeren ferdigstiller — og verdien
          dokumenteres med ett felles byttebevis.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SEED_PROSJEKTER.map((pr) => (
          <article key={pr.id} className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc(pr.bilde)} alt="" className="h-44 w-full bg-stone-100 object-cover" loading="lazy" />
            <div className="flex flex-1 flex-col gap-2 p-5">
              <span className="w-fit rounded-full bg-pine-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-pine-800">{pr.status}</span>
              <h2 className="font-extrabold leading-snug text-pine-950">
                <Link href={`/prosjekt/${pr.id}/`} className="inline-flex min-h-11 items-center hover:text-pine-700 hover:underline">{pr.tittel}</Link>
              </h2>
              <p className="text-sm text-stone-500">{pr.sted} · total bytteverdi ca. {kr(pr.totalVerdiKr)}</p>
              <p className="line-clamp-3 text-sm leading-relaxed text-stone-600">{pr.beskrivelse}</p>
              <p className="mt-auto border-t border-stone-100 pt-3 text-xs text-stone-500">
                <strong className="text-pine-950">{pr.team.length} i teamet</strong>
                {pr.apneRoller.length > 0 && <> · Åpne roller: {pr.apneRoller.join(", ")}</>}
              </p>
              <Link href={`/prosjekt/${pr.id}/`} className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-pine-900 px-4 text-center text-sm font-bold text-white hover:bg-pine-700">
                Se prosjekt og team
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
        <strong>Start ditt eget teamprosjekt:</strong> Legg inn et ønske med alle fagene du trenger, så ringer vi
        sammen partene. Husk sjekklisten i «Regler og skatt» — tiltak som krever søknad til kommunen skal
        tegnes og ansvarsrett avklares før spaden settes i jorden.
      </div>
    </div>
  );
}
