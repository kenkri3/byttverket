// Generert fra backend/data.js (demo-seed). Backend er kilden i produksjon;
// frontenden bruker dette som fallback naar API-et ikke svarer.
import type { Profil, Onske, Prosjekt, Kategori } from "./types";

export const SEED_PROFILER: Profil[] = [
  {
    "id": "ole-snekker",
    "navn": "Ole Bergstrøm",
    "fag": "Snekker",
    "tittel": "Byggmester / snekker",
    "sted": "Tønsberg",
    "fylke": "Vestfold",
    "tilbyr": [
      "Terrasse og levegger",
      "Vindu og dører",
      "Tak i tre"
    ],
    "onsker": [
      "Elektriker",
      "Rørlegger"
    ],
    "verdiTilbyrKr": 45000,
    "verdiOnskerKr": 40000,
    "orgNr": "912 384 556",
    "verifisert": true,
    "regulert": false,
    "rating": 4.9,
    "anmeldelser": 23,
    "bilde": "snekker.jpg",
    "om": "Snekker med 18 års erfaring. Bygger terrasser, levegger og små tilbygg i Vestfold. Vil gjerne bytte arbeid mot el- og rørfag til egen hytte.",
    "tilgjengelighet": "Åpen for bytte i høst"
  },
  {
    "id": "ida-elektriker",
    "navn": "Ida Solheim",
    "fag": "Elektriker",
    "tittel": "Elektriker (registrert virksomhet)",
    "sted": "Sandefjord",
    "fylke": "Vestfold",
    "tilbyr": [
      "Tavle og sikringsskap",
      "Lysanlegg",
      "Elbil-lader"
    ],
    "onsker": [
      "Snekker",
      "Maler"
    ],
    "verdiTilbyrKr": 38000,
    "verdiOnskerKr": 35000,
    "orgNr": "918 204 773",
    "verifisert": true,
    "regulert": true,
    "rating": 5,
    "anmeldelser": 17,
    "bilde": "elektriker.jpg",
    "om": "Elektriker i registrert virksomhet. Gjør tavleoppgraderinger, belysning og lader hjemme. Bytter gjerne mot snekkerarbeid på garasje og maling av stue.",
    "tilgjengelighet": "Tar bytteoppdrag hverdager"
  },
  {
    "id": "lars-rorlegger",
    "navn": "Lars Pettersen",
    "fag": "Rørlegger",
    "tittel": "Rørlegger (registrert virksomhet)",
    "sted": "Larvik",
    "fylke": "Vestfold",
    "tilbyr": [
      "Badrenovering",
      "Varmtvannsbereder",
      "Vann og avløp"
    ],
    "onsker": [
      "Murer",
      "Flislegger"
    ],
    "verdiTilbyrKr": 62000,
    "verdiOnskerKr": 55000,
    "orgNr": "921 660 118",
    "verifisert": true,
    "regulert": true,
    "rating": 4.8,
    "anmeldelser": 31,
    "bilde": "rorlegger.jpg",
    "om": "Rørlegger som spesialiserer seg på bad. Bytter mot murer- og flisarbeid i eget badprosjekt.",
    "tilgjengelighet": "Booking 2-3 uker frem"
  },
  {
    "id": "marie-arkitekt",
    "navn": "Marie Vik",
    "fag": "Arkitekt",
    "tittel": "Arkitekt MNAL",
    "sted": "Oslo",
    "fylke": "Oslo",
    "tilbyr": [
      "Tilbygg og påbygg",
      "Situasjonsplan og nabovarsel",
      "Interiørkonsept"
    ],
    "onsker": [
      "Snekker",
      "Fotograf"
    ],
    "verdiTilbyrKr": 80000,
    "verdiOnskerKr": 60000,
    "orgNr": "915 772 340",
    "verifisert": true,
    "regulert": false,
    "rating": 4.9,
    "anmeldelser": 12,
    "bilde": "arkitekt.jpg",
    "om": "Arkitekt som tegner tilbygg og hytter, og hjelper med søknadsprosessen mot kommunen. Bytter mot snekkerytelse på hytta og foto til porteføljen.",
    "tilgjengelighet": "Et prosjekt av gangen"
  },
  {
    "id": "jon-maler",
    "navn": "Jon Aas",
    "fag": "Maler",
    "tittel": "Maler og overflatebehandler",
    "sted": "Holmestrand",
    "fylke": "Vestfold",
    "tilbyr": [
      "Innvendig maling",
      "Fasadebehandling",
      "Tapetsering"
    ],
    "onsker": [
      "Snekker",
      "Elektriker"
    ],
    "verdiTilbyrKr": 30000,
    "verdiOnskerKr": 28000,
    "orgNr": null,
    "verifisert": false,
    "regulert": false,
    "rating": 4.7,
    "anmeldelser": 9,
    "bilde": "maler.jpg",
    "om": "Maler som tar hele leiligheter og fasader. Bytter mot snekkerhjelp med lister og dører hjemme.",
    "tilgjengelighet": "Ledig i helgene"
  },
  {
    "id": "kari-interior",
    "navn": "Kari Lund",
    "fag": "Interiørarkitekt",
    "tittel": "Interiørarkitekt",
    "sted": "Drammen",
    "fylke": "Viken",
    "tilbyr": [
      "Farge- og materialplan",
      "Møbleringsforslag",
      "3D-skisser"
    ],
    "onsker": [
      "Snekker",
      "Grafisk designer"
    ],
    "verdiTilbyrKr": 35000,
    "verdiOnskerKr": 32000,
    "orgNr": "933 118 902",
    "verifisert": true,
    "regulert": false,
    "rating": 4.9,
    "anmeldelser": 14,
    "bilde": "interior.jpg",
    "om": "Interiørarkitekt som lager fargeplaner og møbleringsforslag. Bytter mot spesialbygde hyller og logoarbeid.",
    "tilgjengelighet": "Åpen for nye bytter"
  },
  {
    "id": "per-murer",
    "navn": "Per Haugen",
    "fag": "Murer",
    "tittel": "Murer og flislegger",
    "sted": "Horten",
    "fylke": "Vestfold",
    "tilbyr": [
      "Muring og puss",
      "Flislegging",
      "Grunnmur i betong"
    ],
    "onsker": [
      "Rørlegger",
      "Graving og transport"
    ],
    "verdiTilbyrKr": 50000,
    "verdiOnskerKr": 45000,
    "orgNr": "927 445 610",
    "verifisert": true,
    "regulert": false,
    "rating": 4.8,
    "anmeldelser": 19,
    "bilde": "murer.jpg",
    "om": "Murer med egne stillaser og blandermaskin. Bytter mot rørleggerarbeid i nytt bad og graving til garasje.",
    "tilgjengelighet": "Sesongarbeid april-oktober"
  },
  {
    "id": "sara-takstmann",
    "navn": "Sara Nilsen",
    "fag": "Takstmann",
    "tittel": "Takstmann NTF",
    "sted": "Færder",
    "fylke": "Vestfold",
    "tilbyr": [
      "Verditakst bolig",
      "Tilstandsrapport",
      "Skadetakst"
    ],
    "onsker": [
      "Regnskap",
      "Webdesign"
    ],
    "verdiTilbyrKr": 18000,
    "verdiOnskerKr": 15000,
    "orgNr": "940 221 384",
    "verifisert": true,
    "regulert": false,
    "rating": 5,
    "anmeldelser": 26,
    "bilde": "takst.jpg",
    "om": "Takstmann som holder tilstand og verdivurdering for boligkjøp og salg. Bytter mot regnskapsføring og nettside.",
    "tilgjengelighet": "Befaring innen en uke"
  },
  {
    "id": "ali-mekaniker",
    "navn": "Ali Rahman",
    "fag": "Bilmekaniker",
    "tittel": "Bilmekaniker",
    "sted": "Tønsberg",
    "fylke": "Vestfold",
    "tilbyr": [
      "Service og bremser",
      "EU-kontroll-forberedelse",
      "Feilsøking elektronikk"
    ],
    "onsker": [
      "Snekker",
      "Elektriker"
    ],
    "verdiTilbyrKr": 22000,
    "verdiOnskerKr": 20000,
    "orgNr": null,
    "verifisert": false,
    "regulert": false,
    "rating": 4.6,
    "anmeldelser": 11,
    "bilde": "mekaniker.jpg",
    "om": "Bilmekaniker i eget verksted. Bytter mot snekkerarbeid på verkstedsloft og el-arbeid hjemme.",
    "tilgjengelighet": "Etter avtale"
  },
  {
    "id": "emma-fotograf",
    "navn": "Emma Dahl",
    "fag": "Fotograf",
    "tittel": "Fotograf / innholdsprodusent",
    "sted": "Oslo",
    "fylke": "Oslo",
    "tilbyr": [
      "Eiendomsfoto",
      "Bedriftsfoto",
      "Dronefoto"
    ],
    "onsker": [
      "Maler",
      "Webdesign"
    ],
    "verdiTilbyrKr": 16000,
    "verdiOnskerKr": 14000,
    "orgNr": "948 903 257",
    "verifisert": true,
    "regulert": false,
    "rating": 4.9,
    "anmeldelser": 21,
    "bilde": "foto.jpg",
    "om": "Fotograf som gjør eiendoms- og bedriftsfoto med drone. Bytter mot maling av atelier og nettsideoppdatering.",
    "tilgjengelighet": "Helger og kvelder"
  },
  {
    "id": "nina-landskap",
    "navn": "Nina Foss",
    "fag": "Landskapsarkitekt",
    "tittel": "Landskapsarkitekt / anleggsgartner",
    "sted": "Sandefjord",
    "fylke": "Vestfold",
    "tilbyr": [
      "Hageplan",
      "Belegning og stein",
      "Beplantning"
    ],
    "onsker": [
      "Snekker",
      "Murer"
    ],
    "verdiTilbyrKr": 40000,
    "verdiOnskerKr": 38000,
    "orgNr": "936 771 045",
    "verifisert": true,
    "regulert": false,
    "rating": 4.8,
    "anmeldelser": 8,
    "bilde": "hage.jpg",
    "om": "Landskapsarkitekt som tegner og bygger hager. Bytter mot pergola i tre og støtte mur.",
    "tilgjengelighet": "Vår/sommer-sesong"
  },
  {
    "id": "tomas-web",
    "navn": "Tomas Eriksen",
    "fag": "Webutvikler",
    "tittel": "Nettsidebygger / webutvikler",
    "sted": "Hele Norge (remote)",
    "fylke": "Oslo",
    "tilbyr": [
      "Nettsider for bedrifter",
      "Bookingløsninger",
      "SEO-grunnpakke"
    ],
    "onsker": [
      "Snekker",
      "Fotograf"
    ],
    "verdiTilbyrKr": 45000,
    "verdiOnskerKr": 40000,
    "orgNr": "951 334 829",
    "verifisert": true,
    "regulert": false,
    "rating": 5,
    "anmeldelser": 16,
    "bilde": "web.jpg",
    "om": "Bygger nettsider som gir kunder. Bytter mot snekkerhjelp på hytteoppsett og foto til egne prosjekter.",
    "tilgjengelighet": "Remote, fast pris på bytteverdi"
  }
];

