import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import ThreeBadge from './ThreeBadge';
import ProjectModal from './ProjectModal';
import GitHubIcon from './GitHubIcon';

export default function WorkSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 brutal-card rounded-2xl overflow-hidden shrink-0">
            <ThreeBadge shape="torusKnot" color={0xfacc15} title="Drag to spin 3D Torus Knot" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              01 // Selected Projects
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-0.5">
              Projects
            </h2>
          </div>
        </div>
        <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
          Click a card to see details
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((proj) => (
          <article
            key={proj.id}
            onClick={() => setSelectedProject(proj)}
            className="group cursor-pointer brutal-card brutal-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-36 border-b-2 border-slate-900 dark:border-slate-200 bg-[#E2DDD0] dark:bg-slate-800 p-4 flex flex-col justify-between overflow-hidden">
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-md ${proj.badgeBg} text-slate-950 border border-slate-900 font-mono text-[11px] font-bold`}
                >
                  {proj.badge}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#F3EFE4] dark:bg-slate-900 border border-slate-900 dark:border-slate-200 font-mono text-[11px] font-bold">
                  {proj.metric}
                </span>
              </div>

              <div className="relative z-10 my-auto flex items-center justify-center gap-2 font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-105">
                <span className="px-2.5 py-1 rounded-lg bg-[#F3EFE4] dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-200">
                  {proj.flow[0]}
                </span>
                <span>→</span>
                <span className={`px-2.5 py-1 rounded-lg ${proj.flowAccent} text-slate-950 border-2 border-slate-900`}>
                  {proj.flow[1]}
                </span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F3EFE4] dark:bg-slate-900 border-2 border-slate-900 dark:border-slate-200">
                  {proj.flow[2]}
                </span>
              </div>

              <div className="absolute inset-0 opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <svg viewBox="0 0 600 240" preserveAspectRatio="none" className="w-full h-full">
                  <rect width="600" height="240" fill={proj.waveBg} fillOpacity="0.45" />
                  <path
                    d="M-20,170 C140,80 340,220 620,110 L620,250 L-20,250 Z"
                    fill={proj.waveBack}
                    fillOpacity="0.55"
                  />
                  <path
                    d="M-20,210 C200,140 420,240 620,165 L620,250 L-20,250 Z"
                    fill={proj.waveFront}
                    fillOpacity="0.65"
                  />
                </svg>
              </div>
            </div>

            <div className="p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-bold text-2xl">{proj.title}</h3>
                <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{proj.summary}</p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 font-mono text-[11px] font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-2 py-0.5 rounded-md bg-amber-300 text-slate-950 border border-slate-900 font-mono text-xs font-bold inline-flex items-center gap-1 hover:bg-amber-400 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live ↗</span>
                    </a>
                  )}

                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono text-xs font-bold inline-flex items-center gap-1 underline underline-offset-2 text-emerald-700 dark:text-emerald-300"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>{proj.codeLabel || 'Code ↗'}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}