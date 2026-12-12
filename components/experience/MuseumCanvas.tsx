
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import AICore from "./AICore";
import CloudMuseum from "./CloudMuseum";

function SceneTransition({ entered }: { entered: boolean }) {
  const core = useRef<THREE.Group>(null);

  useFrame(({ camera }, delta) => {
    const t = 1 - Math.exp(-delta * 1.1);

    const targetPosition = entered
      ? new THREE.Vector3(0, 3.5, 17)
      : new THREE.Vector3(0, 0, 9);

    const targetLookAt = entered
      ? new THREE.Vector3(0, 1, -2)
      : new THREE.Vector3(0, 0, 0);

    camera.position.lerp(targetPosition, t);
    camera.lookAt(targetLookAt);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = THREE.MathUtils.damp(
        camera.fov,
        entered ? 48 : 45,
        1.2,
        delta
      );
      camera.updateProjectionMatrix();
    }

    if (core.current) {
      const scale = entered ? 0.001 : 1;

      core.current.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        t
      );
    }
  });

  return (
    <>
      <group ref={core}>
        <AICore />
      </group>

      <CloudMuseum active={entered} />
    </>
  );
}

export default function MuseumCanvas({
  entered,
}: {
  entered: boolean;
}) {
  return (
    <div className="museum-canvas">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
        }}
      >
        <color attach="background" args={["#070711"]} />

        <SceneTransition entered={entered} />
      </Canvas>
    </div>
  );
}
