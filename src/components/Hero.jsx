import { motion } from 'framer-motion';
import { ArrowRight, Mouse } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero() {
  return (
    <section
      id="home"
      className="pointer-events-none relative min-h-screen flex items-center pt-24 pb-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Clean Developer Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="pointer-events-auto lg:col-span-6 space-y-5"
          >
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-tight text-[#EAF7FF] leading-[1.06]">
              {PROFILE.displayName}
            </h1>

            <p className="font-mono-code text-xs sm:text-sm font-medium tracking-[0.14em] text-[#00DFFF]">
              {PROFILE.heroSubtitle}
            </p>

            <p className="max-w-lg text-base sm:text-lg text-[#A9C4DA] leading-relaxed">
              {PROFILE.heroIntro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#00DFFF]/65 bg-gradient-to-r from-[#087BDB] to-[#168BFF] px-6 py-3 text-sm font-semibold text-[#EAF7FF] shadow-[0_0_28px_rgba(22,139,255,0.4)] transition-all hover:from-[#168BFF] hover:to-[#00DFFF] hover:text-[#030914]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-[#00BFFF]/55 bg-[#07172B]/70 px-6 py-3 text-sm font-semibold text-[#EAF7FF] backdrop-blur-md transition-all hover:border-[#00DFFF] hover:bg-[#0A1D35]"
              >
                <span>Contact Me</span>
              </a>
            </div>

            <a
              href="#projects"
              className="pt-6 hidden sm:inline-flex items-center gap-2 font-mono-code text-xs text-[#A9C4DA] hover:text-[#00DFFF] transition-colors"
            >
              <Mouse className="h-4 w-4 text-[#00DFFF]" />
              <span>Scroll to explore</span>
            </a>
          </motion.div>

          {/* Right: Actual Uploaded Profile Photo Integrated Inside 3D Orbital Portal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6 flex items-center justify-center min-h-[290px] sm:min-h-[370px]"
          >
            <div className="pointer-events-auto relative h-52 w-52 sm:h-64 sm:w-64 rounded-full border-2 border-[#00DFFF]/70 bg-[#07172B]/45 p-2 backdrop-blur-sm shadow-[0_0_55px_rgba(0,223,255,0.28),inset_0_0_32px_rgba(22,139,255,0.3)] flex items-center justify-center">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#07172B]/80">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.photoAlt}
                  loading="eager"
                  className="portrait-feathered h-full w-full object-cover object-[52%_58%] scale-[2.25]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#00DFFF]/40 shadow-[inset_0_0_24px_rgba(0,223,255,0.22)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
