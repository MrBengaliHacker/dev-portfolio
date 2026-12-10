import { MARQUEE_SKILLS } from '../data/skills';

export default function SkillMarquee() {
  return (
    <div className="-mx-4 sm:-mx-6 py-3 bg-amber-300 text-slate-950 border-y-2 border-slate-900 -rotate-1 overflow-hidden shadow-[0_4px_0px_#18201D]">
      <div className="animate-marquee font-mono text-xs sm:text-sm font-bold tracking-wide uppercase">
        {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, i) => (
          <span key={i} className="mx-4">
            ★ {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
