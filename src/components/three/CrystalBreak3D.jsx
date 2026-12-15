import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

export default function CrystalBreak3D({ isMobile = false }) {
  const crystalRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.28;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.24;
    }
  });

  const posX = isMobile ? 0 : 1.5;
  const scaleBase = isMobile ? 0.72 : 1.05;

  return (
    <group position={[posX, 0.1, -72]} scale={scaleBase}>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.42}>
        <mesh ref={crystalRef} castShadow>
          <octahedronGeometry args={[1.22, 0]} />
          <meshPhysicalMaterial
            color="#168BFF"
            emissive="#087BDB"
            emissiveIntensity={0.95}
            metalness={0.25}
            roughness={0.08}
            clearcoat={1}
            transparent
            opacity={0.86}
          />
        </mesh>
      </Float>

      <mesh position={[0, -1.78, 0]} receiveShadow>
        <cylinderGeometry args={[1.85, 2.05, 0.22, 64]} />
        <meshStandardMaterial color="#07172B" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.62, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.6, 0.14, 64]} />
        <meshStandardMaterial color="#0A1D35" metalness={0.78} roughness={0.28} />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.54, 0]}>
        <ringGeometry args={[1.68, 1.8, 64]} />
        <meshBasicMaterial color="#00DFFF" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}
