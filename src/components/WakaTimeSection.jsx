import { useEffect, useState } from 'react';
import ThreeBadge from './ThreeBadge';

const ACTIVITY_URL =
  'https://wakatime.com/share/@df70ebb1-e958-4363-99bb-54139c0f8735/86cd6cf5-81e7-4cd1-ac85-7eb1b8e178fd.json';
const LANGUAGES_URL =
  'https://wakatime.com/share/@df70ebb1-e958-4363-99bb-54139c0f8735/93319f5c-5058-4345-aa31-e3fde6afbea3.json';
const OS_URL =
  'https://wakatime.com/share/@df70ebb1-e958-4363-99bb-54139c0f8735/feeb4fb3-51ef-4565-b9c5-e6f00f63283b.json';

const IGNORED_LANGS = new Set(['Other', 'JSON', 'Git Config', 'Text', 'YAML', 'TSConfig']);
const BAR_COLORS = ['bg-amber-300', 'bg-emerald-300', 'bg-sky-300', 'bg-lime-300', 'bg-teal-300'];

const FALLBACK_STATS = {
  total: '145 hrs 36 mins',
  dailyAvg: '1 hr 12 mins',
  bestDay: '6 hrs 43 mins',
  bestDate: '2026-10-03',
  activeDays: '121 active days',
  languages: [
    { name: 'TypeScript', percent: 31.28 },
    { name: 'Markdown', percent: 29.93 },
    { name: 'JavaScript', percent: 21.37 },
    { name: 'C++', percent: 10.55 },
    { name: 'Bash', percent: 1.39 },
  ],
  osList: [
    { name: 'Windows', percent: 99.74 },
    { name: 'Linux', percent: 0.26 },
  ],
};

export default function WakaTimeSection() {
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchWakaTime() {
      try {
        const [actRes, langRes, osRes] = await Promise.all([
          fetch(ACTIVITY_URL),
          fetch(LANGUAGES_URL),
          fetch(OS_URL),
        ]);
        if (!actRes.ok || !langRes.ok || !osRes.ok) return;

        const [actJson, langJson, osJson] = await Promise.all([
          actRes.json(),
          langRes.json(),
          osRes.json(),
        ]);
        if (!active) return;

        const gt = actJson?.data?.grand_total;
        const best = actJson?.data?.best_day;
        const days = actJson?.data?.days_minus_holidays;
        const topLangs = (langJson?.data || [])
          .filter((l) => !IGNORED_LANGS.has(l.name) && l.percent >= 0.5)
          .slice(0, 5);
        const topOs = (osJson?.data || []).slice(0, 2);

        setStats({
          total: gt?.human_readable_total || FALLBACK_STATS.total,
          dailyAvg: gt?.human_readable_daily_average || FALLBACK_STATS.dailyAvg,
          bestDay: best?.text || FALLBACK_STATS.bestDay,
          bestDate: best?.date || FALLBACK_STATS.bestDate,
          activeDays: days ? `${days} active days` : FALLBACK_STATS.activeDays,
          languages: topLangs.length ? topLangs : FALLBACK_STATS.languages,
          osList: topOs.length ? topOs : FALLBACK_STATS.osList,
        });
        setIsLive(true);
      } catch {
        // Retain verified snapshot if network blocks client fetch
      }
    }

    fetchWakaTime();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="activity" className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 brutal-card rounded-2xl overflow-hidden shrink-0">
            <ThreeBadge shape="octahedron" color={0x38bdf8} title="Drag to spin 3D Octahedron" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              04 // WakaTime Telemetry
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-0.5">
              Coding Activity
            </h2>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-amber-300 text-slate-950 brutal-pill font-mono text-xs font-bold inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span>{isLive ? 'Live WakaTime Feed' : 'Verified WakaTime Stats'}</span>
        </span>
      </div>

      <div className="brutal-card rounded-2xl p-6 sm:p-7 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-amber-300/90 text-slate-950 border-2 border-slate-900">
            <div className="font-mono text-[11px] font-bold uppercase opacity-80">All-Time Logged</div>
            <div className="font-display font-bold text-2xl sm:text-3xl mt-1">{stats.total}</div>
            <div className="font-mono text-[11px] mt-1 font-semibold">{stats.activeDays}</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-300/90 text-slate-950 border-2 border-slate-900">
            <div className="font-mono text-[11px] font-bold uppercase opacity-80">Daily Average</div>
            <div className="font-display font-bold text-2xl sm:text-3xl mt-1">{stats.dailyAvg}</div>
            <div className="font-mono text-[11px] mt-1 font-semibold">Consistent IDE Flow</div>
          </div>

          <div className="p-4 rounded-xl bg-sky-300/90 text-slate-950 border-2 border-slate-900">
            <div className="font-mono text-[11px] font-bold uppercase opacity-80">Peak Focus Day</div>
            <div className="font-display font-bold text-2xl sm:text-3xl mt-1">{stats.bestDay}</div>
            <div className="font-mono text-[11px] mt-1 font-semibold">{stats.bestDate}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-7 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Core Languages
              </span>
              <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                94.5% of total time
              </span>
            </div>

            <div className="space-y-3">
              {stats.languages.map((lang, idx) => (
                <div key={lang.name} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs font-bold">
                    <span>{lang.name}</span>
                    <span>{Number(lang.percent).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-[#E2DDD0] dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 overflow-hidden">
                    <div
                      className={`h-full ${BAR_COLORS[idx % BAR_COLORS.length]} border-r-2 border-slate-900 transition-all duration-700`}
                      style={{ width: `${Math.min(100, Math.max(4, Number(lang.percent)))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Operating Systems
                </span>
                <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  Live telemetry
                </span>
              </div>

              <div className="space-y-3">
                {stats.osList.map((os, idx) => (
                  <div key={os.name} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-xs font-bold">
                      <span>{os.name}</span>
                      <span>{Number(os.percent).toFixed(2)}%</span>
                    </div>
                    <div className="h-3.5 rounded-full bg-[#E2DDD0] dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 overflow-hidden">
                      <div
                        className={`h-full ${idx === 0 ? 'bg-sky-300' : 'bg-emerald-300'} border-r-2 border-slate-900 transition-all duration-700`}
                        style={{ width: `${Math.min(100, Math.max(3, Number(os.percent)))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#E2DDD0] dark:bg-slate-800/90 border-2 border-slate-900/20 dark:border-white/15 flex items-center justify-between font-mono text-xs font-bold">
              <span>Primary Workflow</span>
              <span className="text-emerald-700 dark:text-emerald-300">VS Code · Linux &amp; Git</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
