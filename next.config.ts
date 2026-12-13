import type { NextConfig } from "next";

// Statisk eksport saa frontenden kan hostes paa GitHub Pages.
// Base-path settes til /byttverket i Pages-bygget (NEXT_PUBLIC_BASE_PATH),
// og er tom lokalt. API-URL-en leses fra NEXT_PUBLIC_API_URL i bygg (se src/lib/api.ts).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
  trailingSlash: true
};

export default nextConfig;
