import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ isMobile = false }) {
  const pointsRef = useRef(null);
  const count = isMobile ? 140 : 320;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cBlue = new THREE.Color('#168BFF');
    const cCyan = new THREE.Color('#00E5FF');
    const cSoft = new THREE.Color('#F4F8FF');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 20;
      pos[i3 + 1] = (Math.random() - 0.35) * 9;
      pos[i3 + 2] = 8 - Math.random() * 128;

      const pick = i % 4 === 0 ? cCyan : i % 2 === 0 ? cBlue : cSoft;
      col[i3] = pick.r;
      col[i3 + 1] = pick.g;
      col[i3 + 2] = pick.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.z += delta * 0.008;
    pointsRef.current.position.x = THREE.MathUtils.damp(
      pointsRef.current.position.x,
      state.pointer.x * 0.35,
      3,
      delta
    );
    pointsRef.current.position.y = THREE.MathUtils.damp(
      pointsRef.current.position.y,
      state.pointer.y * 0.2,
      3,
      delta
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.05 : 0.045}
        vertexColors
        transparent
        opacity={0.68}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
