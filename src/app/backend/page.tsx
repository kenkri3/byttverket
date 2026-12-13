import type { Metadata } from "next";
import BackendClient from "@/components/BackendClient";

export const metadata: Metadata = {
  title: "Backend — Byttverket",
  description: "Se den åpne backend-en uten innlogging: helsestatus, antall profiler og ønsker, og alle API-endepunkter."
};

export default function BackendSide() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-extrabold text-pine-950">Backend — åpen og synlig</h1>
      <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">
        Frontenden du ser nå er statisk (GitHub Pages), men dataene kommer fra en ekte backend på Railway.
        Du trenger <strong>ingen innlogging</strong> for å se den jobbe: statusen under hentes live, og hvert
        endepunkt kan åpnes rett i nettleseren.
      </p>
      <div className="mt-6">
        <BackendClient />
      </div>
    </div>
  );
}
