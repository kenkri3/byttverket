"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LiveStatus from "@/components/LiveStatus";

const NAV = [
  { href: "/utforsk/", label: "Utforsk fagfolk" },
  { href: "/onsketavla/", label: "Ønsketavla" },
  { href: "/prosjekter/", label: "Prosjekter" },
  { href: "/slik-fungerer-det/", label: "Slik bytter du" },
  { href: "/regler/", label: "Regler og skatt" },
  { href: "/backend/", label: "Backend" }
];

function erAktiv(pathname: string | null, href: string) {
  if (!pathname) return false;
  const ren = href.replace(/\/$/, "");
  return pathname === ren || pathname.startsWith(ren + "/");
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [apen, setApen] = useState(false);

  useEffect(() => {
    setApen(false);
  }, [pathname]);

  useEffect(() => {
    if (!apen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setApen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [apen]);

  return (
    <header className="sticky top-0 z-40 bg-pine-900 text-white shadow-sm print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Byttverket — til forsiden">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-lg font-black text-pine-950" aria-hidden>
            ⇄
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight">Byttverket</span>
            <span className="hidden text-[11px] font-medium text-emerald-200/80 xl:block">Bytt tjenester · samarbeid i prosjekt</span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-0.5 text-[13px] font-medium lg:flex" aria-label="Hovedmeny">
          {NAV.map((n) => {
            const aktiv = erAktiv(pathname, n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={aktiv ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-2.5 transition-colors ${
                  aktiv ? "bg-white/10 font-semibold text-amber-300" : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden xl:inline-flex">
            <LiveStatus kompakt />
          </span>
          <Link
            href="/lag-onske/"
            className="hidden min-h-11 items-center rounded-full bg-amber-400 px-3.5 text-sm font-bold text-pine-950 hover:bg-amber-300 sm:inline-flex sm:px-4"
          >
            <span className="hidden sm:inline">+ Legg inn ønske</span>
          </Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("byttverket:ai"))}
            aria-label="Åpne AI-assistenten Aina"
            className="inline-flex h-11 w-11 flex-col items-center justify-center rounded-xl bg-white/10 text-amber-300 leading-none hover:bg-white/15 sm:hidden"
          >
            <span className="text-base" aria-hidden>✦</span>
            <span className="text-[10px] font-bold" aria-hidden>AI</span>
          </button>
          <button
            type="button"
            onClick={() => setApen((a) => !a)}
            aria-label={apen ? "Lukk menyen" : "Åpne menyen"}
            aria-expanded={apen}
            aria-controls="mobilmeny"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/15 lg:hidden"
          >
            {apen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {apen && (
        <div id="mobilmeny" className="border-t border-white/10 bg-pine-900 px-4 pb-4 pt-3 lg:hidden">
          <nav className="grid gap-1" aria-label="Hovedmeny mobil">
            {NAV.map((n) => {
              const aktiv = erAktiv(pathname, n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setApen(false)}
                  aria-current={aktiv ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-medium ${
                    aktiv ? "bg-white/10 font-semibold text-amber-300" : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setApen(false);
              window.dispatchEvent(new Event("byttverket:ai"));
            }}
            className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold text-white hover:bg-white/10"
          >
            <span aria-hidden>✦</span> Spør Aina (AI)
          </button>
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3">
            <LiveStatus />
          </div>
          <Link
            href="/lag-onske/"
            onClick={() => setApen(false)}
            className="mt-3 flex min-h-11 w-full items-center justify-center rounded-full bg-amber-400 px-4 text-sm font-bold text-pine-950 hover:bg-amber-300"
          >
            + Legg inn ønske
          </Link>
        </div>
      )}
    </header>
  );
}
