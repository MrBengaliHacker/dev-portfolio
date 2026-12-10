import { useState } from 'react';
import { Terminal, ArrowDownRight, Send, FileText } from 'lucide-react';
import ThreeBadge from './ThreeBadge';
import GitHubIcon from './GitHubIcon';

const QUICK_PILLS = ['TypeScript', 'Node.js', 'PostgreSQL', 'React', 'C++17', 'Linux'];

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-300 text-slate-950 brutal-pill font-mono text-xs font-bold">
          <Terminal className="w-3.5 h-3.5" />
          <span>Kolkata, India · Full-Stack &amp; Backend Engineer</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-tight leading-[1.06]">
          Building resilient{' '}
          <span className="inline-block px-2.5 py-0.5 bg-amber-300 text-slate-950 border-2 border-slate-900 rounded-xl shadow-[3px_3px_0px_#18201D] -rotate-1">
            backend APIs
          </span>{' '}
          &amp; clean web systems.
        </h1>

        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-xl leading-relaxed">
          Hi, I’m <strong className="font-bold text-slate-950 dark:text-white">Ritam Mondal</strong> — a 3rd-year Computer Science student building full-stack web applications, REST APIs, and open-source contributions with <strong className="font-semibold text-slate-900 dark:text-slate-100">Node.js, TypeScript, React, and PostgreSQL</strong>.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          <a
            href="#work"
            className="brutal-btn px-5 py-3 rounded-xl bg-amber-300 text-slate-950 font-bold text-sm inline-flex items-center gap-2"
          >
            <span>View Selected Work</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="brutal-btn px-5 py-3 rounded-xl bg-[#F3EFE4] dark:bg-slate-800 font-bold text-sm inline-flex items-center gap-2"
          >
            <span>Get in Touch</span>
            <Send className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/MrBengaliHacker"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub (@MrBengaliHacker)"
            className="brutal-btn p-3 rounded-xl bg-sky-300 text-slate-950 inline-flex items-center justify-center"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>

          <a
            href="/Ritam_Mondal_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume PDF"
            title="View 1-Page Resume (PDF)"
            className="brutal-btn px-3.5 py-3 rounded-xl bg-emerald-300 text-slate-950 font-mono font-bold text-xs inline-flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="relative w-full max-w-sm brutal-card rounded-2xl p-5 rotate-[1.5deg] hover:rotate-0 transition-transform duration-300 animate-float-slow">
          <div className="absolute -top-3.5 right-4 px-3 py-0.5 rounded-full bg-amber-300 text-slate-950 brutal-pill font-mono text-[11px] font-bold">
            @MrBengaliHacker
          </div>

          <div className="flex items-center gap-3.5 pb-4 border-b-2 border-slate-900/10 dark:border-white/10">
            <div className="w-14 h-14 rounded-xl bg-[#E2DDD0] dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 overflow-hidden shrink-0">
              {!imgError ? (
                <img
                  src="/avatar.jpg"
                  alt="Ritam Mondal"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ThreeBadge shape="icosahedron" color={0x34d399} title="Drag to spin 3D Icosahedron" />
              )}
            </div>
            <div>
              <h2 className="font-display font-extrabold text-lg leading-tight">Ritam Mondal</h2>
              <p className="font-mono text-xs text-slate-600 dark:text-slate-400">B.Tech CSE · 3rd Year</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-4">
            <div className="p-2.5 rounded-xl bg-amber-300 text-slate-950 border-2 border-slate-900 text-center">
              <div className="font-display font-bold text-xl leading-none">100+</div>
              <div className="font-mono text-[10px] font-bold mt-1">Day Streak</div>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-300 text-slate-950 border-2 border-slate-900 text-center">
              <div className="font-display font-bold text-xl leading-none">90+</div>
              <div className="font-mono text-[10px] font-bold mt-1">C++ DSA</div>
            </div>
            <div className="p-2.5 rounded-xl bg-sky-300 text-slate-950 border-2 border-slate-900 text-center">
              <div className="font-display font-bold text-xl leading-none">3+</div>
              <div className="font-mono text-[10px] font-bold mt-1">Deployed Apps</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_PILLS.map((pill) => (
              <span
                key={pill}
                className="px-2.5 py-0.5 rounded-md bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 font-mono text-[11px] font-semibold"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}