import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Regler og skatt ved tjenestebytte — Byttverket",
  description: "Slik bytter du lovlig i Norge: skatt på byttehandel, MVA, faktura med motregning, regulerte fag, søknadsplikt og HMS."
};

const INNHOLD = [
  { id: "skatt", tittel: "1. Byttehandel er skattepliktig" },
  { id: "faktura", tittel: "2. Faktura med motregning" },
  { id: "regulerte-fag", tittel: "3. Regulerte fag" },
  { id: "soknadsplikt", tittel: "4. Søknadsplikt og HMS" },
  { id: "personvern", tittel: "5. Personvern og tillit" }
];

function Seksjon({ id, tittel, children }: { id: string; tittel: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-extrabold text-pine-950">{tittel}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone-700">{children}</div>
    </section>
  );
}

export default function ReglerSide() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-pine-950">Regler og skatt — bytt lovlig i Norge</h1>
        <p className="mt-2 leading-relaxed text-stone-600">
          Bytte er en fin måte å få ting gjort på — men det er ikke «gratis» i skattelovens øyne. Denne siden
          forklarer spillereglene i kortform og viser hvordan Byttverket hjelper deg å holde orden.
          <strong> Dette er generell informasjon, ikke juridisk eller regnskapsmessig rådgivning.</strong> Sjekk
          alltid Skatteetaten.no og eventuelt regnskapsfører ved større bytter.
        </p>
      </div>

      <nav aria-label="Innhold på siden" className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-pine-900">Innhold</h2>
        <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
          {INNHOLD.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-pine-800 underline decoration-stone-300 underline-offset-2 hover:bg-pine-50 hover:text-pine-950">
                {i.tittel}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Seksjon id="skatt" tittel="1. Byttehandel er skattepliktig til markedsverdi">
        <p>
          Når du får en tjeneste i bytte mot en annen, har du mottatt en naturalytelse med en verdi.
          Etter skatteloven beskattes slik inntekt til <strong>markedsverdi</strong> (det det ville kostet å kjøpe tjenesten).
          Har du gitt fra deg arbeid tilsvarende, har du samtidig en inntekt fra det arbeidet.
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Næringsdrivende:</strong> Før verdien som inntekt/omsetning i regnskapet, og utsted faktura til motparten med «motregning/bytte» notert. MVA-håndtering gjelder som ved ordinært salg der vilkårene for MVA er oppfylt.</li>
          <li><strong>Privatpersoner:</strong> Enkeltstående, ikke-erhvervsmessig bytte mellom venner er vanligvis ikke næringsvirksomhet — men blir byttingen regelmessig, organisert eller i stort omfang, kan den skattlegges. Da må verdien føres i skattemeldingen. Tviler du, spør Skatteetaten.</li>
          <li><strong>Byttebeviset vårt</strong> dokumenterer partene, arbeidene og avtalt verdi — slik blir det enkelt å føre riktig og å vise frem dokumentasjon ved kontroll.</li>
        </ul>
      </Seksjon>

      <Seksjon id="faktura" tittel="2. Faktura med motregning — slik gjør bedrifter det">
        <p>
          To bedrifter som bytter tjenester utsteder hver sin faktura med avtalt verdi og noterer at oppgjør skjer
          ved motregning. Netto kontantoppgjør blir null når verdiene er like, men begge fakturaene viser reell
          omsetning — det er poenget. Trenger den ene parten et tillegg for differansen, faktureres tillegget
          separat og betales med kvittering. <strong>Aldri kontanter «under bordet».</strong>
        </p>
        <p>
          Bruk <Link href="/byttebevis/" className="font-semibold text-pine-800 underline">Byttebevis-generatoren</Link> til
          å lage dokumentet før dere starter, og la regnskapsføreren godkjenne oppsettet ved større prosjekter.
        </p>
      </Seksjon>

      <Seksjon id="regulerte-fag" tittel="3. Regulerte fag — kun registrert virksomhet">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Elektrisk arbeid:</strong> Kan bare utføres av virksomhet registrert hos Direktoratet for samfunnssikkerhet og beredskap (DSB) innenfor sitt område. Private «elsker»-avtaler er ikke lovlige utførelser.</li>
          <li><strong>Rørlegger/VVS:</strong> Arbeid på vann- og avløpsinstallasjoner skal utføres av kvalifisert/foretak med relevant godkjenning; mange kommuner krever dokumentasjon ved tilkobling.</li>
          <li><strong>Byggetiltak med ansvarsrett:</strong> Tiltak som krever søknad (tilbygg, bruksendring, større ombygging) skal forestås av foretak med sentralé godkjenning / ansvarsrett etter plan- og bygningsloven og TEK17.</li>
        </ul>
        <p>Derfor merker Byttverket regulerte fag tydelig («Registrert fag») på profiler og ønsker.</p>
      </Seksjon>

      <Seksjon id="soknadsplikt" tittel="4. Søknadsplikt og byggherreansvar (HMS/SHA)">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Mye småarbeid er unntatt fra søknad, men tilbygg, påbygg, bruksendring og riving over visse størrelser er <strong>søknadspliktige</strong>. Sjekk alltid mot kommunens nettsider før dere begynner.</li>
          <li>Som byggherre har du ansvar for sikkerheten på byggeplassen (SHA/HMS), jf. byggherreforskriften — også ved bytteprosjekter. Fordelene med å bytte opphever ikke ansvaret.</li>
          <li>Hold arbeidsplassen ryddig, sikret og dokumentert. Bruk verneutstyr, og la fagfolk gjøre fagkritiske deler.</li>
        </ul>
      </Seksjon>

      <Seksjon id="personvern" tittel="5. Personvern og tillit på plattformen">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Vi ber aldri om fødselsnummer eller BankID i MVP-en. Telefon og e-post deles først når dere selv avtaler et bytte.</li>
          <li>Anmeldelser gis bare etter dokumenterte, fullførte bytter — det er tilliten som er valutaen her.</li>
          <li>Vi formidler ingen betalinger og tar ingen provisjon av bytteverdien i demoen. Fremtidig bedriftsabonnement offentliggjøres før det innføres.</li>
        </ul>
        <p>
          <strong>Kort oppsummert:</strong> opptred ærlig, pris byttet til markedsverdi, skriv det ned i byttebeviset,
          bruk registrerte fagfolk til regulerte jobber — så er bytte en win-win for alle.
        </p>
      </Seksjon>
    </div>
  );
}
