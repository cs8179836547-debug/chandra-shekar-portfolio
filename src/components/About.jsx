import { Code2, Cpu, Wrench, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import GlassCard3D from './ui/GlassCard3D';

const HIGHLIGHT_ICONS = [GraduationCap, Cpu, Code2, Wrench];

export default function About() {
  return (
    <section
      id="about"
      className="pointer-events-none relative min-h-screen flex items-center py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Floating 3D Tilt Glass Panel */}
          <GlassCard3D
            tiltIntensity={5}
            className="pointer-events-auto lg:col-span-5 rounded-3xl p-7 sm:p-9"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00BFFF]/50 bg-[#0A1D35]/80 px-3.5 py-1 font-mono-code text-xs text-[#80DFFF]">
                About Me
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EAF7FF] leading-tight">
                {PROFILE.about.heading}
              </h2>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#A9C4DA] leading-relaxed">
                {PROFILE.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </GlassCard3D>

          {/* Center open for 3D </> Glass Prism on Circular Platform */}
          <div className="lg:col-span-4 min-h-[220px] lg:min-h-[380px]" />

          {/* Right Decorative Technical Highlights */}
          <div className="pointer-events-auto lg:col-span-3 space-y-3">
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
                    <span className="text-sm font-medium text-[#EAF7FF]">{item}</span>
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
