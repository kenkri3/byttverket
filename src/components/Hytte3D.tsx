"use client";

import { useEffect, useRef, useState } from "react";
import { imgSrc } from "@/lib/api";
import type * as ThreeTypes from "three";

/**
 * Interaktiv 3D-arkitekturmodell av ei hytte i rå utførelse (Three.js, prosedyregenerert).
 * Trinn: 1 Fundament -> 2 Reisverk -> 3 Takstoler -> 4 Ferdig hytte.
 * Three lastes dynamisk (lazy chunk) kun når komponenten vises, så forsiden ellers holder seg lett.
 * Ingen eksterne modelfiler: alt bygges av primitiver - lisenssikkert og raskt på GitHub Pages.
 */

const TRINN = [
  { nr: 1, label: "Fundament", tekst: "Fundament og grunnmuren er på plass — rørlegger (vann/avløp) og elektriker (jord og føringsveier) har gjort sitt under gulvet." },
  { nr: 2, label: "Reisverk", tekst: "Snekkeren har reist stolper, bjelker og veggstender. Arkitektens tegning begynner å vise seg i rommet." },
  { nr: 3, label: "Takstoler", tekst: "Takstolene er montert. Takformen står — nå mangler bare tekking, vinduer og dører." },
  { nr: 4, label: "Ferdig hytte", tekst: "Ferdig hytte: tak, vinduer og dør på plass, elektrikeren har koblet strømmen og pipa er murt ferdig. Fire fag, ett team, ett bytte." }
];

interface Visning {
  theta: number;
  phi: number;
  radius: number;
  auto: boolean;
  drar: boolean;
  sisteRoring: number;
}

function lagEtikett(THREE: typeof import("three"), tekst: string, farge: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 128);
  const r = 34;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") ctx.roundRect(6, 14, 500, 100, r);
  else ctx.rect(6, 14, 500, 100);
  ctx.fillStyle = farge;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(56, 64, 17, 0, Math.PI * 2);
  ctx.fillStyle = "#f59e0b";
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 52px Arial, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(tekst, 92, 66);
  const tekstur = new THREE.CanvasTexture(c);
  tekstur.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tekstur, transparent: true, depthTest: false })
  );
  sprite.scale.set(2.1, 0.525, 1);
  sprite.renderOrder = 10;
  return sprite;
}

function lagBlueprint(THREE: typeof import("three")) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 700;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#eef4f8";
  ctx.fillRect(0, 0, 1024, 700);
  ctx.strokeStyle = "#33586b";
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, 952, 628);
  ctx.strokeStyle = "#5b84a0";
  ctx.lineWidth = 4;
  // planløsning
  ctx.strokeRect(180, 190, 640, 400);
  ctx.beginPath();
  ctx.moveTo(500, 190); ctx.lineTo(500, 590);
  ctx.moveTo(180, 390); ctx.lineTo(500, 390);
  ctx.moveTo(180, 300); ctx.lineTo(390, 300);
  ctx.stroke();
  // taklinjer
  ctx.beginPath();
  ctx.moveTo(150, 160); ctx.lineTo(500, 60); ctx.lineTo(850, 160);
  ctx.stroke();
  // rutenett-kryss
  ctx.strokeStyle = "#9db8c9";
  ctx.lineWidth = 2;
  for (let x = 96; x < 980; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, 640); ctx.stroke();
  }
  ctx.fillStyle = "#223f52";
  ctx.font = "700 44px Arial, sans-serif";
  ctx.fillText("HYTTE · A-101", 180, 120);
  ctx.font = "400 32px Arial, sans-serif";
  ctx.fillText("1 : 50", 760, 120);
  const tekstur = new THREE.CanvasTexture(c);
  tekstur.colorSpace = THREE.SRGBColorSpace;
  const matte = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 1.7),
    new THREE.MeshStandardMaterial({ map: tekstur, roughness: 0.9 })
  );
  matte.rotation.x = -Math.PI / 2;
  matte.rotation.z = 0.35;
  matte.receiveShadow = true;
  return matte;
}

