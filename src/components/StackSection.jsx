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
    <section id="stack" className="min-h-[calc(100vh-8rem)] flex flex-col justify-center space-y-8">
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

      {/* 2x2 Spacious Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STACK_CATEGORIES.map(({ label, subtitle, badgeBg, iconName, items }) => {
          const Icon = ICON_MAP[iconName] || Code2;
          return (
            <div
              key={label}
              className="brutal-card brutal-card-hover rounded-2xl p-6 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-lg ${badgeBg} text-slate-950 border-2 border-slate-900 font-mono text-xs font-bold shadow-[2px_2px_0px_#18201D]`}
                  >
                    {label}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="font-mono text-xs text-slate-600 dark:text-slate-400 pt-1">
                  {subtitle}
                </p>
              </div>

              {/* Skill Pills with Official Logos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {items.map(({ name, logo, invertDark }) => (
                  <div
                    key={name}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/35 dark:border-white/20 font-mono text-xs font-semibold hover:bg-[#F3EFE4] dark:hover:bg-slate-700 transition-colors"
                  >
                    <img
                      src={logo}
                      alt={`${name} logo`}
                      loading="lazy"
                      className={`w-4 h-4 shrink-0 object-contain ${invertDark ? 'dark:invert' : ''}`}
                    />
                    <span className="truncate">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}