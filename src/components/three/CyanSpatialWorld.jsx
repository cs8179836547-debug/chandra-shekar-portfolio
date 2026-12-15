import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import ParticleField from './ParticleField';
import ObsidianRocks from './ObsidianRocks';
import HeroOrbital3D from './HeroOrbital3D';
import ProjectsStage3D from './ProjectsStage3D';
import AboutPrism3D from './AboutPrism3D';
import TechStage3D from './TechStage3D';
import CrystalBreak3D from './CrystalBreak3D';
import ContactPrism3D from './ContactPrism3D';

gsap.registerPlugin(ScrollTrigger);

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function WebGLFallback() {
  return (
    <div
      className="fixed inset-0 z-0"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 55% at 75% 18%, rgba(22, 139, 255, 0.24) 0%, transparent 65%), radial-gradient(ellipse 65% 50% at 15% 75%, rgba(0, 223, 255, 0.14) 0%, transparent 65%), linear-gradient(180deg, #030A18 0%, #051329 50%, #020712 100%)',
      }}
    >
      <div className="absolute -top-32 right-1/4 h-[460px] w-[460px] rounded-full bg-[#168BFF]/25 blur-[140px]" />
      <div className="absolute bottom-0 left-1/4 h-[420px] w-[420px] rounded-full bg-[#00DFFF]/18 blur-[140px]" />
    </div>
  );
}

const CAMERA_STATIONS = [
  { pos: new THREE.Vector3(0, 0.25, 7.6), look: new THREE.Vector3(0, 0.05, 0) },
  { pos: new THREE.Vector3(0, 0.45, -10.2), look: new THREE.Vector3(0, 0.1, -18) },
  { pos: new THREE.Vector3(-0.3, 0.25, -28.5), look: new THREE.Vector3(0.55, 0.05, -36) },
  { pos: new THREE.Vector3(-0.3, 0.25, -46.5), look: new THREE.Vector3(0.6, 0.05, -54) },
  { pos: new THREE.Vector3(-0.2, 0.25, -64.6), look: new THREE.Vector3(0.5, 0.05, -72) },
  { pos: new THREE.Vector3(-0.3, 0.25, -82.5), look: new THREE.Vector3(0.55, 0.05, -90) },
];

function GsapCameraRig() {
  const { camera } = useThree();
  const scrollState = useRef({ progress: 0 });
  const targetPos = useRef(new THREE.Vector3(0, 0.25, 7.6));
  const targetLook = useRef(new THREE.Vector3(0, 0.05, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0.05, 0));

  useEffect(() => {
    const tween = gsap.to(scrollState.current, {
      progress: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.85,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useFrame((state, delta) => {
    const progress = THREE.MathUtils.clamp(scrollState.current.progress, 0, 1);
    const scaled = progress * (CAMERA_STATIONS.length - 1);
    const idx = Math.min(Math.floor(scaled), CAMERA_STATIONS.length - 2);
    const localT = scaled - idx;

    const from = CAMERA_STATIONS[idx];
    const to = CAMERA_STATIONS[idx + 1];

    targetPos.current.lerpVectors(from.pos, to.pos, localT);
    targetLook.current.lerpVectors(from.look, to.look, localT);

    const parallaxX = state.pointer.x * 0.4;
    const parallaxY = state.pointer.y * 0.2;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetPos.current.x + parallaxX,
      5,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetPos.current.y + parallaxY,
      5,
      delta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetPos.current.z,
      5,
      delta
    );

    currentLook.current.x = THREE.MathUtils.damp(
      currentLook.current.x,
      targetLook.current.x,
      5,
      delta
    );
    currentLook.current.y = THREE.MathUtils.damp(
      currentLook.current.y,
      targetLook.current.y,
      5,
      delta
    );
    currentLook.current.z = THREE.MathUtils.damp(
      currentLook.current.z,
      targetLook.current.z,
      5,
      delta
    );

    camera.lookAt(currentLook.current);
  });

  return null;
}

export default function CyanSpatialWorld({ activeProjectIndex }) {
  const [isMobile, setIsMobile] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 1024);
      ScrollTrigger.refresh();
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }

    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!webglAvailable) {
    return <WebGLFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<WebGLFallback />}>
      <div className="fixed inset-0 z-0">
        <Canvas
          shadows
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0.25, 7.6], fov: 44, near: 0.1, far: 120 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglAvailable(false);
            });
          }}
        >
          <fog attach="fog" args={['#040F24', 12, 30]} />

          <Suspense fallback={null}>
            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#00DFFF"
                position={[5, 4, 4]}
                scale={[6, 4, 1]}
              />
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#168BFF"
                position={[-5, 3, 2]}
                scale={[6, 4, 1]}
              />
              <Lightformer
                form="ring"
                intensity={1.3}
                color="#80DFFF"
                position={[0, 6, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[8, 8, 1]}
              />
            </Environment>

            <ambientLight intensity={0.34} color="#A9C4DA" />
            <directionalLight
              position={[6, 9, 8]}
              intensity={1.9}
              color="#EAF7FF"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <pointLight position={[-4, 2, 4]} intensity={1.7} color="#168BFF" />
            <pointLight position={[2, 2, -16]} intensity={1.7} color="#00DFFF" />
            <pointLight position={[4, 2, -34]} intensity={1.7} color="#00DFFF" />
            <pointLight position={[2, 2, -52]} intensity={1.7} color="#168BFF" />
            <pointLight position={[2, 2, -70]} intensity={1.7} color="#00DFFF" />
            <pointLight position={[2, 2, -88]} intensity={1.7} color="#00DFFF" />

            <GsapCameraRig />
            <ParticleField isMobile={isMobile} />
            <ObsidianRocks isMobile={isMobile} />

            {/* Dark Reflective Ground Surface + Subtle Cyber Grid */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.14, -45]} receiveShadow>
              <planeGeometry args={[56, 130]} />
              <meshStandardMaterial
                color="#041024"
                metalness={0.68}
                roughness={0.36}
                transparent
                opacity={0.85}
              />
            </mesh>
            <gridHelper
              args={[120, 48, '#00DFFF', '#0A274D']}
              position={[0, -2.12, -45]}
            />

            {/* 6 Synchronized 3D Stations */}
            <HeroOrbital3D isMobile={isMobile} />
            <ProjectsStage3D activeProjectIndex={activeProjectIndex} isMobile={isMobile} />
            <AboutPrism3D isMobile={isMobile} />
            <TechStage3D isMobile={isMobile} />
            <CrystalBreak3D isMobile={isMobile} />
            <ContactPrism3D isMobile={isMobile} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