export default function Hytte3D() {
  const beholderRef = useRef<HTMLDivElement>(null);
  const [trinn, setTrinn] = useState(4);
  const [webglFeil, setWebglFeil] = useState(false);
  const visningRef = useRef<Visning>({ theta: 0.75, phi: 1.08, radius: 10.5, auto: true, drar: false, sisteRoring: 0 });
  const grupperRef = useRef<{ reisverk?: unknown; takstoler?: unknown; ferdig?: unknown } | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const threeRef = useRef<any>(null);

  // Synk trinn -> synlighet i scenen
  useEffect(() => {
    const g = grupperRef.current;
    const THREE = threeRef.current;
    if (!g || !THREE) return;
    const sett = (obj: unknown, synlig: boolean) => {
      if (obj && typeof obj === "object" && "visible" in obj) (obj as { visible: boolean }).visible = synlig;
    };
    sett(g.reisverk, trinn >= 2);
    sett(g.takstoler, trinn >= 3);
    sett(g.ferdig, trinn >= 4);
  }, [trinn]);

  useEffect(() => {
    let avbrutt = false;
    let raf = 0;
    let rengjorer: (() => void) | undefined;
    const beholder = beholderRef.current;
    if (!beholder) return;

    (async () => {
      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        if (!avbrutt) setWebglFeil(true);
        return;
      }
      if (avbrutt) return;
      threeRef.current = THREE;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        if (!avbrutt) setWebglFeil(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.setAttribute("aria-label", "Interaktiv 3D-modell av ei hytte i rå arkitektur. Dra for å rotere.");
      beholder.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const kamera = new THREE.PerspectiveCamera(42, 1.6, 0.1, 100);

      scene.add(new THREE.HemisphereLight(0xdfeeff, 0x8a7a5f, 1.15));
      const sol = new THREE.DirectionalLight(0xffffff, 2.4);
      sol.position.set(6, 10, 4);
      sol.castShadow = true;
      sol.shadow.mapSize.set(2048, 2048);
      sol.shadow.camera.left = -7;
      sol.shadow.camera.right = 7;
      sol.shadow.camera.top = 7;
      sol.shadow.camera.bottom = -7;
      sol.shadow.camera.far = 30;
      sol.shadow.bias = -0.0004;
      scene.add(sol);

      const mat = (farge: number, ru = 0.85) =>
        new THREE.MeshStandardMaterial({ color: farge, roughness: ru });
      const boks = (gx: number, gy: number, gz: number, materiale: ThreeTypes.Material) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(gx, gy, gz), materiale);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      };

      // ---- Arkitektens modellplate (hvit) med rutenett ----
      const plate = boks(11, 0.35, 8.5, mat(0xf3efe6, 0.95));
      plate.position.y = -0.175;
      plate.castShadow = false;
      scene.add(plate);

      const linjePunkter: number[] = [];
      for (let x = -5.25; x <= 5.26; x += 0.525) linjePunkter.push(x, 0.012, -4.05, x, 0.012, 4.05);
      for (let z = -4.05; z <= 4.06; z += 0.525) linjePunkter.push(-5.25, 0.012, z, 5.25, 0.012, z);
      const linjeGeo = new THREE.BufferGeometry();
      linjeGeo.setAttribute("position", new THREE.Float32BufferAttribute(linjePunkter, 3));
      scene.add(new THREE.LineSegments(linjeGeo, new THREE.LineBasicMaterial({ color: 0xd9d0ba, transparent: true, opacity: 0.9 })));

      // ---- Trinn 1: Fundament ----
      const fundament = new THREE.Group();
      const slab = boks(4.4, 0.35, 3.4, mat(0xbdbab3, 0.95));
      slab.position.y = 0.175;
      fundament.add(slab);
      const sokkel = boks(3.9, 0.22, 2.9, mat(0xa9a69f, 0.95));
      sokkel.position.y = 0.42;
      fundament.add(sokkel);
      // dekkeplanker
      for (let i = 0; i < 9; i++) {
        const planke = boks(4.2, 0.06, 0.32, mat(0xc79a63, 0.9));
        planke.position.set(0, 0.56, -1.28 + i * 0.32);
        fundament.add(planke);
      }
      // rørstubb (rørlegger) og kabelrør (elektriker)
      const pipeMat = mat(0x8d9299, 0.5);
      const avlop = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 12), pipeMat);
      avlop.position.set(-1.7, 0.7, -1.2);
      avlop.castShadow = true;
      fundament.add(avlop);
      const vann = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 10), mat(0x4f7fa8, 0.5));
      vann.position.set(-1.42, 0.62, -1.2);
      vann.castShadow = true;
      fundament.add(vann);
      const elektroRor = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.1, 10), mat(0xd97b2f, 0.6));
      elektroRor.rotation.z = Math.PI / 2;
      elektroRor.position.set(1.9, 0.3, 1.45);
      elektroRor.castShadow = true;
      fundament.add(elektroRor);
      scene.add(fundament);

      // ---- Trinn 2: Reisverk (synlig treverk) ----
      const reisverk = new THREE.Group();
      const tre = mat(0xbe8a52, 0.8);
      const treLys = mat(0xcfa06b, 0.8);
      const stolpeX = [-1.75, -0.88, 0, 0.88, 1.75];
      const stolpeZ = [-1.35, 1.35];
      for (const z of stolpeZ) {
        for (const x of stolpeX) {
          const s = boks(0.14, 1.9, 0.14, tre);
          s.position.set(x, 1.54, z);
          reisverk.add(s);
        }
        const under = boks(3.7, 0.14, 0.16, tre);
        under.position.set(0, 0.66, z);
        reisverk.add(under);
        const over = boks(3.7, 0.14, 0.16, tre);
        over.position.set(0, 2.42, z);
        reisverk.add(over);
      }
      for (const x of [-1.75, 1.75]) {
        const s = boks(0.14, 1.9, 0.14, tre);
        s.position.set(x, 1.54, 0);
        reisverk.add(s);
        const midt = boks(0.14, 1.9, 0.12, treLys);
        midt.position.set(x, 1.54, -0.45);
        reisverk.add(midt);
        const midt2 = boks(0.14, 1.9, 0.12, treLys);
        midt2.position.set(x, 1.54, 0.45);
        reisverk.add(midt2);
      }
      // stige + sagbenk ved siden av modellen
      const stige = new THREE.Group();
      for (const side of [-0.22, 0.22]) {
        const skinne = boks(0.07, 2.6, 0.05, treLys);
        skinne.position.set(side, 1.3, 0);
        stige.add(skinne);
      }
      for (let i = 0; i < 6; i++) {
        const trinnB = boks(0.5, 0.05, 0.06, treLys);
        trinnB.position.set(0, 0.35 + i * 0.42, 0);
        stige.add(trinnB);
      }
      stige.position.set(2.65, 0, 1.65);
      stige.rotation.z = -0.28;
      stige.rotation.y = -0.5;
      reisverk.add(stige);
      scene.add(reisverk);

      // ---- Trinn 3: Takstoler ----
      const takstoler = new THREE.Group();
      const sperreMat = mat(0xa87c48, 0.85);
      const vinkel = Math.PI / 4;
      for (const x of [-1.5, -0.5, 0.5, 1.5]) {
        for (const fortegn of [1, -1]) {
          const sperre = boks(0.12, 0.2, 2.05, sperreMat);
          sperre.position.set(x, 3.0, fortegn * 0.7);
          sperre.rotation.x = fortegn * vinkel;
          takstoler.add(sperre);
        }
        const hanebjelke = boks(0.1, 0.14, 1.7, sperreMat);
        hanebjelke.position.set(x, 2.95, 0);
        takstoler.add(hanebjelke);
        const kne = boks(0.1, 1.15, 0.12, sperreMat);
        kne.position.set(x, 3.05, 0);
        takstoler.add(kne);
        const bunn = boks(0.12, 0.16, 2.9, sperreMat);
        bunn.position.set(x, 2.48, 0);
        takstoler.add(bunn);
      }
      const møne = boks(3.8, 0.16, 0.14, sperreMat);
      møne.position.set(0, 3.68, 0);
      takstoler.add(møne);
      scene.add(takstoler);

      // ---- Trinn 4: Ferdig hytte ----
      const ferdig = new THREE.Group();
      const veggMat = mat(0xf6f2e8, 0.9);
      const bakk = mat(0xead9bd, 0.9);
      for (const z of [1.36, -1.36]) {
        const v = boks(3.64, 1.9, 0.09, veggMat);
        v.position.set(0, 1.54, z);
        ferdig.add(v);
      }
      for (const x of [1.76, -1.76]) {
        const v = boks(0.09, 1.9, 2.64, veggMat);
        v.position.set(x, 1.54, 0);
        ferdig.add(v);
      }
      // gavler (triangel)
      const gavlForm = new THREE.Shape();
      gavlForm.moveTo(-1.36, 0);
      gavlForm.lineTo(1.36, 0);
      gavlForm.lineTo(0, 1.22);
      gavlForm.closePath();
      for (const x of [1.72, -1.8]) {
        const geo = new THREE.ExtrudeGeometry(gavlForm, { depth: 0.09, bevelEnabled: false });
        geo.rotateY(Math.PI / 2);
        const gavl = new THREE.Mesh(geo, veggMat);
        gavl.position.set(x, 2.49, 0);
        gavl.castShadow = true;
        gavl.receiveShadow = true;
        ferdig.add(gavl);
      }
      // vinduer og dør
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x2e4a57, roughness: 0.25, metalness: 0.35 });
      const vindu = (x: number, y: number, z: number, bredde: number, rotY = 0) => {
        const g = new THREE.Group();
        const ramme = boks(bredde + 0.12, 0.92, 0.07, mat(0x5d4630, 0.8));
        const glass = boks(bredde, 0.8, 0.09, glassMat);
        glass.castShadow = false;
        g.add(ramme, glass);
        g.position.set(x, y, z);
        g.rotation.y = rotY;
        ferdig.add(g);
      };
      vindu(0.45, 1.65, 1.42, 0.95);
      vindu(1.42, 1.65, 1.42, 0.62);
      vindu(1.83, 1.65, 0, 0.8, Math.PI / 2);
      vindu(-0.9, 1.65, -1.42, 1.1);
      const dor = boks(0.82, 1.78, 0.08, mat(0x7a4a2b, 0.8));
      dor.position.set(-1.15, 1.45, 1.42);
      ferdig.add(dor);
      // vinduskarmer - lys tre under vinduene for kontrast
      const terskel = boks(1.1, 0.09, 0.14, bakk);
      terskel.position.set(0.45, 1.16, 1.44);
      ferdig.add(terskel);
      // takplater
      const takMat = mat(0x8f8a82, 0.65);
      for (const fortegn of [1, -1]) {
        const tak = boks(4.15, 0.09, 2.5, takMat);
        tak.position.set(0, 3.06, fortegn * 0.88);
        tak.rotation.x = fortegn * 0.79;
        ferdig.add(tak);
      }
      const mønekappa = boks(4.2, 0.1, 0.22, mat(0x77726a, 0.6));
      mønekappa.position.set(0, 3.78, 0);
      ferdig.add(mønekappa);
      // pipe
      const pipe = boks(0.42, 1.0, 0.42, mat(0xa89f94, 0.9));
      pipe.position.set(1.15, 3.75, -0.55);
      pipe.rotation.x = 0.1;
      ferdig.add(pipe);
      const pipeTopp = boks(0.54, 0.12, 0.54, mat(0x6f6a62, 0.85));
      pipeTopp.position.set(1.15, 4.28, -0.6);
      ferdig.add(pipeTopp);
      // veranda
      const veranda = boks(2.4, 0.14, 1.1, mat(0xc79a63, 0.9));
      veranda.position.set(-0.9, 0.55, 2.05);
      ferdig.add(veranda);
      scene.add(ferdig);

      // røyk fra pipa (vises kun i trinn 4)
      const rykkCanvas = document.createElement("canvas");
      rykkCanvas.width = 128;
      rykkCanvas.height = 128;
      const rctx = rykkCanvas.getContext("2d")!;
      const grad = rctx.createRadialGradient(64, 64, 6, 64, 64, 60);
      grad.addColorStop(0, "rgba(255,255,255,0.85)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      rctx.fillStyle = grad;
      rctx.fillRect(0, 0, 128, 128);
      const rykkTekstur = new THREE.CanvasTexture(rykkCanvas);
      const rykk = Array.from({ length: 7 }, (_, i) => {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: rykkTekstur, transparent: true, opacity: 0, depthWrite: false }));
        s.userData.fase = i / 7;
        s.position.set(1.15, 4.5, -0.6);
        scene.add(s);
        return s;
      });

      // ---- Modell-trær (hvite arkitektmodeller i grønn-grått) ----
      const treStamme = mat(0x8a7a63, 0.9);
      const treKrone = mat(0x93a88d, 0.95);
      const lagTre = (x: number, z: number, storrelse: number) => {
        const g = new THREE.Group();
        const stamme = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.55, 8), treStamme);
        stamme.position.y = 0.27;
        stamme.castShadow = true;
        g.add(stamme);
        const krone1 = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.15, 10), treKrone);
        krone1.position.y = 1.0;
        krone1.castShadow = true;
        g.add(krone1);
        const krone2 = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.85, 10), treKrone);
        krone2.position.y = 1.62;
        krone2.castShadow = true;
        g.add(krone2);
        g.position.set(x, 0, z);
        g.scale.setScalar(storrelse);
        scene.add(g);
      };
      lagTre(-4.3, -2.9, 1.15);
      lagTre(-3.5, 3.0, 0.9);
      lagTre(4.4, 2.7, 1.05);
      lagTre(4.7, -2.3, 0.85);
      lagTre(3.1, -3.4, 1.0);

      // blueprint på platen
      const blueprint = lagBlueprint(THREE);
      blueprint.position.set(-3.4, 0.02, 1.9);
      scene.add(blueprint);

      // ---- Fagmerker (sprites) ----
      const veter = [
        { tekst: "Arkitekt", farge: "#123528", pos: new THREE.Vector3(-3.5, 1.15, 2.3) },
        { tekst: "Snekker", farge: "#7a4a2b", pos: new THREE.Vector3(2.75, 2.9, 1.9) },
        { tekst: "Elektriker", farge: "#8a5a12", pos: new THREE.Vector3(3.55, 1.15, -1.7) },
        { tekst: "Rørlegger", farge: "#33586b", pos: new THREE.Vector3(-3.3, 1.0, -2.5) }
      ];
      const etiketter = veter.map((v, i) => {
        const s = lagEtikett(THREE, v.tekst, v.farge);
        s.position.copy(v.pos);
        s.userData.baseY = v.pos.y;
        s.userData.fase = i * 1.7;
        scene.add(s);
        return s;
      });

      grupperRef.current = { reisverk, takstoler, ferdig };
      // starttrinn (4) er allerede default-synlig; sync når React-trinn endres senere
      reisverk.visible = true;
      takstoler.visible = true;
      ferdig.visible = true;

      // ---- Kamera + egen styring (dra roterer, hjul zoomer, auto-snurr når ledig) ----
      const v = visningRef.current;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.auto = false;
      const oppdaterKamera = () => {
        const sinPhi = Math.sin(v.phi);
        kamera.position.set(
          v.radius * sinPhi * Math.sin(v.theta),
          v.radius * Math.cos(v.phi) + 0.8,
          v.radius * sinPhi * Math.cos(v.theta)
        );
        kamera.lookAt(0, 1.15, 0);
      };
      oppdaterKamera();

      let sisteX = 0;
      let sisteY = 0;
      const el = renderer.domElement;
      const pekNed = (e: PointerEvent) => {
        v.drar = true;
        sisteX = e.clientX;
        sisteY = e.clientY;
        v.sisteRoring = performance.now();
        el.setPointerCapture(e.pointerId);
      };
      const pekFlytt = (e: PointerEvent) => {
        if (!v.drar) return;
        v.theta -= (e.clientX - sisteX) * 0.008;
        v.phi = Math.min(1.42, Math.max(0.55, v.phi - (e.clientY - sisteY) * 0.006));
        sisteX = e.clientX;
        sisteY = e.clientY;
        v.sisteRoring = performance.now();
        oppdaterKamera();
      };
      const pekOpp = () => {
        v.drar = false;
        v.sisteRoring = performance.now();
      };
      const hjul = (e: WheelEvent) => {
        e.preventDefault();
        v.radius = Math.min(16, Math.max(6, v.radius + e.deltaY * 0.01));
        v.sisteRoring = performance.now();
        oppdaterKamera();
      };
      el.addEventListener("pointerdown", pekNed);
      el.addEventListener("pointermove", pekFlytt);
      el.addEventListener("pointerup", pekOpp);
      el.addEventListener("wheel", hjul, { passive: false });

      const storrelse = () => {
        const bredde = beholder.clientWidth || 800;
        const hoyde = beholder.clientHeight || 420;
        renderer.setSize(bredde, hoyde, false);
        kamera.aspect = bredde / hoyde;
        kamera.updateProjectionMatrix();
      };
      storrelse();
      const ro = new ResizeObserver(storrelse);
      ro.observe(beholder);

      let synlig = true;
      const synObs = new IntersectionObserver((inn) => {
        synlig = inn[0]?.isIntersecting ?? true;
      });
      synObs.observe(beholder);

      const klokke = new THREE.Clock();
      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!synlig || avbrutt) return;
        const dt = Math.min(klokke.getDelta(), 0.05);
        const tid = klokke.elapsedTime;
        if (v.auto && !v.drar && performance.now() - v.sisteRoring > 2500) {
          v.theta += dt * 0.22;
          oppdaterKamera();
        }
        for (const s of etiketter) {
          s.position.y = (s.userData.baseY as number) + Math.sin(tid * 1.3 + (s.userData.fase as number)) * 0.07;
        }
        const rykkSynlig = ferdig.visible;
        for (const s of rykk) {
          s.visible = rykkSynlig;
          if (!rykkSynlig) continue;
          s.userData.fase = ((s.userData.fase as number) + dt * 0.22) % 1;
          const f = s.userData.fase as number;
          s.position.set(1.15 + f * 0.5, 4.45 + f * 1.7, -0.6 - f * 0.25);
          const sk = 0.35 + f * 1.1;
          s.scale.set(sk, sk, 1);
          (s.material as ThreeTypes.SpriteMaterial).opacity = (1 - f) * 0.5;
        }
        renderer.render(scene, kamera);
      };
      animate();

      rengjorer = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        synObs.disconnect();
        el.removeEventListener("pointerdown", pekNed);
        el.removeEventListener("pointermove", pekFlytt);
        el.removeEventListener("pointerup", pekOpp);
        el.removeEventListener("wheel", hjul);
        scene.traverse((obj) => {
          const mesh = obj as ThreeTypes.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          const m = (mesh as ThreeTypes.Mesh).material as ThreeTypes.Material | ThreeTypes.Material[] | undefined;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else if (m) m.dispose();
        });
        renderer.dispose();
        if (el.parentElement === beholder) beholder.removeChild(el);
        grupperRef.current = null;
        threeRef.current = null;
      };
    })();

    return () => {
      avbrutt = true;
      if (raf) cancelAnimationFrame(raf);
      rengjorer?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function nullstillVisning() {
    visningRef.current.theta = 0.75;
    visningRef.current.phi = 1.08;
    visningRef.current.radius = 10.5;
  }

  const aktivTekst = TRINN.find((t) => t.nr === trinn)?.tekst || "";

  return (
    <div>
      <div
        ref={beholderRef}
        role="img"
        aria-label="Interaktiv 3D-modell: hytte i rå arkitektur med fundament, reisverk og takstoler. Dra for å rotere, bruk knappene under for byggetrinn."
        className="relative h-80 w-full touch-none overflow-hidden rounded-3xl border border-stone-300 bg-gradient-to-b from-sky-100 via-[#eef3f6] to-[#e7ddc8] shadow-inner sm:h-[440px]"
      >
        {webglFeil && (
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc("hytte.jpg")} alt="Rød hytte i fjellet" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/85 via-pine-950/20 to-transparent" aria-hidden />
            <p className="absolute bottom-14 left-4 right-4 text-sm font-medium leading-snug text-white">
              Her vises et bilde av hytta fordi denne nettleseren ikke gir 3D-tilgang (WebGL). Åpne i en nettleser med GPU-støtte for den interaktive modellen.
            </p>
          </div>
        )}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-pine-900 shadow-sm backdrop-blur">
          🧱 Rå arkitekturmodell{webglFeil ? " · bildevisning" : " · dra for å rotere"}
        </span>
        <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-pine-900/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          {webglFeil ? "Bildevisning" : `Trinn ${trinn} av 4 · ${TRINN[trinn - 1]?.label}`}
        </span>
      </div>

      {!webglFeil && (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Byggetrinn for 3D-modellen">
            {TRINN.map((t) => (
              <button
                key={t.nr}
                type="button"
                onClick={() => setTrinn(t.nr)}
                aria-pressed={trinn === t.nr}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold transition ${
                  trinn === t.nr
                    ? "bg-pine-900 text-white shadow"
                    : "border border-stone-300 bg-white text-pine-950 hover:border-pine-700"
                }`}
              >
                {t.nr}. {t.label}
              </button>
            ))}
            <span className="mx-1 hidden h-6 w-px bg-stone-300 sm:block" aria-hidden />
            <button
              type="button"
              onClick={() => nullstillVisning()}
              className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-4 text-sm font-semibold text-pine-950 hover:border-pine-700"
            >
              ↺ Nullstill vinkel
            </button>
          </div>
          <p className="mt-3 min-h-12 text-sm leading-relaxed text-stone-600" aria-live="polite">
            {aktivTekst}
          </p>
        </>
      )}
    </div>
  );
}
