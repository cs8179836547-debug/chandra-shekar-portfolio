import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

/**
 * GlassCard3D
 * -----------
 * Holographic sapphire-glass card with spring-driven 3D cursor tilt,
 * luminous top rim accent, depth entrance, and cyan spotlight sheen.
 */
export default function GlassCard3D({
  children,
  className = '',
  delay = 0,
  tiltIntensity = 7,
  onMouseEnter,
  as = 'div',
  ...rest
}) {
  const cardRef = useRef(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22 });
  const smoothOpacity = useSpring(spotOpacity, { stiffness: 200, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(300px circle at ${spotX}% ${spotY}%, rgba(0, 223, 255, 0.22), rgba(22, 139, 255, 0.08) 45%, transparent 74%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    spotX.set(px * 100);
    spotY.set(py * 100);
    rawRotateX.set((0.5 - py) * tiltIntensity * 2);
    rawRotateY.set((px - 0.5) * tiltIntensity * 2);
  };

  const handleMouseEnter = (e) => {
    spotOpacity.set(1);
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleMouseLeave = () => {
    spotOpacity.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const MotionTag = as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      ref={cardRef}
      initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 22,
        delay,
      }}
      whileHover={{ y: -6, scale: 1.015 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden ref-glass ${className}`}
      {...rest}
    >
      {/* Top Rim Light Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-6 h-[1.5px] bg-gradient-to-r from-transparent via-[#00DFFF]/80 to-transparent"
      />

      {/* Interactive Cyan/Azure Spotlight Sheen */}
      <motion.div
        aria-hidden="true"
        style={{
          background: spotlightBg,
          opacity: smoothOpacity,
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}
