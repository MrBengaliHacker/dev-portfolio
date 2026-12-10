import { useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';

export default function Navbar({ onNotify }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    onNotify?.(isDark ? 'Deep twilight mode enabled' : 'Sage-sand wave mode enabled');
  };

  return (
    <header className="sticky top-4 z-40 px-4">
      <nav className="max-w-5xl mx-auto brutal-card rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-amber-300 text-slate-950 border-2 border-slate-900 font-display font-bold text-sm flex items-center justify-center shadow-[2px_2px_0px_#18201D]">
            RM
          </span>
          <span className="font-display font-bold text-base tracking-tight">Ritam Mondal</span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <a href="#work" className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">Work</a>
          <a href="#stack" className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">Stack</a>
          <a href="#rhythm" className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">Open Source</a>
          <a href="#activity" className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">Activity</a>
          <a href="#contact" className="hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-300/90 text-slate-950 brutal-pill font-mono text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-slate-950 animate-pulse"></span>
            Open to Internships
          </span>

          <button onClick={toggleTheme} aria-label="Toggle Theme" className="brutal-btn w-9 h-9 rounded-xl bg-[#E2DDD0] dark:bg-slate-800 flex items-center justify-center">
            <Moon className="w-4 h-4 dark:hidden" />
            <Sun className="w-4 h-4 hidden dark:block text-amber-300" />
          </button>

          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu" className="md:hidden brutal-btn w-9 h-9 rounded-xl bg-[#F3EFE4] dark:bg-slate-800 flex items-center justify-center">
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 brutal-card rounded-2xl p-4 flex flex-col gap-3 text-sm font-semibold">
          <a href="#work" onClick={() => setMobileOpen(false)} className="py-1.5 px-2 rounded-lg hover:bg-amber-300/40">Major Work</a>
          <a href="#stack" onClick={() => setMobileOpen(false)} className="py-1.5 px-2 rounded-lg hover:bg-amber-300/40">Tech Stack</a>
          <a href="#rhythm" onClick={() => setMobileOpen(false)} className="py-1.5 px-2 rounded-lg hover:bg-amber-300/40">Open Source &amp; Velocity</a>
          <a href="#activity" onClick={() => setMobileOpen(false)} className="py-1.5 px-2 rounded-lg hover:bg-amber-300/40">Coding Activity</a>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="py-1.5 px-2 rounded-lg hover:bg-amber-300/40">Contact</a>
        </div>
      )}
    </header>
  );
}
