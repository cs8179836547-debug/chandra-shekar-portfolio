import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SparkCanvas from './SparkCanvas';

const NAME_TEXT = 'CHANDRA SHEKAR';

/**
 * CinematicIntro (mandatory opening sequence)
 * ------------------------------------------------------
 * 0.0–1.5s: Pure black spark opening
 * 1.5–3.4s: Letter-by-letter "CHANDRA SHEKAR" reveal
 * 3.4–4.9s: Bold colourful 3D metallic "CHANDRA SHEKAR" reveal
 * 4.9–5.55s: Smooth dissolve into homepage
 */
export default function CinematicIntro({ onComplete }) {
  // 'sparks' | 'typing' | 'final-3d' | 'dissolve'
  const [phase, setPhase] = useState('sparks');
  const [typedCount, setTypedCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [flashActive, setFlashActive] = useState(false);

  const triggerPulse = () => {
    setBurstKey((k) => k + 1);
    setFlashActive(true);
    setTimeout(() => setFlashActive(false), 180);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timers = [];

    // 1.5s: Start letter-by-letter reveal of CHANDRA SHEKAR
    timers.push(
      setTimeout(() => {
        setPhase('typing');
        triggerPulse();
      }, 1500)
    );

    // Type 14 chars smoothly between 1.55s and 2.65s
    for (let i = 1; i <= NAME_TEXT.length; i++) {
      timers.push(
        setTimeout(() => {
          setTypedCount(i);
        }, 1550 + i * 78)
      );
    }

    // 3.4s: Bold colourful 3D metallic final name reveal
    timers.push(
      setTimeout(() => {
        setPhase('final-3d');
        triggerPulse();
      }, 3400)
    );

    // 4.9s: Smooth dissolve into homepage
    timers.push(
      setTimeout(() => {
        setPhase('dissolve');
      }, 4900)
    );

    // 5.55s: Complete intro
    timers.push(
      setTimeout(() => {
        onComplete();
      }, 5550)
    );

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const showName = phase === 'typing';

  return (
    <motion.div
      role="presentation"
      aria-label="Opening animation"
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === 'dissolve' ? 0 : 1,
        scale: phase === 'dissolve' ? 1.04 : 1,
      }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] overflow-hidden bg-black flex items-center justify-center select-none"
    >
      {/* Pure Black Electric Blue & Cyan Spark Particles */}
      <SparkCanvas burstKey={burstKey} />

      {/* Subtle Ambient Electric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(22,139,255,0.2) 0%, rgba(0,223,255,0.08) 45%, transparent 72%)',
        }}
      />

      {/* Electric Light Flash Between Cuts */}
      <AnimatePresence>
        {flashActive && (
          <motion.div
            key="intro-flash"
            initial={{ opacity: 0.42 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none fixed inset-0 z-20"
            style={{
              background:
                'radial-gradient(circle, rgba(0,223,255,0.28) 0%, rgba(22,139,255,0.12) 45%, transparent 72%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Foreground Center Typography */}
      <div className="relative z-30 w-full max-w-5xl px-4 text-center">
        {/* Scene 2 (1.5s–3.4s): Crisp Centered Letter-by-Letter Name */}
        {showName && (
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.16em] sm:tracking-[0.22em] text-[#EAF7FF]"
            style={{
              textShadow:
                '0 0 24px rgba(0, 223, 255, 0.75), 0 0 48px rgba(22, 139, 255, 0.5), 0 4px 18px rgba(0, 0, 0, 0.9)',
            }}
          >
            {NAME_TEXT.slice(0, typedCount)}
            {phase === 'typing' && (
              <span className="inline-block w-[3px] h-[0.95em] align-middle ml-1.5 bg-[#00DFFF] shadow-[0_0_12px_#00DFFF] animate-pulse" />
            )}
          </motion.h1>
        )}

        {/* Scene 4 & 5 (5s–7s): Bold Colourful 3D Metallic Letters */}
        {(phase === 'final-3d' || phase === 'dissolve') && (
          <motion.div
            initial={{ opacity: 0, scale: 0.84, rotateX: 24, y: 18 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 900 }}
            className="relative inline-block"
          >
            {/* 3D Extruded Depth Layer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.08em] text-[#087BDB]/60 translate-y-[4px] translate-x-[2px] blur-[1px]"
            >
              {NAME_TEXT}
            </span>
            <h1
              className="relative font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.08em] bg-gradient-to-r from-[#EAF7FF] via-[#00DFFF] via-45% via-[#168BFF] to-[#A855F7] bg-clip-text text-transparent"
              style={{
                filter:
                  'drop-shadow(0 0 28px rgba(0, 223, 255, 0.55)) drop-shadow(0 8px 24px rgba(168, 85, 247, 0.4))',
              }}
            >
              {NAME_TEXT}
            </h1>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
