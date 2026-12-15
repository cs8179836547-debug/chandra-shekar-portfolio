import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

export default function ProjectsStage3D({ isMobile = false }) {
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group position={[0, -0.35, -18]} scale={isMobile ? 0.72 : 1.0}>
      {/* Subtle 3D Floating Crystal Accents Framing the Project Gallery */}
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.35}>
        <mesh position={[-3.6, 1.35, -1.5]} castShadow>
          <octahedronGeometry args={[0.28, 0]} />
          <meshPhysicalMaterial
            color="#00DFFF"
            emissive="#087BDB"
            emissiveIntensity={1.1}
            transparent
            opacity={0.78}
          />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.35}>
        <mesh position={[3.6, 1.4, -1.5]} castShadow>
          <octahedronGeometry args={[0.26, 0]} />
          <meshPhysicalMaterial
            color="#168BFF"
            emissive="#00DFFF"
            emissiveIntensity={1.0}
            transparent
            opacity={0.78}
          />
        </mesh>
      </Float>

      {/* Subtle Wide Circular Ground Glow Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, -0.5]}>
        <ringGeometry args={[3.4, 3.55, 72]} />
        <meshBasicMaterial color="#00DFFF" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}