export const SEED_ONSKER: Onske[] = [
  {
    "id": "o1",
    "tittel": "Arkitekt ønsker snekker til hytteprosjekt",
    "fag": "Arkitekt",
    "onskerFag": "Snekker",
    "sted": "Rauland, Telemark",
    "verdiKr": 120000,
    "tidsvindu": "Vår 2027",
    "beskrivelse": "Hytte på 85 m² skal bygges etter ferdige tegninger. Bytter arkitekttjenester + prosjektledelse mot snekkertimer i byggefasen.",
    "profilId": "marie-arkitekt",
    "bilde": "arkitekt.jpg"
  },
  {
    "id": "o2",
    "tittel": "Snekker ønsker elektriker og rørlegger til hytte",
    "fag": "Snekker",
    "onskerFag": "Elektriker",
    "sted": "Tønsberg / Vestfold",
    "verdiKr": 45000,
    "tidsvindu": "Høst 2026",
    "beskrivelse": "Legger nytt el-anlegg og vann på hytta. Bytter terrasse, levegger og vindusarbeid tilsvarende verdi.",
    "profilId": "ole-snekker",
    "bilde": "snekker.jpg"
  },
  {
    "id": "o3",
    "tittel": "Hytteeier ønsker komplett badsteam",
    "fag": "Privatperson",
    "onskerFag": "Rørlegger",
    "sted": "Larvik, Vestfold",
    "verdiKr": 90000,
    "tidsvindu": "Januar-mars 2027",
    "beskrivelse": "Bad på 7 m² skal renoveres. Ser etter rørlegger, murer/flislegger og elektriker som kan bytte seg imellom i en ring.",
    "profilId": "lars-rorlegger",
    "bilde": "rorlegger.jpg"
  },
  {
    "id": "o4",
    "tittel": "Elektriker ønsker snekker til garasje",
    "fag": "Elektriker",
    "onskerFag": "Snekker",
    "sted": "Sandefjord, Vestfold",
    "verdiKr": 38000,
    "tidsvindu": "Februar 2027",
    "beskrivelse": "Garasje 6x8m skal reises i bindingsverk. Bytter tavle, lys og elbil-lader i huset.",
    "profilId": "ida-elektriker",
    "bilde": "elektriker.jpg"
  },
  {
    "id": "o5",
    "tittel": "Murer ønsker graving og transport",
    "fag": "Murer",
    "onskerFag": "Graving og transport",
    "sted": "Horten, Vestfold",
    "verdiKr": 25000,
    "tidsvindu": "April 2027",
    "beskrivelse": "Grunnarbeid til garasjetilbygg, ca. 60 m³. Bytter grunnmur og flisarbeid på bad.",
    "profilId": "per-murer",
    "bilde": "murer.jpg"
  },
  {
    "id": "o6",
    "tittel": "Takstmann ønsker nettside og regnskap",
    "fag": "Takstmann",
    "onskerFag": "Webdesign",
    "sted": "Færder, Vestfold",
    "verdiKr": 18000,
    "tidsvindu": "Når som helst",
    "beskrivelse": "Trenger ny nettside med booking og halvårlig regnskap. Bytter verditakst og tilstandsrapporter.",
    "profilId": "sara-takstmann",
    "bilde": "takst.jpg"
  },
  {
    "id": "o7",
    "tittel": "Interiørarkitekt ønsker spesialsnekker",
    "fag": "Interiørarkitekt",
    "onskerFag": "Snekker",
    "sted": "Drammen, Viken",
    "verdiKr": 32000,
    "tidsvindu": "Høst 2026",
    "beskrivelse": "Bibliotekvegg og innbyggede hyller etter tegning. Bytter farge- og møbleringsplan for hele boligen.",
    "profilId": "kari-interior",
    "bilde": "interior.jpg"
  },
  {
    "id": "o8",
    "tittel": "Gartner ønsker pergola og støttemur",
    "fag": "Landskapsarkitekt",
    "onskerFag": "Snekker",
    "sted": "Sandefjord, Vestfold",
    "verdiKr": 38000,
    "tidsvindu": "Sommer 2027",
    "beskrivelse": "Pergola i tre og lav støttemur i hageprosjekt. Bytter hageplan og steinlegging samme sted.",
    "profilId": "nina-landskap",
    "bilde": "hage.jpg"
  }
];

