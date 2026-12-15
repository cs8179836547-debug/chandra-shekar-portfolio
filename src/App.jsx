import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import CinematicIntro from './components/intro/CinematicIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import CipherFluxSection from './components/CipherFluxSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const CyanSpatialWorld = lazy(() => import('./components/three/CyanSpatialWorld'));

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [showIntro, setShowIntro] = useState(() => shouldPlayIntro());

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches && showIntro) {
      setShowIntro(false);
    }
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen text-[#F0F9FF]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 55% at 75% 18%, rgba(22, 139, 255, 0.24) 0%, transparent 65%), radial-gradient(ellipse 65% 50% at 15% 75%, rgba(0, 223, 255, 0.14) 0%, transparent 65%), linear-gradient(180deg, #030A18 0%, #051329 50%, #020712 100%)',
        }}
      >
        {/* Mandatory 7-Second Cinematic Intro on Every Fresh Visit / Reload */}
        <AnimatePresence>
          {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
        </AnimatePresence>

        {/* Persistent Full-Screen 3D WebGL Environment with GSAP Camera Rig */}
        <Suspense fallback={<div className="fixed inset-0 z-0 bg-transparent" />}>
          <CyanSpatialWorld activeProjectIndex={activeProjectIndex} />
        </Suspense>

        <Navbar />

        <main className="pointer-events-none relative z-10">
          <Hero />
          <Projects
            activeProjectIndex={activeProjectIndex}
            onSelectProject={setActiveProjectIndex}
          />
          <About />
          <Skills />
          <CipherFluxSection />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
