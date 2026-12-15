import Link from "next/link";
import { SEED_KATEGORIER, SEED_ONSKER, SEED_PROFILER, SEED_PROSJEKTER } from "@/lib/seed";
import { imgSrc, kr } from "@/lib/api";
import ProfilKort from "@/components/ProfilKort";
import Hytte3D from "@/components/Hytte3D";

const STEG = [
  {
    nr: "1",
    tittel: "Legg inn hva du tilbyr — og hva du ønsker",
    tekst: "Snekkeren har ledige timer i vinter og ønsker elektriker til hytta. Skriv det inn, så finner plattformen folk som matcher vei begge veier."
  },
  {
    nr: "2",
    tittel: "Bli enig om bytteverdi",
    tekst: "Forståelig verdiintervall i kroner gjør byttet rettferdig. Finner dere ikke hverandre direkte, foreslår vi bytteringer: A→B→C→A."
  },
  {
    nr: "3",
    tittel: "Utfør, bekreft og få byttebevis",
    tekst: "Begge bekrefter når jobben er gjort. Byttebeviset dokumenterer verdien til skatt og regnskap — bytte er skattepliktig, og det gjør vi enkelt."
  }
];

export default function Hjem() {
  const kategorier = SEED_KATEGORIER;
  const utvalgte = SEED_PROFILER.slice(0, 6);
  const onskerTeaser = SEED_ONSKER.slice(0, 4);

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* HERO */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-pine-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-pine-800">
            Tjenestebytte uten lønn · for fagfolk i Norge
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-pine-950 sm:text-5xl">
            Snekker bytter med elektriker.{" "}
            <span className="text-pine-700">Arkitekt bytter med rørlegger.</span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-stone-600 sm:mt-4 sm:text-lg">
            Fiverr-modellen, men med bytte i stedet for bare penger: legg inn hva du kan tilby og hva du ønsker,
            finn direktebytter og ringer — eller samarbeid i team rundt et helt prosjekt.
          </p>
          <form action="utforsk/" method="get" className="mt-6 flex max-w-xl gap-2" role="search">
            <label htmlFor="hero-sok" className="sr-only">Søk etter fag eller sted</label>
            <input
              id="hero-sok"
              name="q"
              type="search"
              placeholder="F.eks. snekker Tønsberg, arkitekt, elektriker …"
              className="min-h-11 w-full rounded-full border border-stone-300 bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100"
            />
            <button type="submit" className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700">
              Søk
            </button>
          </form>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link href="/lag-onske/" className="inline-flex min-h-11 items-center justify-center rounded-full bg-pine-900 px-5 text-sm font-bold text-white hover:bg-pine-700">
              + Legg inn ønske
            </Link>
            <Link href="/utforsk/" className="inline-flex min-h-11 items-center justify-center rounded-full border border-pine-900 px-5 text-sm font-bold text-pine-900 hover:bg-pine-50">
              Utforsk fagfolk
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            {["Snekker", "Arkitekt", "Elektriker", "Rørlegger", "Maler"].map((fag) => (
              <Link key={fag} href={`/utforsk/?q=${encodeURIComponent(fag)}`} className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-3.5 text-sm font-medium text-pine-900 hover:border-pine-700">
                {fag} ⇄
              </Link>
            ))}
          </div>
          <dl className="mt-7 flex gap-8 text-sm">
            <div><dt className="font-extrabold text-pine-950 text-xl">{SEED_PROFILER.length}</dt><dd className="text-stone-500">Fagprofiler i demo</dd></div>
            <div><dt className="font-extrabold text-pine-950 text-xl">{SEED_ONSKER.length}</dt><dd className="text-stone-500">Åpne ønsker</dd></div>
            <div><dt className="font-extrabold text-pine-950 text-xl">{SEED_PROSJEKTER.length}</dt><dd className="text-stone-500">Teamprosjekter</dd></div>
          </dl>
        </div>
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc("snekker.jpg")}
            alt="Snekker som arbeider med tre på byggeplass"
            className="h-64 w-full rounded-3xl bg-stone-100 object-cover shadow-lg sm:h-80 lg:h-[420px]"
            fetchPriority="high"
          />
          <div className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-white p-4 shadow-lg sm:right-auto">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-700">Eksempel på direktebytte</p>
            <p className="mt-1 text-sm font-semibold text-pine-950">
              Ole (snekker, Tønsberg) ⇄ Ida (elektriker, Sandefjord)
            </p>
            <p className="text-xs text-stone-500">Terrasse mot tavle og lys · ca. {kr(42000)} i bytteverdi · byttebevis signeres</p>
          </div>
        </div>
      </section>

      {/* 3D-MODELL: RÅ ARKITEKTUR */}
      <section aria-labelledby="tre-d-ts">
        <h2 id="tre-d-ts" className="text-2xl font-extrabold text-pine-950">Se hytta vokse frem — i rå arkitektur</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">
          En interaktiv arkitektmodell i rå utførelse: betongfundament, synlig reisverk og takstoler — slik den
          faktisk bygges. Bruk trinnknappene og se jobben til arkitekten, snekkeren, elektrikeren og
          rørleggeren — fire fag som bytter seg imellom til én ferdig hytte. Dra i modellen for å rotere.
        </p>
        <div className="mt-5">
          <Hytte3D />
        </div>
      </section>

      {/* SLik FUNGERER DET */}
      <section aria-labelledby="slik-ts">
        <h2 id="slik-ts" className="text-2xl font-extrabold text-pine-950">Slik fungerer bytte</h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEG.map((s) => (
            <article key={s.nr} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-base font-black text-pine-950">{s.nr}</span>
              <h3 className="mt-3 font-bold text-pine-950">{s.tittel}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{s.tekst}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-pine-900 p-5 text-emerald-50 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-bold text-white">Ingen direkte match? Prøv en bytterring.</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-emerald-100/85">
              Arkitekten vil ha snekker, snekkeren vil ha elektriker, elektrikeren vil ha arkitekt til hytta.
              Tre parter, tre bytter — alle får det de ønsker. Derfor kalles det ringbytte.
            </p>
          </div>
          <Link href="/prosjekter/" className="mt-3 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-bold text-pine-950 hover:bg-amber-300 sm:mt-0">
            Se prosjekter i team
          </Link>
        </div>
      </section>

      {/* KATEGORIER */}
      <section aria-labelledby="kat-ts">
        <div className="flex items-end justify-between gap-4">
          <h2 id="kat-ts" className="text-2xl font-extrabold text-pine-950">Alle fag — bygg, arkitektur og mer</h2>
          <Link href="/utforsk/" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-pine-700 hover:underline">Alle fagfolk →</Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {kategorier.map((k) => (
            <Link key={k.slug} href={`/utforsk/?q=${encodeURIComponent(k.navn.split(" ")[0])}`} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm hover:shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(k.bilde)} alt="" className="h-20 w-full bg-stone-100 object-cover transition group-hover:scale-105 sm:h-28" loading="lazy" decoding="async" />
              <div className="p-3">
                <p className="text-sm font-bold text-pine-950 sm:text-base">{k.navn}{k.regulert ? " *" : ""}</p>
                <p className="text-xs leading-snug text-stone-500">{k.tekst}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone-500">* Regulerte fag (elektrisk, rør) kan kun utføres av registrert virksomhet — det er markert på hver profil.</p>
      </section>

      {/* UTVALGTE PROFILER */}
      <section aria-labelledby="prof-ts">
        <div className="flex items-end justify-between gap-4">
          <h2 id="prof-ts" className="text-2xl font-extrabold text-pine-950">Fagfolk som bytter nå</h2>
          <Link href="/utforsk/" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-pine-700 hover:underline">Utforsk alle →</Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {utvalgte.map((p, i) => (
            <ProfilKort key={p.id} profil={p} className={i >= 3 ? "hidden sm:flex" : ""} />
          ))}
        </div>
      </section>

      {/* ONSKETAVLA TEASER + PROSJEKTER */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-pine-950">Ønsketavla</h2>
            <Link href="/onsketavla/" className="inline-flex min-h-11 items-center text-sm font-semibold text-pine-700 hover:underline">Alle ønsker →</Link>
          </div>
          <ul className="mt-4 space-y-3">
            {onskerTeaser.map((o, i) => (
              <li key={o.id} className={i === 3 ? "hidden sm:block" : ""}>
                <Link href="/onsketavla/" className="block rounded-2xl border border-stone-200 bg-white p-4 shadow-sm hover:border-pine-700">
                  <p className="font-bold text-pine-950">{o.tittel}</p>
                  <p className="mt-1 text-sm text-stone-500">{o.sted} · {o.tidsvindu} · ca. {kr(o.verdiKr)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-pine-950">Samarbeid om prosjekter</h2>
            <Link href="/prosjekter/" className="inline-flex min-h-11 items-center text-sm font-semibold text-pine-700 hover:underline">Alle prosjekter →</Link>
          </div>
          <ul className="mt-4 space-y-3">
            {SEED_PROSJEKTER.map((pr) => (
              <li key={pr.id}>
                <Link href={`/prosjekt/${pr.id}/`} className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm hover:border-pine-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgSrc(pr.bilde)} alt="" className="h-16 w-20 shrink-0 rounded-xl bg-stone-100 object-cover" loading="lazy" decoding="async" />
                  <span>
                    <span className="block font-bold text-pine-950">{pr.tittel}</span>
                    <span className="block text-sm text-stone-500">{pr.sted} · {pr.team.length} i teamet · {pr.status}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-amber-400 p-7 text-pine-950 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="text-2xl font-extrabold">Hva kan du tilby — og hva ønsker du?</h2>
          <p className="mt-1 max-w-xl text-sm font-medium text-pine-900/80">
            Legg inn et ønske på ett minutt. Det vises på Ønsketavla og sendes til den åpne backend-en, helt uten innlogging i demoen.
          </p>
        </div>
        <Link href="/lag-onske/" className="mt-4 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-pine-950 px-6 text-sm font-bold text-white hover:bg-pine-800 sm:mt-0">
          Legg inn ønske →
        </Link>
      </section>
    </div>
  );
}
