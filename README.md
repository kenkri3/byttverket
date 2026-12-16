# Byttverket

**Bytt tjenester med håndverkere — uten lønn.** Snekker bytter med elektriker, arkitekt bytter med
rørlegger, eller hele fagetefamet samarbeider om ett prosjekt. Fiverr-modellen, men med bytte i stedet
for bare penger: direktebytte, **bytteringer** (A→B→C→A) og teamprosjekter, alltid med dokumentert
bytteverdi etter norske regler.

## Se den live

- **Nettside (GitHub Pages):** https://kenkri3.github.io/byttverket/
- **Backend-API (Railway, åpen uten innlogging):** https://byttverket-api-production.up.railway.app/
- Backend-status rett i frontenden: `/backend/`-siden viser helsestatus og alle endepunkter.

## Arkitektur

| Del | Hvor | Teknologi |
| --- | --- | --- |
| Frontend | GitHub Pages (statisk eksport) | Next.js 15 + Tailwind CSS 4, 11 ruter / 27 statiske sider |
| Backend | Railway (`byttverket-api`) | Express, offentlig les-API uten innlogging |

- Frontend henter levende data fra backend (`/api/profiler`, `/api/onsker`, `/api/prosjekter`) og faller
  tilbake på demo-data i `src/lib/seed.ts` hvis API-et ikke svarer.
- Backend lagrer ønsker i minnet (demo-POST uten innlogging, med validering og rate-limit).
  Ved redeploy nullstilles demo-innsendte ønsker.
- Alle profiler, organisasjonsnumre og anmeldelser er **fiktive demodata**.

## Sider

`/` forside med søk og kategorier · `/utforsk/` filtrebart fagregister · `/profil/[id]` med tilbyr/ønsker ·
`/onsketavla/` åpne ønsker · `/prosjekter/` + `/prosjekt/[id]` teamprosjekter · `/lag-onske/` skriv til backend ·
`/slik-fungerer-det/` · `/regler/` (skatt, MVA, regulerte fag, søknadsplikt) · `/byttebevis/` generator ·
`/backend/` live-status

## Norske regler — innebygd

- Byttehandel er **skattepliktig til markedsverdi**. Plattformen markedsfører aldri «skattefritt».
- Hvert bytte kan dokumenteres med **byttebevis** (parter, arbeid, verdi) — næringsdrivende utsteder faktura med motregning.
- **Regulerte fag** (elektrisk, rør) merkes og krever registrert virksomhet. Tiltak med søknadsplikt får sjekkliste.
- Ingen betalingsformidling i MVP-en (ingen kontanter i plattformen), ingen fødselsnummer i demoen.
- Se [CREDITS.md](CREDITS.md) for bildelisenser (ekte foto: Unsplash License / CC).

## Kjør lokalt

```bash
# Frontend (port 3000)
npm install --include=dev   # --include=dev trengs der NODE_ENV=production/omit=dev er satt
npm run dev

# Backend (port 8080 som standard, eller $PORT)
npm install --prefix backend
npm start --prefix backend
```

Bygg til GitHub Pages (krever base-path):

```bash
NEXT_PUBLIC_BASE_PATH=/byttverket \
NEXT_PUBLIC_API_URL=https://byttverket-api-production.up.railway.app \
npm run build   # -> out/
```

## AI (Opper DeepSeek) og 3D

- **Aina, AI-assistenten** (chat-widget på alle sider): svarer på norsk, grunnet i ekte backend-data
  (profiler, ønsker, prosjekter). Drevet av DeepSeek V4.1 Flash 1214 (`sference/deepseek-ai/DeepSeek-V4.1-Flash-1214`)
  via Opper (EU-inferens, ingen trening/logging).
  API-nøkkelen ligger **kun** i Railway-miljøet (`OPPER_API_KEY`, $5/mnd-tak) — aldri i frontenden eller GitHub.
- **AI-match på `/utforsk/`:** foreslår direktebytter og bytteringer med begrunnelse og verdianslag.
- **Formuleringshjelp i `/lag-onske/`:** grovt utkast -> ferdig overskrift, beskrivelse og verdianslag.
- **Prosjektplan på prosjektsidene:** faser, sjekkliste (søknadsplikt/HMS/fagkrav) og neste steg genereres fra teamdata.
- **3D på forsiden:** interaktiv rå arkitekturmodell (Three.js, lazy-loaded) med trinnknapper
  Fundament -> Reisverk -> Takstoler -> Ferdig hytte og fagmerker. Dra for å rotere.
  Nettlesere uten WebGL får automatisk et bilde i stedet.

## Fase 2 (planlagt)

Ekte innlogging (Firebase Auth), persistent database, org.nr.-oppslag mot Enhetsregisteret,
meldinger, byttepoeng/timebank, bedriftsabonnement via Stripe og eget domene.
