
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function CloudPuffs() {
  const clouds = useMemo(() => {
    return Array.from({ length: 170 }, (_, i) => {
      const angle = i * 2.399;
      const radius = 9 + (i % 13) * 1.65;

      return {
        position: [
          Math.cos(angle) * radius,
          -1.8 + Math.sin(i * 1.7) * 2.3,
          -8 + Math.sin(angle) * radius * 0.7,
        ] as [number, number, number],
        scale: [
          1.4 + (i % 4) * 0.65,
          0.55 + (i % 3) * 0.25,
          1.3 + (i % 5) * 0.4,
        ] as [number, number, number],
      };
    });
  }, []);

  return (
    <group>
      {clouds.map((cloud, i) => (
        <mesh
          key={i}
          position={cloud.position}
          scale={cloud.scale}
        >
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#ffffff" : "#dce5ec"}
            roughness={1}
            transparent
            opacity={0.7}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function Column({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 0.3, 32]} />
        <meshStandardMaterial color="#e7e0d3" roughness={0.35} />
      </mesh>

      {/* Column shaft */}
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.32, 0.4, 3.2, 32]} />
        <meshStandardMaterial color="#f4efe5" roughness={0.3} />
      </mesh>

      {/* Capital */}
      <mesh position={[0, 3.6, 0]}>
        <cylinderGeometry args={[0.58, 0.38, 0.35, 32]} />
        <meshStandardMaterial color="#e7e0d3" roughness={0.35} />
      </mesh>
    </group>
  );
}

function MuseumBuilding() {
  const columnPositions = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => -8 + i * 2.3);
  }, []);

  return (
    <group>
      {/* Main marble floor */}
      <mesh position={[0, -0.2, -2]} receiveShadow>
        <boxGeometry args={[22, 0.4, 19]} />
        <meshPhysicalMaterial
          color="#dedbd2"
          roughness={0.24}
          metalness={0.06}
          clearcoat={0.7}
        />
      </mesh>

      {/* Entrance steps */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[0, -0.05 + i * 0.13, 7 - i * 0.8]}
        >
          <boxGeometry args={[14 - i * 0.4, 0.16, 0.8]} />
          <meshStandardMaterial color="#f0eadf" roughness={0.3} />
        </mesh>
      ))}

      {/* Left and right colonnades */}
      {columnPositions.map((x) => (
        <group key={x}>
          <Column position={[x, 0, -7]} />
          <Column position={[x, 0, 3]} />
        </group>
      ))}

      {/* Classical roof beams */}
      <mesh position={[0, 3.9, -7]}>
        <boxGeometry args={[19, 0.6, 1]} />
        <meshStandardMaterial color="#e8e1d5" roughness={0.35} />
      </mesh>

      <mesh position={[0, 3.9, 3]}>
        <boxGeometry args={[19, 0.6, 1]} />
        <meshStandardMaterial color="#e8e1d5" roughness={0.35} />
      </mesh>

      {/* Museum entrance portal */}
      <group position={[0, 0, -8]}>
        <mesh position={[0, 3.5, 0]}>
          <boxGeometry args={[6.5, 0.55, 0.7]} />
          <meshStandardMaterial color="#eee7d9" roughness={0.3} />
        </mesh>

        <mesh position={[-3.1, 1.8, 0]}>
          <boxGeometry args={[0.45, 3.5, 0.7]} />
          <meshStandardMaterial color="#eee7d9" roughness={0.3} />
        </mesh>

        <mesh position={[3.1, 1.8, 0]}>
          <boxGeometry args={[0.45, 3.5, 0.7]} />
          <meshStandardMaterial color="#eee7d9" roughness={0.3} />
        </mesh>

        <mesh position={[0, 1.7, -0.15]}>
          <boxGeometry args={[5.7, 3.2, 0.12]} />
          <meshBasicMaterial
            color="#f5d9a5"
            transparent
            opacity={0.12}
          />
        </mesh>
      </group>

      {/* Warm architectural lighting */}
      <pointLight
        position={[0, 5, -4]}
        color="#ffe2b0"
        intensity={35}
        distance={25}
      />
    </group>
  );
}

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null);

  
const positions = useMemo(() => {
  const values = new Float32Array(450 * 3);

  // Deterministic random number generator
  const random = (seed: number) => {
    const x = Math.sin(seed * 127.1) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < 450; i++) {
    values[i * 3] = (random(i * 3 + 1) - 0.5) * 35;
    values[i * 3 + 1] = random(i * 3 + 2) * 12;
    values[i * 3 + 2] = (random(i * 3 + 3) - 0.5) * 35;
  }

  return values;
}, []);


  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.008;
      ref.current.position.y = Math.sin(performance.now() * 0.0003) * 0.15;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#fff4dc"
        size={0.045}
        transparent
        opacity={0.12}
        sizeAttenuation
        depthWrite={false}
        />
    </points>
  );
}

export default function CloudMuseum({
  active,
}: {
  active: boolean;
}) {
  const world = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!world.current) return;

    const targetScale = active ? 1 : 0.001;

    world.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      1 - Math.exp(-delta * 1.4)
    );

    world.current.position.y = THREE.MathUtils.damp(
      world.current.position.y,
      active ? 0 : -8,
      1.5,
      delta
    );
  });

  return (
    <group ref={world} scale={0.001}>
      <CloudPuffs />
      <MuseumBuilding />
      <FloatingParticles />
    </group>
  );
}
