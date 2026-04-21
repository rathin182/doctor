import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';

export function HealthOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const currentView = useStore((state) => state.currentView);

  // Target positions/scales based on view
  const config = useMemo(() => {
    switch (currentView) {
      case 'about':
        return { position: [2, 0, 0], scale: 1.2, speed: 2, distort: 0.3 };
      case 'services':
        return { position: [0, 0, -2], scale: 2.5, speed: 4, distort: 0.1 };
      case 'contact':
        return { position: [-2, 1, 0], scale: 0.8, speed: 1, distort: 0.5 };
      default: // home
        return { position: [0, 0, 0], scale: 1.5, speed: 3, distort: 0.4 };
    }
  }, [currentView]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Smooth transition
    meshRef.current.position.lerp(new THREE.Vector3(...config.position), 0.05);
    const targetScale = config.scale;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);
    
    // Mouse interaction - subtle tilt
    const mouse = state.mouse;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, mouse.y * 0.2, 0.1);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mouse.x * 0.2, 0.1);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group>
        <Sphere ref={meshRef} args={[1, 100, 100]}>
          <MeshDistortMaterial
            color={currentView === 'services' ? '#0d9488' : '#22d3ee'}
            envMapIntensity={0.8}
            clearcoat={0.5}
            clearcoatRoughness={0.1}
            metalness={0.2}
            roughness={0.1}
            distort={config.distort}
            speed={config.speed}
            transmission={0.3}
            thickness={0.5}
          />
        </Sphere>
        
        {/* Orbital Rings */}
        <mesh rotation={[Math.PI / 2.5, 0.2, 0]}>
          <ringGeometry args={[1.5, 1.51, 64]} />
          <meshBasicMaterial color="#0d9488" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[Math.PI / 1.8, -0.4, 0]}>
          <ringGeometry args={[1.8, 1.81, 64]} />
          <meshBasicMaterial color="#0d9488" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}
