import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { TECH_3D_BADGES } from '../../data/techStack';

const TILE_LAYOUT = [
  [-1.24, 0.68, 0.15],
  [0, 0.74, 0.38],
  [1.24, 0.68, 0.15],
  [-1.24, -0.38, 0.2],
  [0, -0.32, 0.44],
  [1.24, -0.38, 0.2],
];

function createTechTexture(label, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.shadowColor = color;
  ctx.shadowBlur = 20;
  ctx.strokeRect(36, 36, 184, 184);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 48px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#EAF7FF';
  ctx.fillText(label, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function TechStage3D({ isMobile = false }) {
  const stageRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);

  const textures = useMemo(
    () => TECH_3D_BADGES.map((b) => createTechTexture(b.label, b.color)),
    []
  );

  useFrame((state, delta) => {
    if (stageRef.current) {
      stageRef.current.rotation.y = THREE.MathUtils.damp(
        stageRef.current.rotation.y,
        state.pointer.x * 0.26,
        4,
        delta
      );
    }
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += delta * 0.22;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= delta * 0.28;
    }
  });

  const posX = isMobile ? 0 : 1.8;
  const posY = isMobile ? 1.05 : 0.12;
  const scaleBase = isMobile ? 0.66 : 0.96;

  return (
    <group position={[posX, posY, -54]} scale={scaleBase}>
      <group ref={stageRef}>
        {TECH_3D_BADGES.map((badge, idx) => (
          <Float
            key={badge.id}
            speed={1.4 + idx * 0.12}
            rotationIntensity={0.07}
            floatIntensity={0.22}
          >
            <group position={TILE_LAYOUT[idx]}>
              <mesh castShadow>
                <boxGeometry args={[0.98, 0.98, 0.12]} />
                <meshPhysicalMaterial
                  color="#0A2342"
                  metalness={0.35}
                  roughness={0.1}
                  clearcoat={1}
                  transparent
                  opacity={0.82}
                />
              </mesh>
              <mesh scale={[1.03, 1.03, 1.08]}>
                <boxGeometry args={[0.98, 0.98, 0.12]} />
                <meshBasicMaterial
                  color={idx % 2 === 0 ? '#00DFFF' : '#168BFF'}
                  wireframe
                  transparent
                  opacity={0.45}
                />
              </mesh>
              <mesh position={[0, 0, 0.07]}>
                <planeGeometry args={[0.86, 0.86]} />
                <meshBasicMaterial map={textures[idx]} transparent />
              </mesh>
            </group>
          </Float>
        ))}
      </group>

      {/* Large Futuristic Circular Platform */}
      <mesh position={[0, -1.52, 0]} receiveShadow>
        <cylinderGeometry args={[2.2, 2.48, 0.2, 64]} />
        <meshStandardMaterial color="#07172B" metalness={0.78} roughness={0.32} />
      </mesh>
      <mesh ref={ringOuterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.41, 0]}>
        <ringGeometry args={[2.05, 2.16, 64]} />
        <meshBasicMaterial color="#00DFFF" transparent opacity={0.82} />
      </mesh>
      <mesh ref={ringInnerRef} rotation={[1.38, 0.1, 0]} position={[0, -0.25, 0]}>
        <torusGeometry args={[2.35, 0.02, 16, 96]} />
        <meshStandardMaterial color="#80DFFF" emissive="#00DFFF" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}
