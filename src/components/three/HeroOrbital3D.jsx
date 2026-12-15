import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroOrbital3D({ isMobile = false }) {
  const groupRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);
  const cubesRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.28,
        4,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.18,
        4,
        delta
      );
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += delta * (hovered ? 0.35 : 0.15);
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= delta * (hovered ? 0.42 : 0.2);
    }
    if (cubesRef.current) {
      cubesRef.current.rotation.y = Math.sin(t * 0.35) * 0.18;
    }
  });

  const posX = isMobile ? 0 : 2.1;
  const posY = isMobile ? -0.92 : 0.08;
  const scaleBase = isMobile ? 0.62 : 1.02;

  return (
    <group position={[posX, posY, 0]} scale={scaleBase}>
      <Float speed={1.35} rotationIntensity={0.12} floatIntensity={0.3}>
        <group
          ref={groupRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          {/* Outer Tilted Chrome-Glass Orbital Ring */}
          <mesh ref={ringOuterRef} rotation={[0.2, -0.35, 0]} castShadow>
            <torusGeometry args={[2.0, 0.16, 28, 100]} />
            <meshPhysicalMaterial
              color="#0b284d"
              metalness={0.85}
              roughness={0.12}
              clearcoat={1}
              clearcoatRoughness={0.06}
            />
          </mesh>

          {/* Neon Cyan Rim Trail */}
          <mesh rotation={[0.2, -0.35, 0]}>
            <torusGeometry args={[2.0, 0.028, 16, 100]} />
            <meshStandardMaterial
              color="#00DFFF"
              emissive="#00DFFF"
              emissiveIntensity={hovered ? 2.2 : 1.5}
            />
          </mesh>

          {/* Inner Counter-Tilted Electric Blue Glass Ring */}
          <mesh ref={ringInnerRef} rotation={[-0.28, 0.38, 0.15]} castShadow>
            <torusGeometry args={[1.65, 0.09, 24, 90]} />
            <meshPhysicalMaterial
              color="#168BFF"
              emissive="#087BDB"
              emissiveIntensity={0.8}
              metalness={0.78}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>

          {/* Floating Translucent Refractive Blue Glass Cubes */}
          <group ref={cubesRef}>
            <mesh position={[-1.9, -1.15, 0.9]} rotation={[0.45, 0.55, 0.2]} castShadow>
              <boxGeometry args={[0.46, 0.46, 0.46]} />
              <meshPhysicalMaterial
                color="#168BFF"
                metalness={0.15}
                roughness={0.06}
                clearcoat={1}
                transparent
                opacity={0.76}
              />
            </mesh>

            <mesh position={[1.8, -1.2, 0.95]} rotation={[-0.35, 0.65, 0.35]} castShadow>
              <boxGeometry args={[0.56, 0.56, 0.56]} />
              <meshPhysicalMaterial
                color="#00DFFF"
                metalness={0.18}
                roughness={0.06}
                clearcoat={1}
                transparent
                opacity={0.72}
              />
            </mesh>

            <mesh position={[2.15, 1.2, -0.45]} rotation={[0.5, -0.4, 0.3]} castShadow>
              <boxGeometry args={[0.34, 0.34, 0.34]} />
              <meshPhysicalMaterial
                color="#80DFFF"
                metalness={0.2}
                roughness={0.08}
                clearcoat={1}
                transparent
                opacity={0.75}
              />
            </mesh>

            <mesh position={[-1.75, 1.38, -0.55]} rotation={[0.25, 0.8, -0.25]} castShadow>
              <boxGeometry args={[0.3, 0.3, 0.3]} />
              <meshPhysicalMaterial
                color="#168BFF"
                metalness={0.2}
                roughness={0.08}
                clearcoat={1}
                transparent
                opacity={0.7}
              />
            </mesh>
          </group>
        </group>
      </Float>

      {/* Glowing Circular Platform */}
      <mesh position={[0, -2.05, 0]} receiveShadow>
        <cylinderGeometry args={[2.35, 2.6, 0.16, 64]} />
        <meshStandardMaterial color="#07172B" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.96, 0]}>
        <ringGeometry args={[2.18, 2.3, 64]} />
        <meshBasicMaterial color="#00DFFF" transparent opacity={0.78} />
      </mesh>
    </group>
  );
}
