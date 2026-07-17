"use client";

import {
  useRef, useEffect, Suspense, useMemo, useState, useCallback,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// ── Shaders ──────────────────────────────────────────────────────────────────

const VERT = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */`
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uAlpha;
  uniform float uSpread;
  uniform float uYMin;
  uniform float uYMax;
  uniform float uXMin;
  uniform float uXMax;
  uniform vec3 uColor;

  varying vec2 vUv;

  void main() {
    // Soft regional mask
    float ym = smoothstep(uYMin, uYMin + 0.07, vUv.y) *
               smoothstep(uYMax, uYMax - 0.07, vUv.y);
    float xm = smoothstep(uXMin, uXMin + 0.05, vUv.x) *
               smoothstep(uXMax, uXMax - 0.05, vUv.x);
    float mask = ym * xm;
    if (mask < 0.005) discard;

    // Chromatic aberration — grows with spread
    float ab = 0.0015 + uSpread * 0.0045;
    float rL = dot(texture2D(uTexture, vUv + vec2(ab,  0.0)).rgb, vec3(0.30, 0.59, 0.11));
    float gL = dot(texture2D(uTexture, vUv).rgb,                   vec3(0.30, 0.59, 0.11));
    float bL = dot(texture2D(uTexture, vUv - vec2(ab,  0.0)).rgb, vec3(0.30, 0.59, 0.11));
    if (gL < 0.06) discard;

    // Scanlines
    float scan = sin(vUv.y * 190.0 - uTime * 1.4) * 0.04 + 0.96;

    // Animated scan beam (brighter when spread)
    float beamPos = mod(uTime * 0.45, 1.0);
    float beam = exp(-pow((vUv.y - beamPos) * 16.0, 2.0)) * 0.25 * uSpread;

    // Edge glow from aberration
    float edge = abs(rL - bL) * 7.0;

    // Holographic colour
    vec3 col  = uColor * gL * scan;
    col      += vec3(rL * 0.5, gL * 0.9, bL * 1.2) * 0.18;
    col      += edge * vec3(0.0, 1.0, 0.88) * 0.55;
    col      += beam * uColor * 1.4;

    // Subtle flicker
    float flicker = sin(uTime * 13.1) * 0.012 + 0.988;

    gl_FragColor = vec4(col, mask * uAlpha * flicker);
  }
`;

// ── Layer definitions (anatomical regions) ───────────────────────────────────
// [xMin, xMax, yMin, yMax, zSpread, baseAlpha, r,g,b]
const LAYERS = [
  { id:"outer",  x0:0.00, x1:1.00, y0:0.00, y1:1.00, zS:-2.0, ba:0.18, c:[0.00,0.55,0.50] },
  { id:"pelvis", x0:0.10, x1:0.90, y0:0.55, y1:1.00, zS:-1.3, ba:0.80, c:[0.00,0.75,0.65] },
  { id:"ribsB",  x0:0.00, x1:1.00, y0:0.08, y1:0.64, zS:-0.6, ba:0.65, c:[0.00,0.82,0.75] },
  { id:"spine",  x0:0.34, x1:0.66, y0:0.00, y1:0.90, zS: 0.0, ba:1.00, c:[0.30,1.00,0.92] },
  { id:"ribsF",  x0:0.06, x1:0.94, y0:0.06, y1:0.60, zS: 0.6, ba:0.70, c:[0.00,0.88,0.80] },
  { id:"shldr",  x0:0.00, x1:1.00, y0:0.00, y1:0.40, zS: 1.2, ba:0.58, c:[0.10,0.72,0.88] },
] as const;

// ── Single holographic layer ──────────────────────────────────────────────────
interface LayerProps {
  texture: THREE.Texture;
  layer: typeof LAYERS[number];
  spreadRef: React.MutableRefObject<number>;
}

function HoloLayer({ texture, layer, spreadRef }: LayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const mat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uTexture: { value: texture },
      uTime:    { value: 0 },
      uAlpha:   { value: layer.ba },
      uSpread:  { value: 0 },
      uYMin:    { value: layer.y0 },
      uYMax:    { value: layer.y1 },
      uXMin:    { value: layer.x0 },
      uXMax:    { value: layer.x1 },
      uColor:   { value: new THREE.Color(...(layer.c as [number,number,number])) },
    },
    transparent: true,
    depthWrite:  false,
    side:        THREE.DoubleSide,
    blending:    THREE.AdditiveBlending,
  }), [texture, layer]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const sp = spreadRef.current;

    // Lerp Z to spread position
    meshRef.current.position.z +=
      (layer.zS * sp - meshRef.current.position.z) * 0.055;

    // Update uniforms
    mat.uniforms.uTime.value   = state.clock.elapsedTime;
    mat.uniforms.uSpread.value += (sp - mat.uniforms.uSpread.value) * 0.1;

    // Non-spine layers fade in as spread increases
    const targetAlpha = layer.ba *
      (layer.id === "spine" ? 1.0 : 0.15 + sp * 0.85);
    mat.uniforms.uAlpha.value +=
      (targetAlpha - mat.uniforms.uAlpha.value) * 0.08;
  });

  return (
    <mesh ref={meshRef} material={mat}>
      {/* 2.25 × 3.0 = 3:4 aspect ratio, matching the X-ray portrait */}
      <planeGeometry args={[2.25, 3.0]} />
    </mesh>
  );
}

