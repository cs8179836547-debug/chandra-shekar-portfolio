import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hexagon, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'cipherflux', label: 'CipherFlux', href: '#cipherflux' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollMid = window.scrollY + window.innerHeight * 0.38;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollMid) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030914]/88 backdrop-blur-xl border-b border-[#00BFFF]/25'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-18"
      >
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#EAF7FF] focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00DFFF]/50 bg-[#07172B]/80 text-[#00DFFF] shadow-[0_0_18px_rgba(0,223,255,0.22)]">
            <Hexagon className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-wider">
            {PROFILE.monogram}
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-[#00BFFF]/30 bg-[#07172B]/70 px-2.5 py-1.5 backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#00DFFF]'
                      : 'text-[#A9C4DA] hover:text-[#EAF7FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kgs-nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#00BFFF]/45 bg-[#087BDB]/25"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="rounded-full border border-[#00DFFF]/70 bg-gradient-to-r from-[#087BDB] to-[#00DFFF] px-5 py-2 text-xs font-semibold tracking-wide text-[#030914] shadow-[0_0_24px_rgba(0,223,255,0.35)] transition-all hover:brightness-110"
          >
            Contact Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#00BFFF]/40 bg-[#07172B]/80 p-2 text-[#EAF7FF]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-b border-[#00BFFF]/25 bg-[#030914]/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#00BFFF]/45 bg-[#087BDB]/25 text-[#00DFFF]'
                          : 'text-[#A9C4DA] hover:bg-[#07172B] hover:text-[#EAF7FF]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
