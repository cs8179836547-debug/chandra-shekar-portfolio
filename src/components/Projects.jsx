import { motion } from 'framer-motion';
import { ShieldPlus, GraduationCap, BrainCircuit, Mic } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import GlassCard3D from './ui/GlassCard3D';

const PROJECT_ICONS = {
  resqlink: ShieldPlus,
  gkce: GraduationCap,
  svanexa: BrainCircuit,
  atlyera: Mic,
};

export default function Projects({ activeProjectIndex, onSelectProject }) {
  return (
    <section
      id="projects"
      className="pointer-events-none relative min-h-screen flex flex-col justify-center py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="pointer-events-auto lg:col-span-3 space-y-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00BFFF]/45 bg-[#07172B]/80 px-3.5 py-1 font-mono-code text-xs text-[#80DFFF]">
              Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#EAF7FF] leading-tight">
              Selected Projects
            </h2>
            <p className="text-sm text-[#A9C4DA] leading-relaxed">
              Practical builds across emergency response, campus automation, and AI applications.
            </p>
          </motion.div>

          <div className="pointer-events-auto lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {PROJECTS.map((project, idx) => {
              const Icon = PROJECT_ICONS[project.visualType] || BrainCircuit;
              const isActive = activeProjectIndex === idx;

              return (
                <GlassCard3D
                  key={project.id}
                  as="article"
                  delay={idx * 0.08}
                  tiltIntensity={8}
                  onMouseEnter={() => onSelectProject(idx)}
                  className={`rounded-3xl p-5 flex flex-col justify-between transition-colors duration-300 ${
                    isActive ? 'border-[#00DFFF] shadow-[0_0_38px_rgba(0,223,255,0.22)]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00BFFF]/45 bg-[#0A1D35]/85 text-[#00DFFF] shadow-[0_0_24px_rgba(0,223,255,0.2)]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono-code text-xs text-[#80DFFF]">
                        {project.index}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#EAF7FF]">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#A9C4DA] leading-relaxed">
                      {project.description}
                    </p>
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
