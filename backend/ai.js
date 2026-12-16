// Byttverket AI (MVP)
// All AI gaar via backend-proxy til Opper (DeepSeek, OpenAI-kompatibel API):
//   POST https://api.opper.ai/v3/compat/chat/completions  med Bearer-noekkel.
// Noekkelen (OPPER_API_KEY) finnes KUN i Railway-miljoeet - aldri i frontend eller GitHub.
// Modellen styres av OPPER_MODEL (EU-inferens, ingen trening, ingen logging).
// Merk: DeepSeek-modeller bruker reasoning-tokens foer svaret, saa max_tokens maa vaere romslig.

const OPPER_BASE = process.env.OPPER_BASE_URL || "https://api.opper.ai/v3/compat";

// Gamle Opper-ruter som er erstattet av 1214-utgaven av DeepSeek V4.1 Flash.
// Ukjente ID-er sendes videre som før og avvises av Oppers katalog.
const LEGACY_MODELLER = {
  "melious/deepseek-v4.1-flash": "melious/deepseek-v4.1-flash-1214",
  "melious/deepseek-v4.1-flash-1017": "melious/deepseek-v4.1-flash-1214",
  "greenpt/deepseek-v4.1-flash": "greenpt/deepseek-v4.1-flash-1214",
  "greenpt/deepseek-v4.1-flash-1017": "greenpt/deepseek-v4.1-flash-1214",
  "tensorx/deepseek/deepseek-v4.1-flash": "tensorx/deepseek/deepseek-v4.1-flash-1214",
  "tensorx/deepseek/deepseek-v4.1-flash-1017": "tensorx/deepseek/deepseek-v4.1-flash-1214",
  "lyceum/deepseek/deepseek-v4.1-flash": "lyceum/deepseek/deepseek-v4.1-flash-1214",
  "lyceum/deepseek/deepseek-v4.1-flash-1017": "lyceum/deepseek/deepseek-v4.1-flash-1214",
  "munito/deepseek-v4.1-flash-1017": "munito/deepseek-v4.1-flash-1214",
  "sference/deepseek-ai/DeepSeek-V4.1-Flash-1017": "sference/deepseek-ai/DeepSeek-V4.1-Flash-1214",
  "mistral/deepseek-v4-1-flash-1017": "melious/deepseek-v4.1-flash-1214",
  "mistral:eu/deepseek-v4-1-flash-1017": "melious/deepseek-v4.1-flash-1214",
  "inceptron/deepseek-ai/DeepSeek-V4.1-Flash-1017": "melious/deepseek-v4.1-flash-1214"
};

function normaliserModell(modell) {
  const ren = String(modell || "").trim();
  return LEGACY_MODELLER[ren] || ren;
}

const OPPER_MODEL = normaliserModell(
  process.env.OPPER_MODEL || "sference/deepseek-ai/DeepSeek-V4.1-Flash-1214"
);

function aiAktiv() {
  return Boolean(process.env.OPPER_API_KEY);
}

