import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function createCodeSymbolTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 512);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 175px "JetBrains Mono", monospace';
  ctx.shadowColor = '#00DFFF';
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#EAF7FF';
  ctx.fillText('</>', 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function AboutPrism3D({ isMobile = false }) {
  const prismRef = useRef(null);
  const ringRef = useRef(null);
  const codeTexture = useMemo(() => createCodeSymbolTexture(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (prismRef.current) {
      prismRef.current.rotation.y = THREE.MathUtils.damp(
        prismRef.current.rotation.y,
        0.32 + state.pointer.x * 0.35 + Math.sin(t * 0.45) * 0.14,
        4,
        delta
      );
      prismRef.current.rotation.x = THREE.MathUtils.damp(
        prismRef.current.rotation.x,
        -state.pointer.y * 0.2,
        4,
        delta
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.32;
    }
  });

  const posX = isMobile ? 0 : 1.55;
  const posY = isMobile ? 1.0 : 0.1;
  const scaleBase = isMobile ? 0.7 : 1.0;

  return (
    <group position={[posX, posY, -36]} scale={scaleBase}>
      <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.32}>
        <group ref={prismRef}>
          {/* Beveled Transparent Glass Block */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.75, 1.75, 0.34]} />
            <meshPhysicalMaterial
              color="#0A284C"
              metalness={0.32}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.06}
              transparent
              opacity={0.78}
            />
          </mesh>

          {/* Neon Cyan Glass Rim */}
          <mesh scale={1.02}>
            <boxGeometry args={[1.75, 1.75, 0.34]} />
            <meshBasicMaterial color="#00DFFF" wireframe transparent opacity={0.45} />
          </mesh>

          {/* Glowing 3D Coding Symbol Inside Glass Prism */}
          <mesh position={[0, 0, 0.19]}>
            <planeGeometry args={[1.4, 1.4]} />
            <meshBasicMaterial map={codeTexture} transparent />
          </mesh>
          <mesh position={[0, 0, -0.19]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.4, 1.4]} />
            <meshBasicMaterial map={codeTexture} transparent />
          </mesh>

          {/* Orbiting Circular Blue Light Trail */}
          <mesh ref={ringRef} rotation={[1.2, 0.35, 0]}>
            <torusGeometry args={[1.55, 0.026, 16, 90]} />
            <meshStandardMaterial
              color="#00DFFF"
              emissive="#00DFFF"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      </Float>

      {/* Layered Dark Reflective Circular Platform */}
      <mesh position={[0, -1.68, 0]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.85, 0.24, 64]} />
        <meshStandardMaterial color="#07172B" metalness={0.78} roughness={0.32} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
        <ringGeometry args={[1.52, 1.62, 64]} />
        <meshBasicMaterial color="#00DFFF" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}
