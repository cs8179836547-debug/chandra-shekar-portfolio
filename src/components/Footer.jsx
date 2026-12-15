import { ArrowUp, Hexagon } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#00BFFF]/20 bg-[#030914]/92 backdrop-blur-xl py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-5 text-xs text-[#A9C4DA]">
        <div className="flex items-center gap-3 text-center md:text-left">
          <Hexagon className="h-4 w-4 text-[#00DFFF] shrink-0" />
          <div>
            <p className="font-display text-sm font-semibold text-[#EAF7FF]">
              {PROFILE.footer.name}
            </p>
            <p className="text-[11px] text-[#80DFFF]">{PROFILE.footer.tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono-code text-[11px]">
          <a href="#home" className="hover:text-[#00DFFF] transition-colors">
            Home
          </a>
          <a href="#projects" className="hover:text-[#00DFFF] transition-colors">
            Projects
          </a>
          <a href="#about" className="hover:text-[#00DFFF] transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-[#00DFFF] transition-colors">
            Skills
          </a>
          <a href="#cipherflux" className="hover:text-[#00DFFF] transition-colors">
            CipherFlux
          </a>
          <a href="#contact" className="hover:text-[#00DFFF] transition-colors">
            Contact
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#00BFFF]/40 bg-[#07172B]/80 text-[#00DFFF] hover:border-[#00DFFF]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