async function kallOpper({ system, meldinger, maxTokens = 1400, timeoutMs = 40000, _forsok = 0 }) {
  if (!aiAktiv()) {
    const feil = new Error("AI er ikke konfigurert i backend ennå (mangler OPPER_API_KEY).");
    feil.status = 503;
    throw feil;
  }
  const kontroller = new AbortController();
  const timer = setTimeout(() => kontroller.abort(), timeoutMs);
  try {
    const res = await fetch(`${OPPER_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPPER_API_KEY}`
      },
      body: JSON.stringify({
        model: OPPER_MODEL,
        messages: [{ role: "system", content: system }, ...meldinger],
        max_tokens: maxTokens,
        temperature: 0.4
      }),
      signal: kontroller.signal
    });
    if (!res.ok) {
      const tekst = await res.text().catch(() => "");
      console.error(`Opper svarte ${res.status}:`, tekst.slice(0, 400));
      const feil = new Error("AI-tjenesten svarte ikke som forventet. Prøv igjen om et øyeblikk.");
      feil.status = 502;
      throw feil;
    }
    const json = await res.json();
    const innhold = json?.choices?.[0]?.message?.content || "";
    if (!innhold.trim()) {
      // DeepSeek bruker reasoning-tokens foer svaret; ved tomt svar (finish=length), proev en gang til med dobbelt budsjett.
      if (_forsok < 1) {
        return kallOpper({ system, meldinger, maxTokens: Math.min(4500, maxTokens * 2), timeoutMs, _forsok: _forsok + 1 });
      }
      const feil = new Error("AI svarte tomt denne gangen. Prøv igjen.");
      feil.status = 502;
      throw feil;
    }
    return {
      tekst: innhold.trim(),
      modell: json.model || OPPER_MODEL,
      bruk: json.usage || null
    };
  } catch (err) {
    if (err.name === "AbortError") {
      const feil = new Error("AI tok for lang tid. Prøv igjen om et øyeblikk.");
      feil.status = 504;
      throw feil;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/** Bygger faktisk kontekst fra serverdata (aldri stol paa klient-leverte profiler/priser). */
function lagKontekst({ profiler, onsker, prosjekter }) {
  const pLinjer = profiler
    .map(
      (p) =>
        `- ${p.navn} (${p.fag}${p.regulert ? ", registrert/regulert fag" : ""}) i ${p.sted}: tilbyr ${p.tilbyr.join(
          ", "
        )} (ca. ${p.verdiTilbyrKr.toLocaleString("nb-NO")} kr); ønsker ${p.onsker.join(", ")} (ca. ${p.verdiOnskerKr.toLocaleString(
          "nb-NO"
        )} kr)`
    )
    .join("\n");
  const oLinjer = onsker
    .map((o) => `- [Ønske] ${o.tittel} (${o.sted}, ca. ${Number(o.verdiKr || 0).toLocaleString("nb-NO")} kr, ${o.tidsvindu})`)
    .join("\n");
  const prLinjer = prosjekter
    .map(
      (pr) =>
        `- [Prosjekt] ${pr.tittel} (${pr.sted}, ${pr.status}, verdt ca. ${pr.totalVerdiKr.toLocaleString("nb-NO")} kr, team: ${pr.team
          .map((t) => t.rolle.split("—")[0].trim())
          .join(", ")}; åpne roller: ${pr.apneRoller.join(", ") || "ingen"})`
    )
    .join("\n");
  return [
    "FAKTISK DATA FRA BYTTVERKET (eneste kilde du kan sitere navn/priser fra):",
    "Profiler:",
    pLinjer,
    "",
    "Åpne ønsker:",
    oLinjer,
    "",
    "Samarbeidsprosjekter:",
    prLinjer
  ].join("\n");
}

const BASIS_PROMPT = [
  "Du er Aina, AI-assistenten på Byttverket — en norsk markedsplass der fagfolk bytter tjenester uten lønn (snekker bytter med elektriker, arkitekt bytter med rørlegger) eller samarbeider i prosjekter.",
  "Svar på norsk bokmål med riktig æøå. Vær kort, konkret og vennlig — maks ca. 180 ord med mindre brukeren ber om mer.",
  "Du gir ikke juridisk eller regnskapsmessig rådgivning. Ved skatt/jus: forklar kort hovedregelen (bytte er skattepliktig til markedsverdi) og vis til siden «Regler og skatt» og Skatteetaten.no.",
  "Regulerte fag (elektrisk og rør) krever registrert virksomhet — understrek det når det er relevant. Tiltak med søknadsplikt må avklares med kommunen før start.",
  "Bruk KUN navn, priser og fakta fra konteksten under. Finn aldri på profiler, org.nr. eller løfter. Sier dataene ingenting om spørsmålet, si det ærlig og foreslå neste steg på siden: Utforsk, Ønsketavla, Prosjekter eller «Legg inn ønske».",
  "Skriv ren tekst uten markdown-stjerner eller #-overskrifter i chatten."
].join("\n");

function hentJsonFraTekst(tekst) {
  const renset = String(tekst).replace(/```(?:json)?/gi, "").trim();
  try {
    return JSON.parse(renset);
  } catch {
    const start = renset.indexOf("{");
    const slutt = renset.lastIndexOf("}");
    if (start >= 0 && slutt > start) {
      return JSON.parse(renset.slice(start, slutt + 1));
    }
    throw new Error("Kunne ikke tolke AI-svaret som JSON.");
  }
}

module.exports = { OPPER_MODEL, normaliserModell, aiAktiv, kallOpper, lagKontekst, BASIS_PROMPT, hentJsonFraTekst };
