import { Code2, Server, Layout, Wrench } from 'lucide-react';
import { STACK_CATEGORIES } from '../data/skills';
import ThreeBadge from './ThreeBadge';

const ICON_MAP = {
  code: Code2,
  server: Server,
  layout: Layout,
  wrench: Wrench,
};

export default function StackSection() {
  return (
    <section id="stack" className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 brutal-card rounded-2xl overflow-hidden shrink-0">
            <ThreeBadge shape="box" color={0xa3e635} title="Drag to spin 3D Cube" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              02 // Core Skills
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-0.5">
              Tech Stack
            </h2>
          </div>
        </div>
        <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
          Languages, frameworks, and tools I build with
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {STACK_CATEGORIES.map(({ label, badgeBg, iconName, items }) => {
          const Icon = ICON_MAP[iconName] || Code2;
          return (
            <div key={label} className="brutal-card brutal-card-hover rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-md ${badgeBg} text-slate-950 border border-slate-900 font-mono text-[11px] font-bold`}
                >
                  {label}
                </span>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 font-mono text-xs font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
