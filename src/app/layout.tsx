import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import AiWidget from "@/components/AiWidget";
import SiteHeader from "@/components/SiteHeader";
import { API_URL } from "@/lib/api";

export const metadata: Metadata = {
  title: "Byttverket — bytt tjenester med håndverkere",
  description:
    "Snekker bytter med elektriker. Arkitekt bytter med rørlegger. Finn fagfolk, legg inn ønsker og samarbeid i prosjekter — med dokumentert bytteverdi etter norske regler."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb">
      <body className="flex min-h-screen flex-col">
        <a
          href="#innhold"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-pine-950"
        >
          Hopp til innhold
        </a>
        <SiteHeader />

        <main id="innhold" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none">
          {children}
        </main>

        <footer className="bg-pine-950 pb-24 text-emerald-100/80 print:hidden">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-2 text-base font-bold text-white">Byttverket</p>
              <p>
                Markedsplass for tjenestebytte mellom håndverkere, arkitekter og andre fag — direktebytte, bytteringer og
                prosjektsamarbeid. Uten lønn, med dokumentert verdi.
              </p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-white">Utforsk</p>
              <ul className="space-y-0.5">
                <li><Link className="inline-flex min-h-11 items-center hover:text-white" href="/utforsk/">Alle fagfolk</Link></li>
                <li><Link className="inline-flex min-h-11 items-center hover:text-white" href="/onsketavla/">Ønsketavla</Link></li>
                <li><Link className="inline-flex min-h-11 items-center hover:text-white" href="/prosjekter/">Samarbeidsprosjekter</Link></li>
                <li><Link className="inline-flex min-h-11 items-center hover:text-white" href="/byttebevis/">Byttebevis-generator</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold text-white">Åpen backend (MVP)</p>
              <p className="mb-2">
                API-et kan sees uten innlogging:{" "}
                <a className="inline-block break-all py-1.5 font-medium text-amber-300 hover:text-amber-200" href={API_URL} target="_blank" rel="noreferrer">
                  {API_URL}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-emerald-100/80">
                Demo: profiler og organisasjonsnumre er fiktive eksempler. Bytte er skattepliktig til markedsverdi — se
                «Regler og skatt». Innholdet er ikke juridisk rådgivning.
              </p>
            </div>
          </div>
        </footer>
        <AiWidget />
      </body>
    </html>
  );
}
