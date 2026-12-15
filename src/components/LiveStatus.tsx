"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

/** Liten statusbrikke: viser om den aapne backend-en svarer (uten innlogging). */
export default function LiveStatus({ kompakt = false }: { kompakt?: boolean }) {
  const [status, setStatus] = useState<"sjekker" | "live" | "demo">("sjekker");

  useEffect(() => {
    let aktiv = true;
    fetch(`${API_URL}/api/health`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP"))))
      .then(() => aktiv && setStatus("live"))
      .catch(() => aktiv && setStatus("demo"));
    return () => {
      aktiv = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status === "sjekker") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/80">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-300" /> {kompakt ? "Sjekker" : "Sjekker backend …"}
      </span>
    );
  }
  if (status === "live") {
    return (
      <span
        title="Backend live · ingen innlogging"
        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-200"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-300" /> {kompakt ? "Live" : "Backend live · ingen innlogging"}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-semibold text-amber-200">
      <span className="h-2 w-2 rounded-full bg-amber-300" /> {kompakt ? "Demo" : "Viser demo-data"}
    </span>
  );
}
