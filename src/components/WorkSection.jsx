import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import ThreeBadge from './ThreeBadge';
import ProjectModal from './ProjectModal';

export default function WorkSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 brutal-card rounded-2xl overflow-hidden shrink-0">
            <ThreeBadge shape="torusKnot" color={0xfacc15} title="Drag to spin 3D Torus Knot" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              01 // Featured Systems
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-0.5">
              Major Work
            </h2>
          </div>
        </div>
        <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
          Hover preview for kinetic wave · Click card for architecture
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelected(project)}
            className="group cursor-pointer brutal-card brutal-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-52 border-b-2 border-slate-900 dark:border-slate-200 bg-[#E2DDD0] dark:bg-slate-800 p-5 flex flex-col justify-between overflow-hidden">
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-md ${project.badgeBg} text-slate-950 border border-slate-900 font-mono text-[11px] font-bold`}
                >
                  {project.badge}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#F3EFE4] dark:bg-slate-900 border border-slate-900 dark:border-slate-200 font-mono text-[11px] font-bold">
                  {project.meta}
                </span>
              </div>

              <div className="relative z-10 my-auto flex items-center justify-center gap-2 font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-105">
                <span className="px-3 py-1.5 rounded-lg bg-[#F3EFE4] dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-200">
                  {project.nodes[0]}
                </span>
                <span>→</span>
                <span
                  className={`px-3 py-1.5 rounded-lg ${project.nodeHighlightBg} text-slate-950 border-2 border-slate-900`}
                >
                  {project.nodes[1]}
                </span>
                <span>→</span>
                <span className="px-3 py-1.5 rounded-lg bg-[#F3EFE4] dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-200">
                  {project.nodes[2]}
                </span>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <svg viewBox="0 0 600 240" preserveAspectRatio="none" className="w-full h-full">
                  <rect width="600" height="240" fill={project.waves.rect} fillOpacity="0.45" />
                  <path
                    d="M-20,170 C140,80 340,220 620,110 L620,250 L-20,250 Z"
                    fill={project.waves.path1}
                    fillOpacity="0.55"
                  />
                  <path
                    d="M-20,210 C200,140 420,240 620,165 L620,250 L-20,250 Z"
                    fill={project.waves.path2}
                    fillOpacity="0.65"
                  />
                </svg>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-bold text-2xl">{project.title}</h3>
                <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 font-mono text-[11px] font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
