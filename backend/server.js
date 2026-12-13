// Byttverket backend API (MVP)
// Aapen og synlig uten innlogging: alle GET-endepunkter er offentlige.
// POST /api/onsker er demo-opprettelse uten innlogging (validering + rate-limit).
// Lagring er i minne for MVP: nye oensker nullstilles ved redeploy.
const express = require("express");
const cors = require("cors");
const { profiler, onsker, prosjekter, kategorier } = require("./data");

const app = express();
const PORT = process.env.PORT || 8080;
const startedAt = new Date().toISOString();

app.use(express.json({ limit: "32kb" }));
app.use(
  cors({
    origin: true, // MVP: aapen for GitHub Pages-frontenden og localhost
    methods: ["GET", "POST", "OPTIONS"]
  })
);

// Enkel rate-limit for POST (per IP, 20 kall / 10 min)
const postLog = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip || "ukjent";
  const now = Date.now();
  const hits = (postLog.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 20) {
    return res.status(429).json({ ok: false, feil: "For mange kall. Vent litt og proev igjen." });
  }
  hits.push(now);
  postLog.set(ip, hits);
  next();
}

// In-memory kopi av oensker (demo-POST legger til her)
const oenskerLive = [...onsker];

app.get("/", (req, res) => {
  res.json({
    navn: "Byttverket API",
    versjon: "1.0.0-mvp",
    beskrivelse: "Aapen backend for Byttverket. Ingen innlogging kreves for aa lese data.",
    startTid: startedAt,
    endepunkter: {
      helse: "/api/health",
      profiler: "/api/profiler",
      profil: "/api/profiler/:id",
      oensker: "/api/onsker",
      prosjekter: "/api/prosjekter",
      prosjekt: "/api/prosjekter/:id",
      kategorier: "/api/kategorier"
    },
    antall: {
      profiler: profiler.length,
      oensker: oenskerLive.length,
      prosjekter: prosjekter.length,
      kategorier: kategorier.length
    }
  });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, tjeneste: "byttverket-api", tid: new Date().toISOString(), startTid: startedAt });
});

app.get("/api/profiler", (req, res) => {
  const { fag, sted, sok } = req.query;
  let liste = profiler;
  if (fag) liste = liste.filter((p) => p.fag.toLowerCase().includes(String(fag).toLowerCase()));
  if (sted) liste = liste.filter((p) => p.sted.toLowerCase().includes(String(sted).toLowerCase()));
  if (sok) {
    const q = String(sok).toLowerCase();
    liste = liste.filter((p) =>
      [p.navn, p.fag, p.sted, p.fylke, ...p.tilbyr, ...p.onsker].join(" ").toLowerCase().includes(q)
    );
  }
  res.json({ ok: true, antall: liste.length, profiler: liste });
});

app.get("/api/profiler/:id", (req, res) => {
  const profil = profiler.find((p) => p.id === req.params.id);
  if (!profil) return res.status(404).json({ ok: false, feil: "Fant ikke profil" });
  res.json({ ok: true, profil });
});

app.get("/api/onsker", (req, res) => {
  res.json({ ok: true, antall: oenskerLive.length, onsker: oenskerLive });
});

app.post("/api/onsker", rateLimit, (req, res) => {
  const { tittel, fag, onskerFag, sted, verdiKr, tidsvindu, beskrivelse } = req.body || {};
  if (!tittel || !onskerFag || !sted) {
    return res.status(400).json({ ok: false, feil: "Tittel, oensket fag og sted er paakrevd." });
  }
  const nytt = {
    id: "demo-" + Date.now().toString(36),
    tittel: String(tittel).slice(0, 120),
    fag: String(fag || "Privatperson").slice(0, 60),
    onskerFag: String(onskerFag).slice(0, 60),
    sted: String(sted).slice(0, 80),
    verdiKr: Number.isFinite(Number(verdiKr)) ? Number(verdiKr) : 0,
    tidsvindu: String(tidsvindu || "Etter avtale").slice(0, 60),
    beskrivelse: String(beskrivelse || "").slice(0, 600),
    profilId: null,
    bilde: "snekker.jpg",
    demoInnsendt: true,
    opprettet: new Date().toISOString()
  };
  oenskerLive.unshift(nytt);
  res.status(201).json({ ok: true, onsk: nytt, merknad: "Demo-MVP: lagres i minne og nullstilles ved redeploy." });
});

app.get("/api/prosjekter", (req, res) => {
  res.json({ ok: true, antall: prosjekter.length, prosjekter });
});

app.get("/api/prosjekter/:id", (req, res) => {
  const prosjekt = prosjekter.find((p) => p.id === req.params.id);
  if (!prosjekt) return res.status(404).json({ ok: false, feil: "Fant ikke prosjekt" });
  const team = prosjekt.team.map((t) => ({
    rolle: t.rolle,
    profil: profiler.find((p) => p.id === t.profilId) || null
  }));
  res.json({ ok: true, prosjekt: { ...prosjekt, teamMedProfil: team } });
});

app.get("/api/kategorier", (req, res) => {
  res.json({ ok: true, antall: kategorier.length, kategorier });
});

app.use((req, res) => {
  res.status(404).json({ ok: false, feil: "Ukjent sti. Se GET / for endepunkter." });
});

app.listen(PORT, () => {
  console.log(`Byttverket API lytter paa port ${PORT} (startet ${startedAt})`);
});
