import { useEffect } from 'react';
import { X, Github } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs p-4 flex items-center justify-center"
    >
      <div className="brutal-card rounded-2xl max-w-xl w-full p-6 sm:p-7 space-y-5 relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-300 text-slate-950 border border-slate-900 font-mono text-xs font-bold">
              {project.modalTag}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl mt-2">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="brutal-btn w-9 h-9 rounded-xl bg-[#E2DDD0] dark:bg-slate-800 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {project.modalDesc}
        </p>

        <div className="space-y-2">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Key Engineering Highlights
          </div>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t-2 border-slate-900/10 dark:border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {project.fullStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 font-mono text-[11px] font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn px-4 py-2 rounded-xl bg-amber-300 text-slate-950 font-mono text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            <span>View Repository</span>
          </a>
        </div>
      </div>
    </div>
  );
}
