'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function WatchModel() {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* Main watch body */}
      <mesh ref={meshRef} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.3, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Top bezel */}
      <mesh position={[0, 0, 0.15]}>
        <cylinderGeometry args={[0.95, 0.95, 0.05, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Bottom bezel */}
      <mesh position={[0, 0, -0.15]}>
        <cylinderGeometry args={[0.95, 0.95, 0.05, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Watch face */}
      <mesh position={[0, 0, 0.16]}>
        <cylinderGeometry args={[0.9, 0.9, 0.02, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Hour markers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 12;
        const x = Math.cos(angle) * 0.75;
        const y = Math.sin(angle) * 0.75;
        return (
          <mesh key={i} position={[x, y, 0.17]}>
            <boxGeometry args={[0.05, 0.15, 0.01]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
        );
      })}
      {/* Hands */}
      <mesh position={[0, 0.3, 0.18]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.02, 0.3, 0.01]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.2, 0, 0.19]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.02, 0.2, 0.01]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
    </group>
  );
}

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-black to-gray-900">
      {/* 3D Watch Scene */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          <WatchModel />
          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={1}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2.5}
          />
          <Environment preset="sunset" />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-4 tracking-wider"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            OMEGA®
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl mb-8 text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Swiss Luxury Watches Since 1848
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button className="px-8 py-4 bg-omega-gold text-black font-semibold rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105">
              Discover Collection
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}

