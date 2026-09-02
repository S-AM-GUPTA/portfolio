"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingCyberMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Animate 3D wireframe mesh & particles continuously
  useFrame(({ clock, mouse }) => {
    const elapsedTime = clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.x = elapsedTime * 0.15 + mouse.y * 0.2;
      meshRef.current.rotation.y = elapsedTime * 0.2 + mouse.x * 0.2;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = -elapsedTime * 0.08;
      particlesRef.current.rotation.x = elapsedTime * 0.05;
    }
  });

  // Create random 3D particle positions
  const particleCount = 120;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 16;
    positions[i + 1] = (Math.random() - 0.5) * 16;
    positions[i + 2] = (Math.random() - 0.5) * 16;
  }

  return (
    <group>
      {/* 3D Wireframe Geometric Icosahedron */}
      <mesh ref={meshRef} position={[3.5, 0, -2]}>
        <icosahedronGeometry args={[2.8, 2]} />
        <meshBasicMaterial 
          wireframe 
          color="#ffca78" 
          transparent 
          opacity={0.12} 
        />
      </mesh>

      {/* Floating 3D Gold Particle Stars */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.06} 
          color="#ffca78" 
          transparent 
          opacity={0.4} 
        />
      </points>
    </group>
  );
}

export function Hero3DParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-70">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <FloatingCyberMesh />
      </Canvas>
    </div>
  );
}
