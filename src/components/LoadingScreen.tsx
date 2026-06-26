import { useEffect, useState, useRef, Suspense, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface LoadingScreenProps {
  onComplete: () => void;
}

const WORDS = ["Yazılım", "Veritabanı", "Tasarım", "Mühendislik"];

// 3D Loading Sphere Component
function LoadingSphere({ progress }: { progress: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const edgesGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2, 3);
    return new THREE.EdgesGeometry(geo, 15);
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const scale = 0.3 + (progress / 100) * 0.7;
    
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.4;
      meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.3;
      meshRef.current.scale.setScalar(scale);
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = time * 0.4;
      wireRef.current.rotation.x = Math.sin(time * 0.3) * 0.3;
      wireRef.current.scale.setScalar(scale);
    }
  });

  return (
    <>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 3]} />
        <meshBasicMaterial
          color="#0A0A0F"
          transparent
          opacity={0.3}
        />
      </mesh>
      <lineSegments ref={wireRef}>
        <bufferGeometry attach="geometry" {...edgesGeo} />
        <lineBasicMaterial
          color="#00F5C4"
          transparent
          opacity={0.5 + (progress / 100) * 0.5}
        />
      </lineSegments>
      <pointLight color="#00F5C4" intensity={1 + (progress / 100) * 3} distance={10} />
      <pointLight color="#6C63FF" intensity={0.5} position={[-3, 2, -2]} distance={8} />
      <ambientLight intensity={0.1} />
    </>
  );
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const requestRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Detect mobile
  const isMobile = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  }, []);

  // Counter loop (0 to 100 over 2700ms)
  useEffect(() => {
    const duration = 2700;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const progress = timestamp - startTimeRef.current;
      const currentCount = Math.min(Math.floor((progress / duration) * 100), 100);

      setCount(currentCount);

      if (currentCount < 100) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        // Complete delay
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [onComplete]);

  // Word cycling every 700ms
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 700);

    return () => clearInterval(wordInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0A0A0F] flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden animate-fade-in">
      
      {/* 3D Loading Sphere Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 2)}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <LoadingSphere progress={count} />
          </Suspense>
        </Canvas>
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-[#0A0A0F]/40 z-10" />

      {/* Top Left Label */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-20 text-[10px] md:text-xs text-muted-foreground tracking-[0.3em] uppercase text-gray-500 font-semibold"
      >
        AK • PORTFOLIO '26
      </motion.div>

      {/* Center Word Transition */}
      <div className="relative z-20 flex-grow flex items-center justify-center">
        <div className="relative h-24 flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.h2
              key={wordIndex}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 0.85 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-medium italic text-white text-center drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            >
              {WORDS[wordIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Layout: Counter & Progress */}
      <div className="relative z-20 w-full flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div className="text-xs text-gray-400 tracking-[0.1em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">SİSTEM YÜKLENİYOR...</div>
          <div 
            className="text-7xl md:text-9xl font-code text-white font-bold tracking-tighter drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="h-[2px] w-full bg-white/10 relative overflow-hidden rounded-full">
          <motion.div 
            className="absolute top-0 left-0 h-full accent-gradient origin-left"
            style={{ 
              width: "100%", 
              scaleX: count / 100,
              boxShadow: "0 0 12px rgba(0, 245, 196, 0.6)" 
            }}
          />
        </div>
      </div>

    </div>
  );
}
