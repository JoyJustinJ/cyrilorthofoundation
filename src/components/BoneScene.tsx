"use client";

import { useRef, useEffect, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

/* ─── Procedural bone geometry (stylized, not gory) ─── */

function VertebralDisc({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.28, 0.28, 0.06, 16]} />
      <meshStandardMaterial color="#C4A96A" roughness={0.7} metalness={0.1} />
    </mesh>
  );
}

function Vertebra({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.18, 0.35]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.6} metalness={0.05} />
      </mesh>
      {/* spinous process */}
      <mesh position={[0, 0, -0.25]} castShadow>
        <boxGeometry args={[0.08, 0.12, 0.18]} />
        <meshStandardMaterial color="#E8E0D5" roughness={0.7} metalness={0.05} />
      </mesh>
      {/* transverse processes */}
      <mesh position={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.08]} />
        <meshStandardMaterial color="#E8E0D5" roughness={0.7} />
      </mesh>
      <mesh position={[-0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.08]} />
        <meshStandardMaterial color="#E8E0D5" roughness={0.7} />
      </mesh>
    </group>
  );
}

function SpineColumn() {
  const spineRef = useRef<THREE.Group>(null);
  const vertebrae = useMemo(() => {
    const items = [];
    for (let i = 0; i < 12; i++) {
      const y = i * 0.26;
      items.push({ y, key: i });
    }
    return items;
  }, []);

  return (
    <group ref={spineRef} position={[0, -1.5, 0]}>
      {vertebrae.map(({ y, key }) => (
        <group key={key}>
          <Vertebra position={[0, y, 0]} scale={1 - key * 0.01} />
          {key < 11 && <VertebralDisc position={[0, y + 0.22, 0]} />}
        </group>
      ))}
    </group>
  );
}

function JointSphere({ position, size = 0.22 }: { position: [number, number, number]; size?: number }) {
  return (
    <mesh position={position} castShadow>
      <sphereGeometry args={[size, 20, 20]} />
      <meshStandardMaterial color="#F0EBE3" roughness={0.5} metalness={0.15} />
    </mesh>
  );
}

function BoneModel({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const isMobile = size.width < 768;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = scrollProgress.current;
    const time = state.clock.elapsedTime;

    // Idle rotation
    groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.15 + t * Math.PI * 0.8;
    groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.05 + t * 0.2;

    // Y float
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.05;

    // Scale up slightly as user scrolls
    const s = isMobile ? 0.65 : 0.85 + t * 0.1;
    groupRef.current.scale.setScalar(s);
  });

  return (
    <group ref={groupRef}>
      {/* Skull-like capsule at top */}
      <mesh position={[0, 2.4, 0]} castShadow>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.55} metalness={0.08} />
      </mesh>
      {/* Jaw line */}
      <mesh position={[0, 2.0, 0.2]} castShadow>
        <boxGeometry args={[0.5, 0.15, 0.3]} />
        <meshStandardMaterial color="#E8E0D5" roughness={0.6} />
      </mesh>

      {/* Spine */}
      <SpineColumn />

      {/* Hip joint */}
      <JointSphere position={[0.55, -1.7, 0]} size={0.28} />
      <JointSphere position={[-0.55, -1.7, 0]} size={0.28} />

      {/* Femur stubs */}
      <mesh position={[0.55, -2.4, 0]} rotation={[0.1, 0, 0.15]} castShadow>
        <cylinderGeometry args={[0.1, 0.09, 0.8, 12]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.55} />
      </mesh>
      <mesh position={[-0.55, -2.4, 0]} rotation={[0.1, 0, -0.15]} castShadow>
        <cylinderGeometry args={[0.1, 0.09, 0.8, 12]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.55} />
      </mesh>

      {/* Knee joints */}
      <JointSphere position={[0.58, -2.9, 0]} size={0.16} />
      <JointSphere position={[-0.58, -2.9, 0]} size={0.16} />

      {/* Ribcage suggestion */}
      {[-0.2, 0, 0.2, 0.4, 0.6, 0.8].map((y, i) => (
        <group key={i} position={[0, y, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.48 - i * 0.01, 0.035, 8, 24, Math.PI * 1.4]} />
            <meshStandardMaterial color="#E8E0D5" roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Shoulder joints */}
      <JointSphere position={[0.75, 1.4, 0]} size={0.18} />
      <JointSphere position={[-0.75, 1.4, 0]} size={0.18} />

      {/* Elbow joints */}
      <JointSphere position={[0.9, 0.6, 0]} size={0.12} />
      <JointSphere position={[-0.9, 0.6, 0]} size={0.12} />

      {/* Upper arm bones */}
      <mesh position={[0.82, 1.0, 0]} rotation={[0, 0, 0.2]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.75, 10]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.55} />
      </mesh>
      <mesh position={[-0.82, 1.0, 0]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.75, 10]} />
        <meshStandardMaterial color="#F0EBE3" roughness={0.55} />
      </mesh>

      {/* Pelvis */}
      <mesh position={[0, -1.35, 0]} castShadow>
        <torusGeometry args={[0.42, 0.08, 10, 24]} />
        <meshStandardMaterial color="#E8E0D5" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Scene({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={1.2} color="#F5F0EA" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.5}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 2, -5]} intensity={0.8} color="#B0D4D4" />
      <pointLight position={[0, 5, 2]} intensity={1.5} color="#2A6B6B" />
      <BoneModel scrollProgress={scrollProgress} />
    </>
  );
}

interface BoneSceneProps {
  scrollProgress: React.MutableRefObject<number>;
}

export default function BoneScene({ scrollProgress }: BoneSceneProps) {
  return (
    <div className="w-full h-full" aria-label="3D anatomical bone model responding to scroll">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
