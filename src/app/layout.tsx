import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import LiveStatus from "@/components/LiveStatus";
import AiWidget from "@/components/AiWidget";
import { API_URL } from "@/lib/api";

export const metadata: Metadata = {
  title: "Byttverket — bytt tjenester med håndverkere",
  description:
    "Snekker bytter med elektriker. Arkitekt bytter med rørlegger. Finn fagfolk, legg inn ønsker og samarbeid i prosjekter — med dokumentert bytteverdi etter norske regler."
};

const NAV = [
  { href: "/utforsk/", label: "Utforsk fagfolk" },
  { href: "/onsketavla/", label: "Ønsketavla" },
  { href: "/prosjekter/", label: "Prosjekter" },
  { href: "/slik-fungerer-det/", label: "Slik bytter du" },
  { href: "/regler/", label: "Regler og skatt" },
  { href: "/backend/", label: "Backend" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nb">
      <body className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-40 bg-pine-900 text-white shadow">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Byttverket — til forsiden">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-lg font-black text-pine-950" aria-hidden>
                ⇄
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-extrabold tracking-tight">Byttverket</span>
                <span className="block text-[11px] font-medium text-emerald-200/80">Bytt tjenester · samarbeid i prosjekt</span>
              </span>
            </Link>
            <nav className="flex flex-wrap items-center gap-1 text-sm font-medium" aria-label="Hovedmeny">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10 hover:text-white">
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-3">
              <LiveStatus />
              <Link href="/lag-onske/" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-pine-950 hover:bg-amber-300">
                + Legg inn ønske
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

        <footer className="bg-pine-950 text-emerald-100/80">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-2 text-base font-bold text-white">Byttverket</p>
              <p>
                Markedsplass for tjenestebytte mellom håndverkere, arkitekter og andre fag — direktebytte, bytteringer og
                prosjektsamarbeid. Uten lønn, med dokumentert verdi.
              </p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-white">Utforsk</p>
              <ul className="space-y-1.5">
                <li><Link className="hover:text-white" href="/utforsk/">Alle fagfolk</Link></li>
                <li><Link className="hover:text-white" href="/onsketavla/">Ønsketavla</Link></li>
                <li><Link className="hover:text-white" href="/prosjekter/">Samarbeidsprosjekter</Link></li>
                <li><Link className="hover:text-white" href="/byttebevis/">Byttebevis-generator</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold text-white">Åpen backend (MVP)</p>
              <p className="mb-2">
                API-et kan sees uten innlogging:{" "}
                <a className="break-all font-medium text-amber-300 hover:text-amber-200" href={API_URL} target="_blank" rel="noreferrer">
                  {API_URL}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-emerald-100/60">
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
