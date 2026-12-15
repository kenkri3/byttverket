import Link from "next/link";
import type { Profil } from "@/lib/types";
import { imgSrc, kr } from "@/lib/api";

export default function ProfilKort({ profil, className = "" }: { profil: Profil; className?: string }) {
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${className}`}>
      <div className="relative h-40 overflow-hidden bg-stone-100 sm:h-44">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc(profil.bilde)}
          alt={`${profil.fag} i arbeid — ${profil.navn}`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {profil.verifisert && (
            <span className="rounded-full bg-pine-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">
              ✓ Verifisert bedrift
            </span>
          )}
          {profil.regulert && (
            <span className="rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-pine-950">
              Registrert fag
            </span>
          )}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white">
          ★ {profil.rating.toFixed(1)} ({profil.anmeldelser})
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="text-base font-bold text-pine-950">
            <Link href={`/profil/${profil.id}/`} className="inline-flex min-h-11 items-center hover:text-pine-700 hover:underline">
              {profil.navn}
            </Link>
          </h3>
          <p className="text-sm text-stone-500">
            {profil.tittel} · {profil.sted}
          </p>
        </div>
        <p className="text-sm">
          <span className="font-semibold text-pine-800">Tilbyr:</span>{" "}
          <span className="text-stone-700">{profil.tilbyr.join(" · ")}</span>
        </p>
        <p className="text-sm">
          <span className="font-semibold text-amber-700">Ønsker:</span>{" "}
          <span className="text-stone-700">{profil.onsker.join(" · ")}</span>
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500">
          <span>
            Bytteverdi ca. <strong className="text-pine-900">{kr(profil.verdiTilbyrKr)}</strong>
          </span>
          <Link
            href={`/profil/${profil.id}/`}
            className="inline-flex min-h-11 items-center rounded-full bg-pine-900 px-4 text-xs font-semibold text-white hover:bg-pine-700"
          >
            Se profil
          </Link>
        </div>
      </div>
    </article>
  );
}
