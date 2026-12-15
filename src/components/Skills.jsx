import { motion } from 'framer-motion';
import { Code, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/techStack';
import GlassCard3D from './ui/GlassCard3D';

const CATEGORY_ICONS = {
  languages: Code,
  areas: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="pointer-events-none relative py-14 sm:py-20 lg:min-h-screen flex items-center lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="pointer-events-auto lg:col-span-6 space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#EAF7FF]">
                Programming &amp; Technical Areas
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {SKILL_CATEGORIES.map((category, idx) => {
                const Icon = CATEGORY_ICONS[category.id] || Code;
                return (
                  <GlassCard3D
                    key={category.id}
                    delay={idx * 0.08}
                    tiltIntensity={7}
                    className="rounded-2xl p-4 sm:p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[#00DFFF]" />
                        <h3 className="font-display text-base font-bold text-[#EAF7FF]">
                          {category.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-xl border border-[#00BFFF]/35 bg-[#07172B]/80 px-3 py-1.5 text-xs sm:text-sm font-medium text-[#EAF7FF] hover:border-[#00DFFF] transition-colors"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </GlassCard3D>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-6 lg:min-h-[380px]" />
        </div>
      </div>
    </section>
  );
}
