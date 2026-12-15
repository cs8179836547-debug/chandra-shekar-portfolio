import { Code2, Cpu, Wrench, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import GlassCard3D from './ui/GlassCard3D';

const HIGHLIGHT_ICONS = [GraduationCap, Cpu, Code2, Wrench];

export default function About() {
  return (
    <section
      id="about"
      className="pointer-events-none relative py-14 sm:py-20 lg:min-h-screen flex items-center lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
          {/* Left Floating 3D Tilt Glass Panel */}
          <GlassCard3D
            tiltIntensity={5}
            className="pointer-events-auto lg:col-span-5 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-9"
          >
            <div className="space-y-3.5 sm:space-y-4">
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#EAF7FF] leading-tight">
                {PROFILE.about.heading}
              </h2>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#A9C4DA] leading-relaxed">
                {PROFILE.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </GlassCard3D>

          {/* Center open for 3D </> Glass Prism on Circular Platform (desktop) */}
          <div className="hidden lg:block lg:col-span-4 lg:min-h-[380px]" />

          {/* Right Technical Highlights */}
          <div className="pointer-events-auto lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
            {PROFILE.about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <GlassCard3D
                  key={item}
                  delay={idx * 0.07}
                  tiltIntensity={6}
                  className="rounded-2xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00BFFF]/45 bg-[#0A1D35]/80 text-[#00DFFF] shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#EAF7FF]">{item}</span>
                  </div>
                </GlassCard3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