export const SEED_PROSJEKTER: Prosjekt[] = [
  {
    "id": "hytte-rauland",
    "tittel": "Hytte i Rauland — fra tegning til nøkkel",
    "sted": "Rauland, Telemark",
    "bilde": "hytte.jpg",
    "beskrivelse": "Hytte på 85 m² bygges som samarbeidsprosjekt der deltakerne bytter tjenester mot hverandre i en ring. Arkitekt tegner og søker, snekker bygger, elektriker og rørlegger ferdigstiller tekniske fag.",
    "team": [
      {
        "profilId": "marie-arkitekt",
        "rolle": "Arkitekt — tegninger, søknad, nabovarsel"
      },
      {
        "profilId": "ole-snekker",
        "rolle": "Snekker — reisning og tak"
      },
      {
        "profilId": "ida-elektriker",
        "rolle": "Elektriker — anlegg og tavle (registrert virksomhet)"
      },
      {
        "profilId": "lars-rorlegger",
        "rolle": "Rørlegger — vann, avløp og våtrom (registrert virksomhet)"
      }
    ],
    "apneRoller": [
      "Taktekker",
      "Maler (utvendig)"
    ],
    "faser": [
      "Tegninger og søknad til kommune",
      "Grunnarbeid og grunnmur",
      "Reisning og tak",
      "Tekniske fag og overflate"
    ],
    "totalVerdiKr": 1450000,
    "status": "Planlegging"
  },
  {
    "id": "bad-tonberg",
    "tittel": "Badrenovering i Tønsberg",
    "sted": "Tønsberg, Vestfold",
    "bilde": "rorlegger.jpg",
    "beskrivelse": "Komplett bad på 8 m² der fagene bytter seg imellom: rørlegger gjør VVS, murer setter flis, maler tar tak og vegger før flis, elektriker bytter mot maling hjemme. Ringbytte med tre parter.",
    "team": [
      {
        "profilId": "lars-rorlegger",
        "rolle": "Rørlegger — rør, membran, innredning"
      },
      {
        "profilId": "per-murer",
        "rolle": "Murer — flis og våtromsvegger"
      },
      {
        "profilId": "jon-maler",
        "rolle": "Maler — tak og himling"
      }
    ],
    "apneRoller": [
      "Elektriker (spotter og varmekabler, registrert virksomhet)"
    ],
    "faser": [
      "Riving og rør",
      "Membran og flis",
      "Maling og elektromontasje",
      "Montering av innredning"
    ],
    "totalVerdiKr": 320000,
    "status": "Rekrutterer team"
  },
  {
    "id": "terrasse-sandefjord",
    "tittel": "Terrasse, pergola og hage i Sandefjord",
    "sted": "Sandefjord, Vestfold",
    "bilde": "hage.jpg",
    "beskrivelse": "Sammenhengende uteprosjekt: landskapsarkitekt tegner hagen, snekker bygger terrasse og pergola, interiørarkitekt velger farger og møbler, maler behandler treverket.",
    "team": [
      {
        "profilId": "nina-landskap",
        "rolle": "Landskapsarkitekt — hageplan"
      },
      {
        "profilId": "ole-snekker",
        "rolle": "Snekker — terrasse og pergola"
      },
      {
        "profilId": "kari-interior",
        "rolle": "Interiørarkitekt — farger og møblering"
      }
    ],
    "apneRoller": [
      "Maler (oljing av terrasse)"
    ],
    "faser": [
      "Plan og tegning",
      "Terrasse og pergola",
      "Beplantning og belegning",
      "Møblering og oljing"
    ],
    "totalVerdiKr": 210000,
    "status": "Pågår"
  }
];

