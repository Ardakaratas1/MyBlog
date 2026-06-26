import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingPlanet() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });

  // Create wireframe geometry
  const edgesGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2.8, 4);
    return new THREE.EdgesGeometry(geo, 15);
  }, []);

  // Mouse tracking
  useFrame((state) => {
    const { pointer } = state;
    mouseTarget.current.x = pointer.x * 0.3;
    mouseTarget.current.y = pointer.y * 0.3;

    // LERP smooth mouse follow
    mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.05;
    mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.05;

    const time = state.clock.elapsedTime;
    const vw = state.viewport.width;
    const offsetX = vw > 8 ? 3.5 : 0;

    if (meshRef.current) {
      meshRef.current.position.x = offsetX;
      meshRef.current.rotation.y = time * 0.08 + mouseCurrent.current.x * 0.5;
      meshRef.current.rotation.x = Math.sin(time * 0.05) * 0.15 + mouseCurrent.current.y * 0.3;
      meshRef.current.rotation.z = Math.cos(time * 0.03) * 0.05;
      meshRef.current.position.y = Math.sin(time * 0.4) * 0.15;
    }

    if (wireframeRef.current && meshRef.current) {
      wireframeRef.current.rotation.copy(meshRef.current.rotation);
      wireframeRef.current.position.copy(meshRef.current.position);
    }

    if (glowRef.current && meshRef.current) {
      glowRef.current.rotation.copy(meshRef.current.rotation);
      glowRef.current.position.copy(meshRef.current.position);
      const pulse = 1 + Math.sin(time * 1.5) * 0.03;
      glowRef.current.scale.setScalar(pulse * 1.02);
    }
  });

  return (
    <group>
      {/* Inner solid sphere (very dark, nearly invisible) */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.75, 4]} />
        <meshStandardMaterial
          color="#080810"
          transparent
          opacity={0.4}
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Wireframe edges - the star of the show */}
      <lineSegments ref={wireframeRef}>
        <bufferGeometry attach="geometry" {...edgesGeo} />
        <lineBasicMaterial
          color="#00F5C4"
          transparent
          opacity={0.65}
          linewidth={1}
        />
      </lineSegments>

      {/* Outer glow sphere */}
      <mesh ref={glowRef}>
        <icosahedronGeometry args={[2.9, 4]} />
        <meshBasicMaterial
          color="#6C63FF"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Point light at center for inner glow */}
      <pointLight
        color="#00F5C4"
        intensity={2}
        distance={8}
        decay={2}
      />
    </group>
  );
}
