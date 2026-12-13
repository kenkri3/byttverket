// Byttverket backend API (MVP)
// Aapen og synlig uten innlogging: alle GET-endepunkter er offentlige.
// POST /api/onsker er demo-opprettelse uten innlogging (validering + rate-limit).
// Lagring er i minne for MVP: nye oensker nullstilles ved redeploy.
const express = require("express");
const cors = require("cors");
const { profiler, onsker, prosjekter, kategorier } = require("./data");
const { OPPER_MODEL, aiAktiv, kallOpper, lagKontekst, BASIS_PROMPT, hentJsonFraTekst } = require("./ai");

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

// Strengere rate-limit for AI (30 kall / 10 min per IP) - AI koster penger og tid.
const aiLogg = new Map();
function aiRateLimit(req, res, next) {
  const ip = req.ip || "ukjent";
  const now = Date.now();
  const hits = (aiLogg.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 30) {
    return res.status(429).json({ ok: false, feil: "AI-brukstaket for denne økten er nådd. Vent noen minutter og prøv igjen." });
  }
  hits.push(now);
  aiLogg.set(ip, hits);
  next();
}

function aiFeilSvar(res, err) {
  const status = err.status && Number.isInteger(err.status) ? err.status : 502;
  return res.status(status).json({
    ok: false,
    feil: err.message || "AI feilet. Prøv igjen om et øyeblikk.",
    aiAktiv: aiAktiv()
  });
}

