"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { cities } from "@/data/cities";

const R = 1.55;

function latLonToVec3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function DotSphere({ light }: { light: boolean }) {
  const geo = useMemo(() => {
    const count = 2200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = i * 2.399963229728653;
      positions[i * 3] = Math.cos(theta) * radiusAtY * R;
      positions[i * 3 + 1] = y * R;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * R;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  return (
    <points geometry={geo}>
      <pointsMaterial
        size={0.02}
        color={light ? "#1a1a1a" : "#F5F5F5"}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Markers() {
  const refs = useRef<Array<THREE.Mesh | null>>([]);
  const points = useMemo(
    () => cities.map((c) => ({ ...c, pos: latLonToVec3(c.lat, c.lon, R * 1.012) })),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    points.forEach((p, i) => {
      const m = refs.current[i];
      if (!m) return;
      const pulse = 1 + Math.sin(t * 2 + i * 0.9) * 0.35;
      m.scale.setScalar(p.weight * 0.07 * pulse);
    });
  });

  return (
    <group>
      {points.map((p, i) => (
        <mesh key={p.name} ref={(el) => { refs.current[i] = el; }} position={p.pos}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color={p.intl ? "#7a7a7a" : "#F5F5F5"} />
        </mesh>
      ))}
    </group>
  );
}

function Rotor({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.14;
    group.current.rotation.x = -0.25 + Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
  });
  return <group ref={group}>{children}</group>;
}

export default function GlobeScene({ active = true }: { active?: boolean }) {
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light";

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} />
        <Rotor>
          <DotSphere light={light} />
          <mesh>
            <sphereGeometry args={[R * 0.985, 32, 32]} />
            <meshBasicMaterial color={light ? "#ffffff" : "#111111"} transparent opacity={0.4} />
          </mesh>
          <Markers />
        </Rotor>
      </Suspense>
    </Canvas>
  );
}