// ── Three.js scene ────────────────────────────────────────────────────────────
interface SceneProps {
  spreadRef: React.MutableRefObject<number>;
  rotRef:    React.MutableRefObject<{ x: number; y: number }>;
}

function Scene({ spreadRef, rotRef }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const autoY    = useRef(0);

  const texture = useTexture("/xray-spine.png");
  useEffect(() => { texture.colorSpace = THREE.SRGBColorSpace; }, [texture]);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    // Slow auto-rotate Y
    autoY.current += delta * 0.18;

    const targetY = rotRef.current.y + autoY.current;
    const targetX = rotRef.current.x;
    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.07;
    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.07;
  });

  return (
    <>
      <ambientLight intensity={0.05} />
      <group ref={groupRef}>
        {LAYERS.map((layer) => (
          <HoloLayer key={layer.id} texture={texture} layer={layer}
            spreadRef={spreadRef} />
        ))}
      </group>
    </>
  );
}

// ── Public component ──────────────────────────────────────────────────────────
export default function XrayIllustration() {
  const spreadRef = useRef(0);
  const rotRef    = useRef({ x: 0, y: 0 });

  const dragRef    = useRef({ active: false, lastX: 0, lastY: 0 });
  const velRef     = useRef({ x: 0, y: 0 });
  const inertiaId  = useRef<number | null>(null);
  const [isDragging,     setIsDragging]     = useState(false);
  const [hasInteracted,  setHasInteracted]  = useState(false);
  const [spreadPct,      setSpreadPct]      = useState(0);

  // ── Scroll → spread ──────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      const heroH = document.getElementById("home")?.offsetHeight ?? window.innerHeight;
      const pct   = Math.min(1, window.scrollY / (heroH * 0.75));
      spreadRef.current = pct;
      setSpreadPct(pct); // for hint visibility only
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Inertia ───────────────────────────────────────────────────────────────
  const stopInertia = () => {
    if (inertiaId.current) { cancelAnimationFrame(inertiaId.current); inertiaId.current = null; }
  };

  const runInertia = useCallback(() => {
    velRef.current.x *= 0.91;
    velRef.current.y *= 0.91;
    rotRef.current.y += velRef.current.x * 0.013;
    rotRef.current.x  = Math.max(-0.45,
      Math.min(0.45, rotRef.current.x + velRef.current.y * 0.009));
    if (Math.abs(velRef.current.x) > 0.05 || Math.abs(velRef.current.y) > 0.05)
      inertiaId.current = requestAnimationFrame(runInertia);
  }, []);

  useEffect(() => () => stopInertia(), []);

  // ── Pointer drag ─────────────────────────────────────────────────────────
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    stopInertia();
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    velRef.current  = { x: 0, y: 0 };
    setIsDragging(true);
    setHasInteracted(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    velRef.current = { x: dx, y: dy };
    rotRef.current.y += dx * 0.011;
    rotRef.current.x  = Math.max(-0.45,
      Math.min(0.45, rotRef.current.x + dy * 0.008));
  }, []);

  const onPointerUp = useCallback(() => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    inertiaId.current = requestAnimationFrame(runInertia);
  }, [runInertia]);

  return (
    <div
      className="relative w-full h-full"
      aria-label="Interactive holographic X-ray — drag to rotate, scroll to disassemble layers"
    >
      {/* Dark film backdrop */}
      <div
        className="absolute inset-0 rounded-3xl overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, #051014 0%, #020709 70%, #010405 100%)",
        }}
        aria-hidden="true"
      />

      {/* Outer ambient ring glow */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          boxShadow: "inset 0 0 60px rgba(42,107,107,0.12), inset 0 0 120px rgba(0,200,180,0.04)",
        }}
        aria-hidden="true"
      />

      {/* Canvas */}
      <div
        className="absolute inset-0 rounded-3xl overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        <Canvas
          camera={{ position: [0, 0, 4], fov: 44 }}
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <Scene spreadRef={spreadRef} rotRef={rotRef} />
          </Suspense>
        </Canvas>
      </div>

      {/* ── Film corner markers ────────────────────────────────────────────── */}
      {(["tl","tr","bl","br"] as const).map((corner) => (
        <div
          key={corner}
          className={`absolute pointer-events-none w-5 h-5
            ${corner[0] === "t" ? "top-3" : "bottom-3"}
            ${corner[1] === "l" ? "left-3" : "right-3"}`}
          style={{
            borderColor: "rgba(42,107,107,0.35)",
            borderStyle: "solid",
            borderWidth:
              corner === "tl" ? "1px 0 0 1px" :
              corner === "tr" ? "1px 1px 0 0" :
              corner === "bl" ? "0 0 1px 1px" : "0 1px 1px 0",
          }}
          aria-hidden="true"
        />
      ))}

      {/* Top film label */}
      <div
        className="absolute top-3 left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-[7px] font-mono tracking-[0.22em] uppercase text-[#2A6B6B]/40">
          AP · SPINAL SURVEY · COF
        </span>
      </div>

      {/* L / R markers */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 text-[10px] font-mono font-bold text-[#3D9090]/50 pointer-events-none select-none" aria-hidden="true">L</div>
      <div className="absolute top-1/2 right-4 -translate-y-1/2 text-[10px] font-mono font-bold text-[#3D9090]/50 pointer-events-none select-none" aria-hidden="true">R</div>

      {/* Bottom status strip */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 pointer-events-none"
        aria-hidden="true"
      >
        {/* Spread indicator */}
        <div className="flex items-center gap-1.5">
          <span className="text-[7px] font-mono uppercase tracking-widest text-[#2A6B6B]/40">
            LAYERS
          </span>
          <div className="w-16 h-px bg-[#2A6B6B]/20 relative">
            <div
              className="absolute top-0 left-0 h-full bg-[#2A6B6B]/60 transition-all duration-200"
              style={{ width: `${spreadPct * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Interaction hint — shown until first drag */}
      {!hasInteracted && (
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full pointer-events-none z-10"
          style={{
            background: "rgba(5,10,14,0.75)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(42,107,107,0.25)",
          }}
          aria-hidden="true"
        >
          {/* drag arrows icon */}
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <path d="M1 6h16M1 6l3.5-3M1 6l3.5 3M17 6l-3.5-3M17 6l-3.5 3"
              stroke="#2A6B6B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-[11px] font-medium text-white/60 tracking-wide">
            Drag to rotate · Scroll to explore
          </span>
          {/* scroll mouse icon */}
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
            <rect x="0.75" y="0.75" width="8.5" height="14.5" rx="4.25"
              stroke="#2A6B6B" strokeWidth="1.3" opacity="0.6"/>
            <circle cx="5" cy="5" r="1.5" fill="#2A6B6B" opacity="0.7">
              <animate attributeName="cy" values="4;8;4" dur="1.6s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.7;0.15;0.7" dur="1.6s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
      )}

      {/* Bottom ambient glow */}
      <div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 pointer-events-none blur-2xl"
        style={{ background: "rgba(42,107,107,0.2)" }}
        aria-hidden="true"
      />
    </div>
  );
}
