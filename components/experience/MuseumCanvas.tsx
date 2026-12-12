
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import AICore from "./AICore";

function CameraController({ entered }: { entered: boolean }) {
  const targetPosition = useRef(new THREE.Vector3(0, 0, 9));
  const targetFocus = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ camera }, delta) => {
    targetPosition.current.set(
      entered ? 0.55 : 0,
      entered ? 1.1 : 0,
      entered ? 4.6 : 9
    );
    targetFocus.current.set(0, 0, 0);

    const transition = 1 - Math.exp(-delta * 1.25);
    camera.position.lerp(targetPosition.current, transition);
    camera.lookAt(targetFocus.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = THREE.MathUtils.damp(
        camera.fov,
        entered ? 38 : 45,
        1.25,
        delta
      );
      camera.updateProjectionMatrix();
    }
  });

  return null;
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
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
        }}
      >
        <color attach="background" args={["#070711"]} />

        <CameraController entered={entered} />
        <AICore />
      </Canvas>
    </div>
  );
}
