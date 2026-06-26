import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import FloatingPlanet from './FloatingPlanet';
import ParticleField from './ParticleField';
import FloatingRings from './FloatingRings';

export default function Scene3D() {
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
  }, []);

  return (
    <div className="fixed inset-0 z-0" style={{ pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 55 }}
        dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 2)}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance' as const,
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.15} color="#6C63FF" />
          <directionalLight
            position={[5, 5, 5]}
            intensity={0.3}
            color="#ffffff"
          />
          <pointLight
            position={[-8, 3, -5]}
            intensity={0.5}
            color="#6C63FF"
            distance={20}
            decay={2}
          />

          {/* 3D Elements */}
          <FloatingPlanet />
          <FloatingRings />
          <ParticleField count={isMobile ? 600 : 1500} spread={isMobile ? 25 : 40} />

          {/* Post-Processing */}
          {!isMobile && (
            <EffectComposer>
              <Bloom
                intensity={0.8}
                luminanceThreshold={0.2}
                luminanceSmoothing={0.9}
                mipmapBlur
              />
              <Vignette
                offset={0.3}
                darkness={0.65}
              />
            </EffectComposer>
          )}

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
