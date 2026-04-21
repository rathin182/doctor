import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { Suspense, useEffect, useRef, useState } from 'react';
import { HealthOrb } from './HealthOrb';

export function ThreeJSStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 -z-10 pointer-events-none opacity-40 md:opacity-100 transition-opacity duration-1000"
      style={{ width: '100vw', height: '100vh' }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <HealthOrb />
          
          <Environment preset="city" />
          <ContactShadows 
            position={[0, -2.5, 0]} 
            opacity={0.4} 
            scale={20} 
            blur={2} 
            far={4.5} 
          />
        </Suspense>
      </Canvas>

      {/* Decorative Status Element */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="glass-panel p-6 rounded-2xl shadow-sm border-gray-100 min-w-[240px]">
          <div className="text-[10px] uppercase font-bold text-teal-600 mb-1 tracking-widest">System Status</div>
          <div className="text-xl font-medium serif italic text-gray-800">Clinical Excellence 99.4%</div>
          <div className="w-full h-1 bg-gray-100 mt-2 rounded-full overflow-hidden">
            <div className="w-3/4 h-full clinical-gradient"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
