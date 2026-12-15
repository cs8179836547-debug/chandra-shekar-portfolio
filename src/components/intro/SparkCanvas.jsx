import { useEffect, useRef } from 'react';

/**
 * SparkCanvas
 * -----------
 * Lightweight HTML5 2D Canvas particle engine rendering blue/cyan electric sparks,
 * glowing light trails, and burst flashes on scene transitions.
 */
export default function SparkCanvas({ burstKey = 0 }) {
  const canvasRef = useRef(null);
  const burstQueueRef = useRef(0);

  useEffect(() => {
    if (burstKey > 0) {
      burstQueueRef.current += 1;
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    const isMobile = window.innerWidth < 768;
    const baseCount = isMobile ? 42 : 88;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const COLORS = ['#00DFFF', '#168BFF', '#80DFFF', '#EAF7FF'];

    const createSpark = (fromCenter = false) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const angle = Math.random() * Math.PI * 2;
      const speed = fromCenter ? 3.5 + Math.random() * 7.5 : 0.9 + Math.random() * 2.6;
      const x = fromCenter ? w / 2 + (Math.random() - 0.5) * 40 : Math.random() * w;
      const y = fromCenter ? h / 2 + (Math.random() - 0.5) * 40 : Math.random() * h;

      return {
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: fromCenter ? 1.6 + Math.random() * 2.2 : 1.0 + Math.random() * 1.8,
        life: fromCenter ? 1.0 : 0.5 + Math.random() * 0.5,
        decay: fromCenter ? 0.022 + Math.random() * 0.02 : 0.004 + Math.random() * 0.006,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    };

    const sparks = Array.from({ length: baseCount }, () => createSpark(false));

    const spawnBurst = () => {
      const burstCount = isMobile ? 22 : 44;
      for (let i = 0; i < burstCount; i++) {
        sparks.push(createSpark(true));
      }
    };

    // Initial center spark ignition
    spawnBurst();

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (burstQueueRef.current > 0) {
        burstQueueRef.current = 0;
        spawnBurst();
      }

      // Subtle motion-trail fade on pure black
      ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
      ctx.fillRect(0, 0, w, h);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.992;
        s.vy *= 0.992;
        s.life -= s.decay;

        if (s.life <= 0 || s.x < -40 || s.x > w + 40 || s.y < -40 || s.y > h + 40) {
          if (sparks.length > baseCount) {
            sparks.splice(i, 1);
          } else {
            sparks[i] = createSpark(false);
          }
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, s.life));
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = '#EAF7FF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
