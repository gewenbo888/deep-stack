"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function StarField() {
  const ref = useRef<THREE.Points>(null);
  const lineRef = useRef<THREE.LineSegments>(null);

  const { positions, linePositions, sizes } = useMemo(() => {
    const N = 1400;
    const pos = new Float32Array(N * 3);
    const sz = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 2;
      sz[i] = Math.random() * 0.04 + 0.008;
    }

    const NL = 80;
    const lp = new Float32Array(NL * 6);
    for (let i = 0; i < NL; i++) {
      const a = Math.floor(Math.random() * N);
      const b = Math.floor(Math.random() * N);
      lp[i * 6] = pos[a * 3];
      lp[i * 6 + 1] = pos[a * 3 + 1];
      lp[i * 6 + 2] = pos[a * 3 + 2];
      lp[i * 6 + 3] = pos[b * 3];
      lp[i * 6 + 4] = pos[b * 3 + 1];
      lp[i * 6 + 5] = pos[b * 3 + 2];
    }

    return { positions: pos, linePositions: lp, sizes: sz };
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.018;
      ref.current.rotation.x += delta * 0.006;
    }
    if (lineRef.current) {
      lineRef.current.rotation.y += delta * 0.022;
      lineRef.current.rotation.x += delta * 0.004;
      const m = lineRef.current.material as THREE.LineBasicMaterial;
      m.opacity = 0.08 + Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
    }
  });

  return (
    <>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            count={sizes.length}
            array={sizes}
            itemSize={1}
            args={[sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#aab2c4"
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </points>

      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#4d72de"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}

function NebulaSphere() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.25) * 0.02;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref} position={[0, 0, -4]}>
      <sphereGeometry args={[2.6, 64, 64]} />
      <meshBasicMaterial
        color="#1d3f9c"
        transparent
        opacity={0.18}
        wireframe
      />
    </mesh>
  );
}

export default function BackgroundCanvas() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div className="absolute inset-0 bg-deep-radial" />
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <NebulaSphere />
        <StarField />
      </Canvas>
      <div className="absolute inset-0 grid-faint opacity-30" />
      <div className="absolute inset-0 noise" />
    </div>
  );
}