export const SEED_KATEGORIER: Kategori[] = [
  {
    "slug": "snekker",
    "navn": "Snekker",
    "bilde": "snekker.jpg",
    "tekst": "Terrasse, tilbygg, vinduer og tak"
  },
  {
    "slug": "elektriker",
    "navn": "Elektriker",
    "bilde": "elektriker.jpg",
    "tekst": "Tavle, lys og lader — kun registrert virksomhet",
    "regulert": true
  },
  {
    "slug": "rorlegger",
    "navn": "Rørlegger",
    "bilde": "rorlegger.jpg",
    "tekst": "Bad, vann og varmtvann — kun registrert virksomhet",
    "regulert": true
  },
  {
    "slug": "arkitekt",
    "navn": "Arkitekt",
    "bilde": "arkitekt.jpg",
    "tekst": "Tegninger, søknad og planløsning"
  },
  {
    "slug": "maler",
    "navn": "Maler",
    "bilde": "maler.jpg",
    "tekst": "Innvendig, fasade og tapet"
  },
  {
    "slug": "murer",
    "navn": "Murer og flislegger",
    "bilde": "murer.jpg",
    "tekst": "Mur, flis og grunnmur"
  },
  {
    "slug": "interior",
    "navn": "Interiørarkitekt",
    "bilde": "interior.jpg",
    "tekst": "Farger, materialer og møblering"
  },
  {
    "slug": "hage",
    "navn": "Landskap og hage",
    "bilde": "hage.jpg",
    "tekst": "Hageplan, stein og beplantning"
  },
  {
    "slug": "bil",
    "navn": "Bilmekaniker",
    "bilde": "mekaniker.jpg",
    "tekst": "Service, bremser og feilsøking"
  },
  {
    "slug": "foto-web",
    "navn": "Foto og web",
    "bilde": "foto.jpg",
    "tekst": "Foto, drone og nettsider"
  },
  {
    "slug": "takst",
    "navn": "Takstmann",
    "bilde": "takst.jpg",
    "tekst": "Verdi- og tilstandstakst"
  },
  {
    "slug": "hytte",
    "navn": "Hytte- og tilbygg",
    "bilde": "hytte.jpg",
    "tekst": "Hele prosjekter i team"
  }
];