app.get("/", (req, res) => {
  res.json({
    navn: "Byttverket API",
    versjon: "1.0.0-mvp",
    beskrivelse: "Aapen backend for Byttverket. Ingen innlogging kreves for aa lese data.",
    startTid: startedAt,
    ai: { aktiv: aiAktiv(), modell: aiAktiv() ? OPPER_MODEL : null, leverandor: "Opper (DeepSeek, EU-inferens)" },
    endepunkter: {
      helse: "/api/health",
      profiler: "/api/profiler",
      profil: "/api/profiler/:id",
      oensker: "/api/onsker",
      prosjekter: "/api/prosjekter",
      prosjekt: "/api/prosjekter/:id",
      kategorier: "/api/kategorier",
      aiChat: "POST /api/ai/chat",
      aiMatch: "POST /api/ai/match",
      aiFormuler: "POST /api/ai/formuler",
      aiProsjektplan: "POST /api/ai/prosjektplan"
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
  res.json({ ok: true, tjeneste: "byttverket-api", tid: new Date().toISOString(), startTid: startedAt, ai: { aktiv: aiAktiv(), modell: aiAktiv() ? OPPER_MODEL : null } });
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

// ---------- AI (via Opper DeepSeek, kun gjennom backend) ----------

app.post("/api/ai/chat", aiRateLimit, async (req, res) => {
  try {
    const meldingerRa = Array.isArray(req.body?.meldinger) ? req.body.meldinger : [];
    const meldinger = meldingerRa
      .filter((m) => m && (m.rolle === "bruker" || m.rolle === "assistent") && typeof m.tekst === "string" && m.tekst.trim())
      .slice(-8)
      .map((m) => ({
        role: m.rolle === "bruker" ? "user" : "assistant",
        content: String(m.tekst).slice(0, 1000)
      }));
    if (meldinger.length === 0 || meldinger[meldinger.length - 1].role !== "user") {
      return res.status(400).json({ ok: false, feil: "Send minst én brukermelding (rolle: bruker)." });
    }
    const kontekst = lagKontekst({ profiler, onsker: oenskerLive, prosjekter });
    const svar = await kallOpper({
      system: `${BASIS_PROMPT}\n\n${kontekst}`,
      meldinger,
      maxTokens: 1400
    });
    res.json({ ok: true, svar: svar.tekst, modell: svar.modell });
  } catch (err) {
    aiFeilSvar(res, err);
  }
});

app.post("/api/ai/match", aiRateLimit, async (req, res) => {
  try {
    const kontekst = lagKontekst({ profiler, onsker: oenskerLive, prosjekter });
    const svar = await kallOpper({
      system: [
        BASIS_PROMPT,
        "",
        "Oppgave: Analyser dataene og foreslå nøyaktig 3 konkrete bytter: både direktebytter (A tilbyr det B ønsker og omvendt) og bytteringer (A->B->C->A). Hold hver begrunnelse under 40 ord.",
        "Svar med KUN gyldig JSON (ingen tekst rundt):",
        '{"forslag":[{"type":"direktebytte eller ringbytte","tittel":"kort tittel","parter":["navn (fag, sted)"],"begrunnelse":"hvorfor dette klaffer, med verdianslag fra dataene","nesteSteg":"konkret handling, f.eks. Lag byttebevis eller se profil"}]}',
        "Bruk kun navn som finnes i konteksten. Balanse verdiene grovt og nevn skjevhet hvis den er stor. Regulerte fag kun med registrert virksomhet.",
        "VIKTIGST TIL SLUTT: Svaret skal være REN JSON uten markdown eller forklaringstekst. Start med { og avslutt med }.",
        "",
        kontekst
      ].join("\n"),
      meldinger: [{ role: "user", content: "Finn de beste bytteforslagene i dataene nå." }],
      maxTokens: 2400
    });
    let parsed;
    try {
      parsed = hentJsonFraTekst(svar.tekst);
    } catch (parseFeil) {
      if (parseFeil.status) throw parseFeil;
      const svar2 = await kallOpper({
        system: [BASIS_PROMPT, "", "FORRIGE SVAR VAR UGYLDIG JSON. Svar NÅ kun med ren gyldig JSON uten markdown eller forklaringstekst, maks 3 forslag med korte begrunnelser (under 40 ord). Start med { og avslutt med }.", "", kontekst].join("\n"),
        meldinger: [{ role: "user", content: "Finn de beste bytteforslagene i dataene nå." }],
        maxTokens: 2800
      });
      parsed = hentJsonFraTekst(svar2.tekst);
    }
    const forslag = Array.isArray(parsed.forslag) ? parsed.forslag.slice(0, 3) : [];
    if (forslag.length === 0) throw Object.assign(new Error("AI fant ingen forslag denne gangen. Prøv igjen."), { status: 502 });
    res.json({ ok: true, forslag, modell: svar.modell, merknad: "AI-forslag basert på demo-data. Sjekk profilene selv før dere avtaler." });
  } catch (err) {
    aiFeilSvar(res, err);
  }
});

app.post("/api/ai/formuler", aiRateLimit, async (req, res) => {
  try {
    const tekst = String(req.body?.tekst || "").slice(0, 800).trim();
    const fag = String(req.body?.fag || "Annet fag").slice(0, 60);
    const onskerFag = String(req.body?.onskerFag || "Annet fag").slice(0, 60);
    if (tekst.length < 10) {
      return res.status(400).json({ ok: false, feil: "Skriv noen ord om ønsket først (minst 10 tegn), så hjelper AI-en til." });
    }
    const svar = await kallOpper({
      system: [
        "Du hjelper en bruker å formulere et tydelig ønske på Byttverket (norsk tjenestebytte uten lønn).",
        "Svar med KUN gyldig JSON: " + '{"tittel":"klar overskrift maks 90 tegn","beskrivelse":"2-4 setninger: hva som skal gjøres, hvor, og hva brukeren tilbyr i bytte","verdiForslag":12345}',
        "verdiForslag er et forsiktig omtrentlig markedsanslag i hele kroner for det ønskede arbeidet (0 hvis umulig å anslå). Bruk norsk bokmål med æøå. Ikke lov noe ulovlig; regulerte fag kun registrert virksomhet."
      ].join("\n"),
      meldinger: [{ role: "user", content: `Mitt fag: ${fag}. Jeg ønsker: ${onskerFag}. Mitt utkast: ${tekst}` }],
      maxTokens: 1200
    });
    const parsed = hentJsonFraTekst(svar.tekst);
    res.json({
      ok: true,
      tittel: String(parsed.tittel || "").slice(0, 120),
      beskrivelse: String(parsed.beskrivelse || "").slice(0, 800),
      verdiForslag: Number.isFinite(Number(parsed.verdiForslag)) ? Math.round(Number(parsed.verdiForslag)) : 0,
      modell: svar.modell,
      merknad: "AI-utkast — rediger fritt før publisering."
    });
  } catch (err) {
    aiFeilSvar(res, err);
  }
});

app.post("/api/ai/prosjektplan", aiRateLimit, async (req, res) => {
  try {
    const prosjektId = String(req.body?.prosjektId || "");
    const prosjekt = prosjekter.find((p) => p.id === prosjektId);
    if (!prosjekt) return res.status(404).json({ ok: false, feil: "Fant ikke prosjektet." });
    const teamTekst = prosjekt.team
      .map((t) => {
        const p = profiler.find((x) => x.id === t.profilId);
        return `- ${p ? `${p.navn} (${p.fag})` : t.profilId}: ${t.rolle}`;
      })
      .join("\n");
    const svar = await kallOpper({
      system: [
        BASIS_PROMPT,
        "",
        "Oppgave: Lag en praktisk prosjektplan for prosjektet under. Svar med KUN gyldig JSON:",
        '{"oversikt":"2-3 setninger om prosjektet og teamets verdi","faser":[{"tittel":"...","innhold":"hva som gjøres og hvem"},{"tittel":"...","innhold":"..."}],"sjekkliste":["kontrollsjekk før start, inkl. evt. soeknadsplikt og regulerte fag","..."],"nesteSteg":["første konkrete handling","..."]}',
        "Husk: avklar søknadsplikt med kommunen, byggherreansvar/SHA, og at elektrisk/rør kun tas av registrert virksomhet. Ikke garanter godkjenning fra myndigheter."
      ].join("\n"),
      meldinger: [
        {
          role: "user",
          content: `Prosjekt: ${prosjekt.tittel} (${prosjekt.sted}, status: ${prosjekt.status}, total bytteverdi ca. ${prosjekt.totalVerdiKr} kr)\nBeskrivelse: ${prosjekt.beskrivelse}\nTeam:\n${teamTekst}\nÅpne roller: ${prosjekt.apneRoller.join(", ") || "ingen"}\nKjente faser: ${prosjekt.faser.join(" -> ")}`
        }
      ],
      maxTokens: 1700
    });
    const parsed = hentJsonFraTekst(svar.tekst);
    res.json({
      ok: true,
      plan: {
        oversikt: String(parsed.oversikt || "").slice(0, 800),
        faser: Array.isArray(parsed.faser) ? parsed.faser.slice(0, 6).map((f) => ({ tittel: String(f.tittel || "").slice(0, 120), innhold: String(f.innhold || "").slice(0, 500) })) : [],
        sjekkliste: Array.isArray(parsed.sjekkliste) ? parsed.sjekkliste.slice(0, 8).map((s) => String(s).slice(0, 400)) : [],
        nesteSteg: Array.isArray(parsed.nesteSteg) ? parsed.nesteSteg.slice(0, 5).map((s) => String(s).slice(0, 300)) : []
      },
      modell: svar.modell,
      merknad: "AI-plan som arbeidsutkast — bekreft søknadsplikt og fagkrav med kommune/fagfolk før start."
    });
  } catch (err) {
    aiFeilSvar(res, err);
  }
});

app.use((req, res) => {
  res.status(404).json({ ok: false, feil: "Ukjent sti. Se GET / for endepunkter." });
});

app.listen(PORT, () => {
  console.log(`Byttverket API lytter paa port ${PORT} (startet ${startedAt})`);
});
