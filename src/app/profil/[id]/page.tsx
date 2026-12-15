import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SEED_PROFILER } from "@/lib/seed";
import { imgSrc, kr } from "@/lib/api";
import ProfilKort from "@/components/ProfilKort";

export function generateStaticParams() {
  return SEED_PROFILER.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = SEED_PROFILER.find((x) => x.id === id);
  if (!p) return { title: "Profil ikke funnet — Byttverket" };
  return {
    title: `${p.navn} (${p.fag}) — bytter tjenester i ${p.sted} | Byttverket`,
    description: `${p.navn} tilbyr ${p.tilbyr.join(", ")} og ønsker ${p.onsker.join(", ")}. Bytteverdi ca. ${kr(p.verdiTilbyrKr)}.`
  };
}

export default async function ProfilSide({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profil = SEED_PROFILER.find((p) => p.id === id);
  if (!profil) notFound();

  const matcher = SEED_PROFILER.filter((p) => p.id !== profil.id && profil.onsker.includes(p.fag)).slice(0, 3);
  const matcherIder = new Set(matcher.map((p) => p.id));
  const lignende = SEED_PROFILER.filter(
    (p) => p.id !== profil.id && !matcherIder.has(p.id) && p.onsker.includes(profil.fag)
  ).slice(0, 3);

  return (
    <div className="space-y-8">
      <nav className="text-sm text-stone-500" aria-label="Brødsmulesti">
        <Link href="/" className="inline-flex min-h-11 items-center hover:underline">Forside</Link> {" / "}
        <Link href="/utforsk/" className="inline-flex min-h-11 items-center hover:underline">Utforsk</Link> {" / "}
        <span className="font-medium text-pine-950">{profil.navn}</span>
      </nav>

      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm lg:flex">
        <div className="relative bg-stone-100 lg:w-2/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc(profil.bilde)} alt={`${profil.fag} i arbeid — ${profil.navn}`} className="h-56 w-full object-cover sm:h-72 lg:h-full" />
          <div className="absolute left-4 top-4 flex gap-1.5">
            {profil.verifisert && <span className="rounded-full bg-pine-900/90 px-2.5 py-1 text-xs font-semibold text-white">✓ Verifisert bedrift</span>}
            {profil.regulert && <span className="rounded-full bg-amber-500 px-2.5 py-1 text-xs font-semibold text-pine-950">Registrert fag</span>}
          </div>
        </div>
        <div className="flex-1 p-6">
          <h1 className="text-3xl font-extrabold text-pine-950">{profil.navn}</h1>
          <p className="mt-1 text-stone-500">{profil.tittel} · {profil.sted}, {profil.fylke}</p>
          <p className="mt-1 text-sm font-semibold text-pine-900">★ {profil.rating.toFixed(1)} · {profil.anmeldelser} anmeldelser etter fullførte bytter</p>
          <p className="mt-4 leading-relaxed text-stone-700">{profil.om}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-pine-50 p-4">
              <h2 className="font-bold text-pine-900">Jeg tilbyr</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
                {profil.tilbyr.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <p className="mt-2 text-sm">Bytteverdi ca. <strong>{kr(profil.verdiTilbyrKr)}</strong></p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <h2 className="font-bold text-amber-800">Jeg ønsker</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
                {profil.onsker.map((t) => (
                  <li key={t}>
                    <Link href={`/utforsk/?q=${encodeURIComponent(t)}`} className="underline decoration-stone-300 underline-offset-2 hover:text-amber-800 hover:decoration-amber-600">
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm">Ønsker for ca. <strong>{kr(profil.verdiOnskerKr)}</strong></p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-xl border border-stone-200 p-3"><dt className="text-stone-500">Tilgjengelighet</dt><dd className="font-semibold text-pine-950">{profil.tilgjengelighet}</dd></div>
            <div className="rounded-xl border border-stone-200 p-3"><dt className="text-stone-500">Organisasjonsnummer (demo)</dt><dd className="font-semibold text-pine-950">{profil.orgNr ?? "Privatperson / enkeltoppdrag"}</dd></div>
            <div className="col-span-2 rounded-xl border border-stone-200 p-3 sm:col-span-1"><dt className="text-stone-500">Område</dt><dd className="font-semibold text-pine-950">{profil.fylke} og omegn</dd></div>
          </dl>

          {profil.regulert && (
            <p className="mt-4 rounded-xl bg-amber-100 p-3 text-sm text-amber-900">
              <strong>Regulert fag:</strong> Elektrisk/rørleggerarbeid kan kun utføres av registrert virksomhet
              (Forskrift om elektriske lavspenningsanlegg / sentral godkjenning). Bytt kun mot dokumenterte fagfolk.
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={`/byttebevis/?a=${profil.id}`} className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700 sm:w-auto">
              Lag et bytteforslag
            </Link>
            <Link href="/onsketavla/" className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-pine-900 px-5 text-sm font-bold text-pine-900 hover:bg-pine-50 sm:w-auto">
              Se åpne ønsker
            </Link>
          </div>
          <p className="mt-3 text-xs text-stone-500">
            Merk: «{profil.navn}» er en demo-profil i MVP-en. I produksjon verifiseres org.nr. mot Enhetsregisteret.
          </p>
        </div>
      </section>

      {matcher.length > 0 && (
        <section>
          <h2 className="text-xl font-extrabold text-pine-950">Kan bytte direkte med {profil.navn.split(" ")[0]}</h2>
          <p className="text-sm text-stone-500">Disse fagene står på ønskelista til profilen:</p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matcher.map((p) => <ProfilKort key={p.id} profil={p} />)}
          </div>
        </section>
      )}

      {lignende.length > 0 && (
        <section>
          <h2 className="text-xl font-extrabold text-pine-950">Flere som ønsker {profil.fag}</h2>
          <p className="text-sm text-stone-500">Disse ønsker det {profil.navn.split(" ")[0]} tilbyr. Det er her bytteringer oppstår.</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lignende.map((p) => <ProfilKort key={p.id} profil={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
