import { useState } from 'react';
import { Copy, Mail, Send } from 'lucide-react';
import ThreeBadge from './ThreeBadge';
import GitHubIcon from './GitHubIcon';

const EMAIL = 'ritammondal700144@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/ritam-mondal-677944322';
const WEB3FORMS_KEY = '09980aae-20c3-472b-b33c-5e8d65600966';
const INTERESTS = ['Backend APIs', 'Full-Stack TS/MERN', 'Remote Internship'];

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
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
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error('Submission failed');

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