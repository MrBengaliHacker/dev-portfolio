import { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'hero', href: '#hero', label: 'Home' },
  { id: 'work', href: '#work', label: 'Projects' },
  { id: 'stack', href: '#stack', label: 'Stack' },
  { id: 'rhythm', href: '#rhythm', label: 'Open Source' },
  { id: 'activity', href: '#activity', label: 'Activity' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export default function Navbar({ onNotify }) {
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    onNotify?.(next ? 'Deep twilight mode enabled' : 'Sage-sand wave mode enabled');
  };

  return (
    <header className="sticky top-4 z-40 px-4">
      <nav className="max-w-5xl mx-auto brutal-card rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-amber-300 text-slate-950 border-2 border-slate-900 font-display font-bold text-sm flex items-center justify-center shadow-[2px_2px_0px_#18201D]">
            RM
          </span>
          <span className="font-display font-bold text-base tracking-tight">Ritam Mondal</span>
        </a>

        <div className="hidden md:flex items-center gap-2 text-sm font-semibold">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-amber-300 text-slate-950 border border-slate-900 font-bold'
                    : 'hover:text-emerald-700 dark:hover:text-emerald-300'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-300/90 text-slate-950 brutal-pill font-mono text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-slate-950 animate-pulse" />
            Open to Internships
          </span>

          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="brutal-btn w-9 h-9 rounded-xl bg-[#E2DDD0] dark:bg-slate-800 flex items-center justify-center"
          >
            {dark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Mobile Menu"
            className="md:hidden brutal-btn w-9 h-9 rounded-xl bg-[#F3EFE4] dark:bg-slate-800 flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 brutal-card rounded-2xl p-4 flex flex-col gap-2 text-sm font-semibold">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 px-2.5 rounded-lg hover:bg-amber-300/40"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
