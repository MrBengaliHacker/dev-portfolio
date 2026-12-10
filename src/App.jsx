import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import SkillMarquee from './components/SkillMarquee';
import StackSection from './components/StackSection';
import RhythmSection from './components/RhythmSection';
import WakaTimeSection from './components/WakaTimeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [toast, setToast] = useState('');

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="w-full h-full opacity-55 dark:opacity-20">
          <path d="M-100,260 C320,140 620,420 1540,210 L1540,900 L-100,900 Z" fill="#D8E3DC" />
          <path d="M-100,520 C440,660 920,380 1540,560 L1540,900 L-100,900 Z" fill="#E3DEC9" />
          <path d="M-100,740 C380,650 1020,830 1540,710 L1540,900 L-100,900 Z" fill="#D3E0E2" />
        </svg>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 brutal-card rounded-xl px-4 py-2.5 bg-amber-300 text-slate-950 font-mono text-xs font-bold">
          {toast}
        </div>
      )}

      <Navbar onNotify={triggerToast} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 space-y-24">
        <Hero />
        <WorkSection />
        <SkillMarquee />
        <StackSection />
        <RhythmSection />
        <WakaTimeSection />
        <ContactSection onNotify={triggerToast} />
      </main>

      <Footer />
    </div>
  );
}
