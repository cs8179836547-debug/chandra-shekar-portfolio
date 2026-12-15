import { useState } from 'react';
import { Mail, Github, Instagram, ExternalLink, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/profile';
import GlassCard3D from './ui/GlassCard3D';

const ICONS = {
  github: Github,
  email: Mail,
  instagram: Instagram,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="pointer-events-none relative py-14 sm:py-20 lg:min-h-screen flex items-center lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="pointer-events-auto lg:col-span-6">
            <GlassCard3D tiltIntensity={5} className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-9">
              <div className="space-y-5 sm:space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#EAF7FF]">
                    {PROFILE.contact.heading}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#A9C4DA]">
                    {PROFILE.contact.supporting}
                  </p>
                </div>

                <div className="space-y-2.5 sm:space-y-3">
                  {PROFILE.contact.socials.map((link) => {
                    const Icon = ICONS[link.id] || Mail;
                    const isEmail = link.id === 'email';

                    return (
                      <div
                        key={link.id}
                        className="flex items-center justify-between gap-2.5 sm:gap-3 rounded-2xl border border-[#00BFFF]/35 bg-[#07172B]/75 px-3.5 py-3 sm:px-4 sm:py-3.5 hover:border-[#00DFFF] transition-colors"
                      >
                        <a
                          href={link.url}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noopener noreferrer'}
                          className="flex items-center gap-3 min-w-0 flex-1"
                        >
                          <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#00BFFF]/45 bg-[#0A1D35]/80 text-[#00DFFF] shrink-0">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#80DFFF]">
                              {link.label}
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[#EAF7FF] truncate">
                              {link.value}
                            </p>
                          </div>
                        </a>

                        {isEmail ? (
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Copy email address"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#00BFFF]/45 bg-[#0A1D35]/80 px-2.5 py-1.5 sm:px-3 font-mono-code text-[11px] sm:text-xs text-[#EAF7FF] hover:border-[#00DFFF] cursor-pointer shrink-0"
                          >
                            {copied ? <Check className="h-3.5 w-3.5 text-[#00DFFF]" /> : <Copy className="h-3.5 w-3.5" />}
                            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                          </button>
                        ) : (
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${link.label}`}
                            className="text-[#00DFFF] hover:text-[#EAF7FF] shrink-0"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </GlassCard3D>
          </div>

          <div className="hidden lg:block lg:col-span-6 lg:min-h-[380px]" />
        </div>
      </div>
    </section>
  );
}
