import { useState } from 'react';
import { Copy, Mail, Send } from 'lucide-react';
import ThreeBadge from './ThreeBadge';
import GitHubIcon from './GitHubIcon';

const EMAIL = 'ritammondal700144@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/ritam-mondal-677944322';
const INTERESTS = ['Backend APIs', 'Full-Stack TS/MERN', 'Remote Internship'];

function LinkedInIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ContactSection({ onNotify }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      onNotify?.('Copied ritammondal700144@gmail.com!');
    } catch {
      onNotify?.(EMAIL);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`,
          _template: 'table',
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      onNotify?.('Message sent! Thanks for reaching out.');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Recruiter'}`);
      const body = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
      window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, '_blank');
      onNotify?.(`Opening mail client for ${EMAIL}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="brutal-card rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      <div className="lg:col-span-5 space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 brutal-card rounded-2xl overflow-hidden shrink-0">
            <ThreeBadge shape="torus" color={0xfacc15} title="Drag to spin 3D Torus" />
          </div>
          <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-300 text-slate-950 border border-slate-900 font-mono text-xs font-bold">
            05 // Get In Touch
          </span>
        </div>

        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight">
          Let’s build something reliable.
        </h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Seeking paid, remote Backend or Full-Stack engineering internships. Reach out directly or send a quick note below.
        </p>

        <div className="flex flex-wrap gap-1.5">
          {INTERESTS.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md bg-[#E2DDD0] dark:bg-slate-800 border border-slate-900/30 dark:border-white/20 font-mono text-[11px] font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="brutal-btn px-4 py-2 rounded-xl bg-amber-300 text-slate-950 font-mono text-xs font-bold inline-flex items-center gap-2"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Email</span>
          </button>

          <a
            href={`mailto:${EMAIL}`}
            className="brutal-btn px-4 py-2 rounded-xl bg-sky-300 text-slate-950 font-mono text-xs font-bold inline-flex items-center gap-2"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{EMAIL}</span>
          </a>

          <a
            href="https://github.com/MrBengaliHacker"
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn px-3.5 py-2 rounded-xl bg-[#F3EFE4] dark:bg-slate-800 font-mono text-xs font-bold inline-flex items-center gap-2"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn px-3.5 py-2 rounded-xl bg-[#F3EFE4] dark:bg-slate-800 font-mono text-xs font-bold inline-flex items-center gap-2"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-4 py-2.5 rounded-xl bg-[#E8E3D7] dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full px-4 py-2.5 rounded-xl bg-[#E8E3D7] dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        <textarea
          rows="4"
          name="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your team, role, or project..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#E8E3D7] dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={sending}
            className="brutal-btn px-6 py-2.5 rounded-xl bg-emerald-300 text-slate-950 font-bold text-sm inline-flex items-center gap-2 disabled:opacity-60"
          >
            <span>{sending ? 'Sending...' : 'Send Message'}</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </section>
  );
}