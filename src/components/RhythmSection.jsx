import { GitPullRequest, Flame, Cpu } from 'lucide-react';
import ThreeBadge from './ThreeBadge';

const CARDS = [
  {
    badge: 'Merged PR',
    badgeBg: 'bg-emerald-300',
    Icon: GitPullRequest,
    title: 'quickdrawjs/quickdraw',
    desc: 'Authored and merged PR #6 (feat(core): add built-in cloud shape), implementing Bézier cloud geometry, hit-testing, and toolbar integration.',
    leftMeta: 'PR #6 Merged',
    rightMeta: 'View PR ↗',
    rightHref: 'https://github.com/quickdrawjs/quickdraw/pull/6',
    rightColor: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    badge: 'Algorithms & DSA',
    badgeBg: 'bg-amber-300',
    Icon: Flame,
    title: '100+ Day LeetCode Streak',
    desc: 'Earned both the 100-Day and 50-Day consistency badges with 90+ documented C++17 solutions across Arrays, Strings, Linked Lists, and Binary Search.',
    leftMeta: 'C++17 & STL',
    rightMeta: '90+ Solutions ↗',
    rightHref: 'https://github.com/MrBengaliHacker/LeetCodeVault',
    rightColor: 'text-amber-700 dark:text-amber-300',
  },
  {
    badge: 'Education',
    badgeBg: 'bg-sky-300',
    Icon: Cpu,
    title: 'B.Tech in CSE (2024–2028)',
    desc: '3rd-year Computer Science undergrad at Techno Bengal Institute of Technology studying Operating Systems, Compiler Design, DBMS, and Data Structures & Algorithms.',
    leftMeta: 'Kolkata, IN',
    rightMeta: 'CSE · 5th Sem',
    rightColor: 'text-sky-700 dark:text-sky-300',
  },
];

export default function RhythmSection() {
  return (
    <section id="rhythm" className="min-h-[calc(100vh-8rem)] flex flex-col justify-center space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 brutal-card rounded-2xl overflow-hidden shrink-0">
            <ThreeBadge shape="dodecahedron" color={0x34d399} title="Drag to spin 3D Dodecahedron" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              03 // Track Record
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-0.5">
              Open Source &amp; Velocity
            </h2>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-300 text-slate-950 brutal-pill font-mono text-xs font-bold">
          Active Contributor
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CARDS.map(({ badge, badgeBg, Icon, title, desc, leftMeta, rightMeta, rightHref, rightColor }) => (
          <div
            key={title}
            className="brutal-card brutal-card-hover rounded-2xl p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-md ${badgeBg} text-slate-950 border border-slate-900 font-mono text-[11px] font-bold`}
                >
                  {badge}
                </span>
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-xl">{title}</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{desc}</p>
            </div>
            <div className="pt-2.5 border-t-2 border-slate-900/10 dark:border-white/10 flex items-center justify-between font-mono text-xs font-bold">
              <span>{leftMeta}</span>
              {rightHref ? (
                <a
                  href={rightHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rightColor} underline underline-offset-2`}
                >
                  {rightMeta}
                </a>
              ) : (
                <span className={rightColor}>{rightMeta}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}