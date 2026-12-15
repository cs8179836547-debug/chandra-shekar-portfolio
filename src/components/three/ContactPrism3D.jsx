import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function createEnvelopeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 350;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 350);
  ctx.strokeStyle = '#00DFFF';
  ctx.lineWidth = 10;
  ctx.shadowColor = '#00DFFF';
  ctx.shadowBlur = 24;

  ctx.strokeRect(18, 18, 476, 314);
  ctx.beginPath();
  ctx.moveTo(18, 18);
  ctx.lineTo(256, 200);
  ctx.lineTo(494, 18);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function ContactPrism3D({ isMobile = false }) {
  const groupRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);
  const envelopeTex = useMemo(() => createEnvelopeTexture(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        -0.25 + state.pointer.x * 0.35 + Math.sin(t * 0.4) * 0.12,
        4,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.2,
        4,
        delta
      );
    }
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z -= delta * 0.28;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z += delta * 0.22;
    }
  });

  const posX = isMobile ? 0 : 1.75;
  const posY = isMobile ? 1.0 : 0.1;
  const scaleBase = isMobile ? 0.7 : 1.0;

  return (
    <group position={[posX, posY, -90]} scale={scaleBase}>
      <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.35}>
        <group ref={groupRef}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.95, 1.32, 0.24]} />
            <meshPhysicalMaterial
              color="#0A284C"
              metalness={0.32}
              roughness={0.08}
              clearcoat={1}
              transparent
              opacity={0.82}
            />
          </mesh>

          <mesh position={[0, 0, 0.13]}>
            <planeGeometry args={[1.88, 1.26]} />
            <meshBasicMaterial map={envelopeTex} transparent />
          </mesh>
          <mesh position={[0, 0, -0.13]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.88, 1.26]} />
            <meshBasicMaterial map={envelopeTex} transparent />
          </mesh>

          <mesh ref={ringOuterRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
            <torusGeometry args={[1.75, 0.026, 16, 88]} />
            <meshStandardMaterial color="#00DFFF" emissive="#00DFFF" emissiveIntensity={1.5} />
          </mesh>
          <mesh ref={ringInnerRef} rotation={[1.1, -0.3, 0]}>
            <torusGeometry args={[1.5, 0.02, 16, 80]} />
            <meshStandardMaterial color="#80DFFF" emissive="#168BFF" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </Float>

      <mesh position={[0, -1.58, 0]} receiveShadow>
        <cylinderGeometry args={[1.75, 1.95, 0.2, 64]} />
        <meshStandardMaterial color="#07172B" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.47, 0]}>
        <ringGeometry args={[1.6, 1.72, 64]} />
        <meshBasicMaterial color="#00DFFF" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}
