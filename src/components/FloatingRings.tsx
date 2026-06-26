import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingRings() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const vw = state.viewport.width;
    const offsetX = vw > 8 ? 3.5 : 0;

    if (ring1Ref.current) {
      ring1Ref.current.position.x = offsetX;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.2) * 0.1;
      ring1Ref.current.rotation.y = time * 0.15;
      ring1Ref.current.rotation.z = Math.cos(time * 0.15) * 0.1;
    }

    if (ring2Ref.current) {
      ring2Ref.current.position.x = offsetX;
      ring2Ref.current.rotation.x = -Math.PI / 4 + Math.cos(time * 0.18) * 0.08;
      ring2Ref.current.rotation.y = -time * 0.12;
      ring2Ref.current.rotation.z = Math.sin(time * 0.1) * 0.15;
    }

    if (ring3Ref.current) {
      ring3Ref.current.position.x = offsetX;
      ring3Ref.current.rotation.x = Math.PI / 6 + Math.sin(time * 0.25) * 0.05;
      ring3Ref.current.rotation.y = time * 0.08;
      ring3Ref.current.rotation.z = -Math.cos(time * 0.12) * 0.12;
    }
  });

  return (
    <group>
      {/* Ring 1 — Main orbit ring */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[4.2, 0.015, 16, 100]} />
        <meshBasicMaterial
          color="#00F5C4"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Ring 2 — Secondary, slightly larger */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[4.8, 0.01, 16, 100]} />
        <meshBasicMaterial
          color="#6C63FF"
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Ring 3 — Outer faint ring */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[5.5, 0.008, 16, 100]} />
        <meshBasicMaterial
          color="#00F5C4"
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}
