"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seededRandom(n: number) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function StarField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const data = new Float32Array(2600 * 3);

    for (let i = 0; i < 2600; i++) {
      const radius = 7 + seededRandom(i + 1) * 15;
      const theta = seededRandom(i + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededRandom(i + 3) - 1);

      data[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      data[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      data[i * 3 + 2] = radius * Math.cos(phi);
    }

    return data;
  }, []);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.002;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#dbe4ff"
        size={0.018}
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function AccretionDisk() {
  const disk = useRef<THREE.Mesh>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uTime;

          float hash(vec2 p) {
            p = fract(p * vec2(123.34, 345.45));
            p += dot(p, p + 34.345);
            return fract(p.x * p.y);
          }

          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            float angle = atan(p.y, p.x);
            float bands = 0.5 + 0.5 * sin(r * 42.0 - uTime * 1.2 + angle * 3.0);
            float filaments = 0.5 + 0.5 * sin(angle * 14.0 + r * 28.0 - uTime * 2.1);
            float noise = hash(floor(p * 85.0));

            float inner = smoothstep(0.25, 0.32, r);
            float outer = 1.0 - smoothstep(0.82, 1.0, r);
            float alpha = inner * outer;
            alpha *= 0.28 + bands * 0.42 + filaments * 0.22 + noise * 0.12;

            vec3 deepOrange = vec3(1.0, 0.13, 0.015);
            vec3 hotOrange = vec3(1.0, 0.48, 0.08);
            vec3 whiteHot = vec3(1.0, 0.92, 0.72);
            vec3 color = mix(deepOrange, hotOrange, bands);
            color = mix(color, whiteHot, smoothstep(0.35, 0.55, 1.0 - r) * 0.9);
            color *= 1.0 + filaments * 0.55;

            gl_FragColor = vec4(color, alpha);
          }
        `,
      }),
    []
  );

  useFrame((_, delta) => {
    material.uniforms.uTime.value += delta;
    if (disk.current) disk.current.rotation.z += delta * 0.015;
  });

  return (
    <mesh ref={disk} rotation={[1.18, 0.08, -0.12]} material={material}>
      <ringGeometry args={[1.15, 4.5, 180, 12]} />
    </mesh>
  );
}

function DiskParticles() {
  const particles = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const data = new Float32Array(3800 * 3);

    for (let i = 0; i < 3800; i++) {
      const r = 1.25 + Math.pow(seededRandom(i + 41), 0.65) * 3.5;
      const angle = seededRandom(i + 82) * Math.PI * 2;
      const thickness = (seededRandom(i + 123) - 0.5) * 0.13;

      data[i * 3] = Math.cos(angle) * r;
      data[i * 3 + 1] = Math.sin(angle) * r;
      data[i * 3 + 2] = thickness;
    }

    return data;
  }, []);

  useFrame((_, delta) => {
    if (particles.current) particles.current.rotation.z -= delta * 0.025;
  });

  return (
    <points ref={particles} rotation={[1.18, 0.08, -0.12]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffc38a"
        size={0.018}
        transparent
        opacity={0.62}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function PhotonHalo() {
  const halo = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (halo.current) {
      const pulse = 1 + Math.sin(clock.elapsedTime * 1.8) * 0.018;
      halo.current.scale.setScalar(pulse);
    }
  });

  return (
    <mesh ref={halo}>
      <torusGeometry args={[1.13, 0.035, 32, 256]} />
      <meshBasicMaterial
        color="#fff4dc"
        toneMapped={false}
        transparent
        opacity={0.95}
      />
    </mesh>
  );
}


export default function AICore() {
  const blackHole = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!blackHole.current) return;

    // Responsive positioning based on screen aspect ratio
    const aspect = state.size.width / state.size.height;

    const baseX =
      aspect < 0.75 ? 1.0 :
      aspect < 1.15 ? 1.45 :
      1.8;

    // Subtle mouse interaction around the new position
    const targetX = baseX + state.pointer.x * 0.18;
    const targetY = state.pointer.y * 0.12;

    blackHole.current.rotation.z += delta * 0.008;

    blackHole.current.position.x = THREE.MathUtils.damp(
      blackHole.current.position.x,
      targetX,
      2,
      delta
    );

    blackHole.current.position.y = THREE.MathUtils.damp(
      blackHole.current.position.y,
      targetY,
      2,
      delta
    );
  });

  return (
    <>
      <StarField />

      <group ref={blackHole} scale={0.82}>
        <AccretionDisk />
        <DiskParticles />

        <mesh>
          <sphereGeometry args={[1.16, 96, 96]} />
          <meshBasicMaterial color="#000000" toneMapped={false} />
        </mesh>

        <PhotonHalo />

        <mesh scale={[1.2, 1.2, 1.2]}>
          <sphereGeometry args={[1.16, 48, 48]} />
          <meshBasicMaterial
            color="#ff8a32"
            transparent
            opacity={0.025}
            side={THREE.BackSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      <ambientLight intensity={0.08} />
      <pointLight
        position={[4, 2, 5]}
        color="#ffad62"
        intensity={18}
        distance={12}
      />
    </>
  );
}

