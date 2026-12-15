import { ExternalLink, Instagram } from 'lucide-react';
import { PROFILE } from '../data/profile';
import GlassCard3D from './ui/GlassCard3D';

export default function CipherFluxSection() {
  const { cipherflux } = PROFILE;

  return (
    <section
      id="cipherflux"
      className="pointer-events-none relative py-14 sm:py-20 lg:min-h-[85vh] flex items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <GlassCard3D
            tiltIntensity={5}
            className="pointer-events-auto lg:col-span-6 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-9"
          >
            <div className="space-y-4 sm:space-y-5">
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#EAF7FF]">
                {cipherflux.heading}
              </h2>

              <p className="font-mono-code text-xs sm:text-sm font-semibold text-[#00DFFF]">
                {cipherflux.role}
              </p>

              <p className="text-sm sm:text-base text-[#A9C4DA] leading-relaxed">
                {cipherflux.description}
              </p>

              <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={cipherflux.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#00DFFF]/65 bg-gradient-to-r from-[#087BDB] to-[#168BFF] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#EAF7FF] transition-all hover:from-[#168BFF] hover:to-[#00DFFF] hover:text-[#030914]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Visit Website</span>
                </a>

                <a
                  href={cipherflux.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#00BFFF]/50 bg-[#07172B]/80 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#EAF7FF] hover:border-[#00DFFF]"
                >
                  <Instagram className="h-4 w-4 text-[#00DFFF]" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </GlassCard3D>

          {/* Right open for CrystalBreak3D (desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:min-h-[380px]" />
        </div>
      </div>
    </section>
  );
}
