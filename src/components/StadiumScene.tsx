"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A sport-agnostic night stadium: a tiered bowl of ~25k twinkling seat lights,
 * a floodlit American football field (yard lines, hashes, end zones, goal posts) and four light towers with soft beams.
 * The camera drifts slowly, answers the pointer and lifts away as you scroll.
 */
export default function StadiumScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL — the CSS backdrop behind the canvas carries the hero
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.innerWidth < 768;
    let width = mount.clientWidth;
    let height = mount.clientHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.opacity = "0";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1f2023, 0.0042);

    const camera = new THREE.PerspectiveCamera(isSmall ? 52 : 36, width / height, 0.1, 1200);

    const glowTex = makeGlowTexture();
    const disposables: { dispose: () => void }[] = [glowTex];

    // ── Seats ──────────────────────────────────────────────
    const pos: number[] = [];
    const scale: number[] = [];
    const phase: number[] = [];
    const tint: number[] = [];
    const tiers = 44;
    for (let t = 0; t < tiers; t++) {
      const upper = t >= 24;
      const a = 66 + t * 1.6 + (upper ? 6 : 0);
      const b = 46 + t * 1.6 + (upper ? 6 : 0);
      const y = 1.5 + t * 0.95 + (upper ? 5 : 0);
      const circ = 2 * Math.PI * Math.sqrt((a * a + b * b) / 2);
      const count = Math.floor(circ / 0.8);
      for (let i = 0; i < count; i++) {
        const th = (i / count) * Math.PI * 2;
        if (((th / (Math.PI * 2)) * 28) % 1 < 0.05) continue; // aisles
        pos.push(Math.cos(th) * a + (Math.random() - 0.5) * 0.3, y + (Math.random() - 0.5) * 0.25, Math.sin(th) * b + (Math.random() - 0.5) * 0.3);
        scale.push(0.45 + Math.random() * 0.9);
        phase.push(Math.random() * Math.PI * 2);
        tint.push(Math.random() < 0.05 ? 1 : 0);
      }
    }
    const seatGeo = new THREE.BufferGeometry();
    seatGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    seatGeo.setAttribute("aScale", new THREE.Float32BufferAttribute(scale, 1));
    seatGeo.setAttribute("aPhase", new THREE.Float32BufferAttribute(phase, 1));
    seatGeo.setAttribute("aTint", new THREE.Float32BufferAttribute(tint, 1));
    const seatMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uSize: { value: isSmall ? 260 : 300 },
        uColor: { value: new THREE.Color("#e9edf2") },
        uMetal: { value: new THREE.Color("#d9cfb8") },
      },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uPixelRatio; uniform float uSize;
        attribute float aScale; attribute float aPhase; attribute float aTint;
        varying float vAlpha; varying float vTint;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float tw = 0.5 + 0.5 * sin(uTime * 1.4 + aPhase);
          float flash = smoothstep(0.992, 1.0, sin(uTime * 0.6 + aPhase * 17.0));
          vAlpha = (0.35 + 0.55 * tw) * aScale + flash * 1.6;
          vTint = aTint;
          gl_PointSize = uSize * aScale * uPixelRatio * (1.0 + flash * 2.0) / -mv.z;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform vec3 uMetal;
        varying float vAlpha; varying float vTint;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(mix(uColor, uMetal, vTint), a * vAlpha);
        }`,
    });
    scene.add(new THREE.Points(seatGeo, seatMat));
    disposables.push(seatGeo, seatMat);

    // ── Pitch ──────────────────────────────────────────────
    const pitchGeo = new THREE.PlaneGeometry(112, 76);
    const pitchMat = new THREE.MeshBasicMaterial({ color: 0x27282c });
    const pitch = new THREE.Mesh(pitchGeo, pitchMat);
    pitch.rotation.x = -Math.PI / 2;
    scene.add(pitch);
    disposables.push(pitchGeo, pitchMat);

    // 10-yard mowing stripes between the goal lines, lit from above
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0x303136, transparent: true, opacity: 0.7 });
    const stripeGeo = new THREE.PlaneGeometry(8, FIELD.width);
    for (let i = -2; i <= 2; i++) {
      const s = new THREE.Mesh(stripeGeo, stripeMat);
      s.rotation.x = -Math.PI / 2;
      s.position.set(i * 16, 0.02, 0);
      scene.add(s);
    }
    disposables.push(stripeGeo, stripeMat);

    // end zones, shaded a touch brighter so they read at a glance
    const ezMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.06, depthWrite: false });
    const ezGeo = new THREE.PlaneGeometry(FIELD.endZone, FIELD.width);
    for (const side of [-1, 1]) {
      const ez = new THREE.Mesh(ezGeo, ezMat);
      ez.rotation.x = -Math.PI / 2;
      ez.position.set(side * (FIELD.length / 2 - FIELD.endZone / 2), 0.03, 0);
      scene.add(ez);
    }
    disposables.push(ezGeo, ezMat);

    const posts = new THREE.BufferGeometry().setFromPoints(goalPosts());
    const postMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    scene.add(new THREE.LineSegments(posts, postMat));
    disposables.push(posts, postMat);

    const lines = markings();
    const lineGeo = new THREE.BufferGeometry().setFromPoints(lines);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32 });
    const lineSeg = new THREE.LineSegments(lineGeo, lineMat);
    lineSeg.position.y = 0.05;
    scene.add(lineSeg);
    disposables.push(lineGeo, lineMat);

    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(170, 130),
      new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.1;
    scene.add(pool);
    disposables.push(pool.geometry, pool.material as THREE.Material);

    // ── Light towers ───────────────────────────────────────
    const beamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uOpacity: { value: 0.05 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uOpacity; varying vec2 vUv; void main(){ float a = pow(vUv.y, 1.6) * uOpacity; gl_FragColor = vec4(vec3(1.0), a); }`,
    });
    disposables.push(beamMat);
    const towerLineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 });
    disposables.push(towerLineMat);

    const glowSprites: THREE.Sprite[] = [];
    const towers = [
      [-104, 78, -76],
      [104, 78, -76],
      [-104, 78, 76],
      [104, 78, 76],
    ] as const;
    const target = new THREE.Vector3(0, 0, 0);
    for (const [x, y, z] of towers) {
      const top = new THREE.Vector3(x, y, z);

      const mast = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 0, z), top]);
      scene.add(new THREE.Line(mast, towerLineMat));
      disposables.push(mast);

      const spriteMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.copy(top);
      sprite.scale.setScalar(46);
      scene.add(sprite);
      glowSprites.push(sprite);
      disposables.push(spriteMat);

      // lamp bank
      const lampGeo = new THREE.BufferGeometry();
      const lamp: number[] = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) lamp.push(x + (c - 2.5) * 1.6 * Math.sign(z), y + r * 1.6, z);
      lampGeo.setAttribute("position", new THREE.Float32BufferAttribute(lamp, 3));
      const lampMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, transparent: true, opacity: 0.95, map: glowTex, depthWrite: false, blending: THREE.AdditiveBlending });
      scene.add(new THREE.Points(lampGeo, lampMat));
      disposables.push(lampGeo, lampMat);

      // beam cone, apex at the lamp, opening onto the pitch
      const dir = new THREE.Vector3().subVectors(top, target);
      const len = dir.length();
      const coneGeo = new THREE.ConeGeometry(34, len, 40, 1, true);
      const cone = new THREE.Mesh(coneGeo, beamMat);
      cone.position.copy(target).addScaledVector(dir, 0.5);
      cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      scene.add(cone);
      disposables.push(coneGeo);
    }

    // ── Haze motes ─────────────────────────────────────────
    const motePos: number[] = [];
    for (let i = 0; i < 500; i++) motePos.push((Math.random() - 0.5) * 200, 10 + Math.random() * 70, (Math.random() - 0.5) * 140);
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.Float32BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteGeo, moteMat);

    // ── Camera rig ─────────────────────────────────────────
    const rig = { radius: isSmall ? 330 : 300, height: 150, lift: 0, swayAmp: 0.32 };
    const restRadius = isSmall ? 270 : 225;
    const restHeight = isSmall ? 120 : 92;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const ctx = gsap.context(() => {
      gsap.to(renderer.domElement, { opacity: 1, duration: 2, ease: "power2.out" });
      if (reduce) {
        rig.radius = restRadius;
        rig.height = restHeight;
      } else {
        gsap.to(rig, { radius: restRadius, height: restHeight, duration: 4, ease: "expo.out" });
        ScrollTrigger.create({
          trigger: mount,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            rig.lift = self.progress;
          },
        });
      }
    });

    // ── Loop ───────────────────────────────────────────────
    const timer = new THREE.Timer();
    let visible = true;
    let raf = 0;

    const render = () => {
      timer.update();
      const t = timer.getElapsed();
      seatMat.uniforms.uTime.value = t;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const sway = reduce ? 0 : Math.sin(t * 0.06) * rig.swayAmp;
      const theta = sway + pointer.x * 0.12;
      const r = rig.radius - rig.lift * 40;
      camera.position.set(Math.sin(theta) * r, rig.height + rig.lift * 60 - pointer.y * 6, Math.cos(theta) * r);
      // aim above the pitch so the bowl settles into the base of the hero
      camera.lookAt(0, 6 - rig.lift * 10, -10);

      motes.rotation.y = t * 0.01;
      glowSprites.forEach((s, i) => s.scale.setScalar(44 + Math.sin(t * 0.8 + i) * 2));

      renderer.render(scene, camera);
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (visible && !document.hidden) render();
    };
    if (reduce) render();
    else loop();

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 });
    io.observe(mount);

    const ro = new ResizeObserver(() => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      // Lens shift: on wide screens slide the stadium toward the right so it clears the headline.
      // A negative x offset moves the rendered image right without changing the camera angle.
      // A positive y offset lifts the image up the same way.
      // Phones crop in tight, so the pitch is what reads as "stadium" — light it up there.
      const phone = width < 768;
      pitchMat.color.setHex(phone ? 0x333539 : 0x27282c);
      stripeMat.color.setHex(phone ? 0x45474d : 0x303136);
      stripeMat.opacity = phone ? 0.95 : 0.7;
      lineMat.opacity = phone ? 0.7 : 0.32;
      (pool.material as THREE.MeshBasicMaterial).opacity = phone ? 0.75 : 0.4;

      if (width >= 768) camera.setViewOffset(width, height, -width * 0.16, height * 0.09, width, height);
      else {
        // Phones: zoom in (a smaller sub-window), push the bowl right so it runs off-screen,
        // and lift it into the upper half so it sits above the headline instead of behind it.
        const z = 1.9;
        const w = width / z;
        const h = height / z;
        const cx = width / 2 - width * 0.34;
        const cy = height / 2 + height * 0.12;
        camera.setViewOffset(width, height, cx - w / 2, cy - h / 2, w, h);
      }
      camera.updateProjectionMatrix();
      if (reduce) render();
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      ctx.revert();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden />;
}

function makeGlowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.18, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.5, "rgba(255,255,255,0.08)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * American football field, 1 unit = 1.25 yd: 120 × 53⅓ yd → 96 × 42.7.
 * Sidelines + end lines, goal lines, a line every 5 yards, yard ticks along both
 * sidelines and both hash rows, and try-line marks at the 2.
 */
const FIELD ={ length: 96, width: 42.7, endZone: 8 };
function markings() {
  const { length: L, width: W, endZone: EZ } = FIELD;
  const YD = 0.8; // units per yard
  const v = (x: number, z: number) => new THREE.Vector3(x, 0, z);
  const seg: THREE.Vector3[] = [];
  const line = (x0: number, z0: number, x1: number, z1: number) => seg.push(v(x0, z0), v(x1, z1));

  // boundary
  line(-L / 2, -W / 2, L / 2, -W / 2);
  line(-L / 2, W / 2, L / 2, W / 2);
  line(-L / 2, -W / 2, -L / 2, W / 2);
  line(L / 2, -W / 2, L / 2, W / 2);

  const goal = L / 2 - EZ; // 40
  // goal lines + every 5 yards between them
  for (let yd = 0; yd <= 100; yd += 5) {
    const x = -goal + yd * YD;
    line(x, -W / 2, x, W / 2);
  }
  // yard ticks: along the sidelines and at the hash rows (NFL hashes ≈ 6.2 yd apart)
  const hash = 3.1 * YD;
  for (let yd = 1; yd < 100; yd++) {
    if (yd % 5 === 0) continue;
    const x = -goal + yd * YD;
    line(x, -W / 2, x, -W / 2 + 0.6);
    line(x, W / 2 - 0.6, x, W / 2);
    line(x, -hash - 0.4, x, -hash + 0.4);
    line(x, hash - 0.4, x, hash + 0.4);
  }
  // try marks on the 2
  line(-goal + 2 * YD, -0.4, -goal + 2 * YD, 0.4);
  line(goal - 2 * YD, -0.4, goal - 2 * YD, 0.4);
  return seg;
}

/** Goal posts at the back of each end zone: post, crossbar, two uprights. */
function goalPosts() {
  const { length: L } = FIELD;
  const seg: THREE.Vector3[] = [];
  const p = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  for (const x of [-L / 2, L / 2]) {
    seg.push(p(x, 0, 0), p(x, 2.6, 0)); // post
    seg.push(p(x, 2.6, -2.5), p(x, 2.6, 2.5)); // crossbar (18'6" wide)
    seg.push(p(x, 2.6, -2.5), p(x, 9, -2.5)); // uprights
    seg.push(p(x, 2.6, 2.5), p(x, 9, 2.5));
  }
  return seg;
}
