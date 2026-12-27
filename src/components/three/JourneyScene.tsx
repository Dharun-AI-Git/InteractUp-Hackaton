"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { journeyScroll } from "@/lib/scroll";

const NODE_COUNT = 6;

function buildCurve() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const t = i / (NODE_COUNT - 1);
    pts.push(
      new THREE.Vector3(
        -6 + t * 12,
        Math.sin(t * Math.PI * 2) * 1.5,
        Math.cos(t * Math.PI * 1.5) * 1.6,
      ),
    );
  }
  return new THREE.CatmullRomCurve3(pts);
}

function Path({ curve, light }: { curve: THREE.CatmullRomCurve3; light: boolean }) {
  const { line, positions } = useMemo(() => {
    const positions = curve.getPoints(180);
    const geo = new THREE.BufferGeometry().setFromPoints(positions);
    geo.setDrawRange(0, 0);
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(light ? "#6a6a6a" : "#C9C9C9"),
      transparent: true,
      opacity: 0.9,
    });
    return { line: new THREE.Line(geo, mat), positions };
  }, [curve, light]);

  const nodes = useMemo(
    () => Array.from({ length: NODE_COUNT }, (_, i) => curve.getPointAt(i / (NODE_COUNT - 1))),
    [curve],
  );
  const nodeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const haloRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const p = journeyScroll.current;
    const geo = line.geometry as THREE.BufferGeometry;
    const count = Math.max(2, Math.floor(p * positions.length));
    geo.setDrawRange(0, count);

    const t = state.clock.elapsedTime;
    nodes.forEach((_, i) => {
      const threshold = i / (NODE_COUNT - 1);
      const reached = p >= threshold - 0.06;
      const mesh = nodeRefs.current[i];
      const halo = haloRefs.current[i];
      if (mesh) {
        const target = reached ? 0.16 + Math.sin(t * 2.4 + i) * 0.02 : 0.05;
        mesh.scale.lerp(new THREE.Vector3(target, target, target), 0.08);
      }
      if (halo) {
        const target = reached ? 0.42 + Math.sin(t * 1.8 + i) * 0.08 : 0.12;
        halo.scale.lerp(new THREE.Vector3(target, target, target), 0.06);
      }
    });
  });

  return (
    <group>
      <primitive object={line} />
      {nodes.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh ref={(el) => { nodeRefs.current[i] = el; }}>
            <sphereGeometry args={[1, 20, 20]} />
            <meshBasicMaterial color={i % 2 === 0 ? (light ? "#1a1a1a" : "#F5F5F5") : light ? "#6a6a6a" : "#9a9a9a"} />
          </mesh>
          <mesh ref={(el) => { haloRefs.current[i] = el; }}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? (light ? "#1a1a1a" : "#F5F5F5") : light ? "#6a6a6a" : "#9a9a9a"}
              transparent
              opacity={0.16}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Rig({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const { camera } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(journeyScroll.current, 0.001, 0.999);
    const at = curve.getPointAt(p);
    desired.set(at.x * 0.55, at.y + 0.9, at.z + 4.6);
    camera.position.lerp(desired, 0.05);
    look.copy(curve.getPointAt(Math.min(p + 0.14, 1)));
    camera.lookAt(look);
  });

  return null;
}

export default function JourneyScene({ active = true }: { active?: boolean }) {
  const curve = useMemo(() => buildCurve(), []);
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light";
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <fog attach="fog" args={[light ? "#FAFAF8" : "#0A0A0A", 8, 22]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[0, 4, 5]} intensity={50} color="#C9C9C9" />
        <Path curve={curve} light={light} />
        <Rig curve={curve} />
      </Suspense>
    </Canvas>
  );
}
