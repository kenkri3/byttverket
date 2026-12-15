import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SEED_PROFIL_BY_ID } from "@/lib/seed-extra";
import { SEED_PROSJEKTER } from "@/lib/seed";
import { imgSrc, kr } from "@/lib/api";
import AiProsjektplan from "@/components/AiProsjektplan";

export function generateStaticParams() {
  return SEED_PROSJEKTER.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = SEED_PROSJEKTER.find((x) => x.id === id);
  if (!p) return { title: "Prosjekt ikke funnet — Byttverket" };
  return { title: `${p.tittel} | Byttverket`, description: p.beskrivelse };
}

export default async function ProsjektSide({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prosjekt = SEED_PROSJEKTER.find((p) => p.id === id);
  if (!prosjekt) notFound();

  return (
    <div className="space-y-8">
      <nav className="text-sm text-stone-500" aria-label="Brødsmulesti">
        <Link href="/" className="inline-flex min-h-11 items-center hover:underline">Forside</Link> {" / "}
        <Link href="/prosjekter/" className="inline-flex min-h-11 items-center hover:underline">Prosjekter</Link> {" / "}
        <span className="font-medium text-pine-950">{prosjekt.tittel}</span>
      </nav>

      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgSrc(prosjekt.bilde)} alt="" className="h-56 w-full bg-stone-100 object-cover sm:h-80" />
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-pine-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-pine-800">{prosjekt.status}</span>
            <span className="text-sm text-stone-500">{prosjekt.sted} · total bytteverdi ca. {kr(prosjekt.totalVerdiKr)}</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-pine-950">{prosjekt.tittel}</h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-stone-700">{prosjekt.beskrivelse}</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-extrabold text-pine-950">Teamet</h2>
          <ul className="mt-3 divide-y divide-stone-100">
            {prosjekt.team.map((m) => {
              const p = SEED_PROFIL_BY_ID[m.profilId];
              return (
                <li key={m.profilId} className="flex items-start gap-3 py-3 sm:gap-4">
                  {p && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgSrc(p.bilde)} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-stone-100 object-cover sm:h-14 sm:w-14" loading="lazy" />
                      <div className="min-w-0 flex-1">
                        <Link href={`/profil/${p.id}/`} className="inline-flex min-h-11 items-center font-bold text-pine-950 hover:underline">{p.navn}</Link>
                        <p className="break-words text-sm text-stone-600">{m.rolle}</p>
                      </div>
                      <span className="shrink-0 pt-2 text-sm font-semibold text-pine-900">★ {p.rating.toFixed(1)}</span>
                    </>
                  )}
                  {!p && <p className="text-sm text-stone-600">{m.rolle}</p>}
                </li>
              );
            })}
          </ul>
          {prosjekt.apneRoller.length > 0 && (
            <div className="mt-4 rounded-xl bg-amber-50 p-4">
              <h3 className="font-bold text-amber-900">Åpne roller i teamet</h3>
              <ul className="mt-1.5 list-disc pl-5 text-sm text-amber-950">
                {prosjekt.apneRoller.map((r) => <li key={r}>{r}</li>)}
              </ul>
              <Link href={`/lag-onske/?tittel=${encodeURIComponent(`Interesse for ${prosjekt.tittel}`)}&beskrivelse=${encodeURIComponent(`Jeg kan bidra i prosjektet «${prosjekt.tittel}» i ${prosjekt.sted}.`)}`} className="mt-3 inline-flex min-h-11 items-center rounded-full bg-pine-900 px-4 text-xs font-bold text-white hover:bg-pine-700">
                Meld interesse via ønske
              </Link>
            </div>
          )}
        </div>

        <aside className="min-w-0 space-y-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="font-extrabold text-pine-950">Fremdriftsplan</h2>
            <ol className="mt-3 space-y-2.5 text-sm">
              {prosjekt.faser.map((f, i) => (
                <li key={f} className="flex gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pine-900 text-xs font-bold text-white">{i + 1}</span>
                  <span className="text-stone-700">{f}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-pine-700 bg-pine-50 p-5 text-sm leading-relaxed text-pine-950">
            <h2 className="font-extrabold">Før dere starter</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Avklar om tiltaket er søknadspliktig (plan- og bygningsloven, TEK17).</li>
              <li>Regulerte fag kun med registrert virksomhet og ansvarsrett der det kreves.</li>
              <li>Avtal SHA/HMS og hvem som er byggherre på papiret.</li>
              <li>Signér bytteavtale med verdi før første hammer slag.</li>
            </ul>
            <Link href="/regler/" className="mt-3 inline-flex min-h-11 items-center font-bold text-pine-800 underline">Les regler og skatt →</Link>
          </div>
        </aside>
      </section>

      <AiProsjektplan prosjektId={prosjekt.id} />
    </div>
  );
}
