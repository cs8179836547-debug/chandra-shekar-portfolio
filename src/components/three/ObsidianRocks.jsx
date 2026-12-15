import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const ROCK_SHARDS = [
  { pos: [-4.2, -1.35, -1.5], scale: [0.95, 0.7, 0.85], rot: [0.3, 0.7, 0.2], zFloat: false },
  { pos: [4.6, -1.25, -2.5], scale: [1.1, 0.85, 0.9], rot: [-0.2, 0.4, 0.5], zFloat: false },
  { pos: [-3.8, 1.8, -16], scale: [0.55, 0.48, 0.52], rot: [0.6, 0.2, 0.4], zFloat: true },
  { pos: [4.4, -1.45, -34], scale: [1.2, 0.75, 1.0], rot: [0.1, -0.5, 0.2], zFloat: false },
  { pos: [-4.4, 1.6, -52], scale: [0.65, 0.5, 0.6], rot: [0.4, 0.9, -0.2], zFloat: true },
  { pos: [4.5, -1.4, -70], scale: [1.15, 0.75, 0.9], rot: [0.2, 0.6, 0.1], zFloat: false },
  { pos: [-3.8, 1.7, -88], scale: [0.7, 0.55, 0.65], rot: [-0.4, 0.3, 0.5], zFloat: true },
  { pos: [3.9, 1.9, -91], scale: [0.6, 0.5, 0.55], rot: [0.3, -0.6, 0.2], zFloat: true },
  { pos: [-4.1, -1.3, -106], scale: [1.05, 0.75, 0.85], rot: [0.2, 0.5, -0.1], zFloat: false },
];

export default function ObsidianRocks({ isMobile = false }) {
  const shardsRef = useRef(null);

  useFrame((_, delta) => {
    if (!shardsRef.current) return;
    shardsRef.current.children.forEach((child, idx) => {
      if (ROCK_SHARDS[idx]?.zFloat) {
        child.rotation.y += delta * 0.12;
      }
    });
  });

  if (isMobile) {
    return null;
  }

  return (
    <group ref={shardsRef}>
      {ROCK_SHARDS.map((rock, idx) => {
        const mesh = (
          <mesh
            key={idx}
            position={rock.pos}
            scale={rock.scale}
            rotation={rock.rot}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[0.75, 0]} />
            <meshStandardMaterial
              color="#071224"
              metalness={0.55}
              roughness={0.62}
              flatShading
            />
          </mesh>
        );

        return rock.zFloat ? (
          <Float key={idx} speed={1.1} rotationIntensity={0.2} floatIntensity={0.35}>
            {mesh}
          </Float>
        ) : (
          mesh
        );
      })}
    </group>
  );
}
