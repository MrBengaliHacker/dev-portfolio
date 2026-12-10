export const PROJECTS = [
  {
    id: 'akshar',
    badge: '01 · MERN Platform',
    badgeBg: 'bg-amber-300',
    metric: 'Full-Stack',
    flow: ['React Client', 'JWT + RBAC', 'MongoDB'],
    flowAccent: 'bg-amber-300',
    title: 'Akshar',
    summary:
      'Full-stack MERN publishing platform featuring refresh-token rotation, HTTP-only cookie sessions, and granular Role-Based Access Control.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    waveBg: '#FDE68A',
    waveBack: '#34D399',
    waveFront: '#FBBF24',
    tag: '01 · Full-Stack MERN Publishing',
    problem:
      'Multi-user publishing apps need secure session persistence and strict author/admin permissions without exposing long-lived tokens to XSS.',
    decision:
      'Paired 15-minute access tokens with HTTP-only refresh-token rotation, MongoDB TTL session cleanup, DOMPurify sanitization, and interactive Swagger UI docs.',
    bullets: [
      'Problem: Multi-user blogging platforms need secure session persistence and role isolation without exposing tokens in localStorage.',
      'Key Engineering Decision: Implemented 15-minute JWT access tokens with HTTP-only refresh-token rotation, MongoDB TTL cleanup, and DOMPurify input sanitization.',
      'Production Extras: Integrated Google Gemini draft summarization with daily usage quotas and interactive Swagger API documentation.',
    ],
    liveUrl: 'https://akshar-blog-platform.vercel.app',
    url: 'https://github.com/MrBengaliHacker/akshar-blog-platform',
  },
  {
    id: 'subcore',
    badge: '02 · REST Engine',
    badgeBg: 'bg-sky-300',
    metric: 'PostgreSQL',
    flow: ['Cron Worker', 'Supabase PG', 'SMTP Alert'],
    flowAccent: 'bg-sky-300',
    title: 'SubCore',
    summary:
      'Subscription-tracking REST API with deterministic billing-cycle calculation, automated renewal reminders, and PostgreSQL indexing.',
    stack: ['Node.js', 'PostgreSQL', 'Supabase', 'REST API'],
    waveBg: '#BAE6FD',
    waveBack: '#38BDF8',
    waveFront: '#34D399',
    tag: '02 · Subscription REST API',
    problem:
      'Recurring digital subscriptions silently auto-renew when billing dates drift across uneven month lengths and manual tracking fails.',
    decision:
      'Modeled normalized PostgreSQL tables on Supabase with strict foreign-key constraints and event-driven Upstash Workflow + Nodemailer alert pipelines.',
    bullets: [
      'Problem: Recurring subscriptions silently auto-renew when billing cycles drift across variable month lengths and leap years.',
      'Key Engineering Decision: Designed normalized PostgreSQL schemas on Supabase with strict foreign keys, Arcjet rate-limiting, and Upstash Workflow + Nodemailer alerts.',
      'Security & Auth: Protected multi-tenant billing endpoints with dual-token JWT authentication and centralized error handling.',
    ],
    codeLabel: 'API Docs ↗',
    url: 'https://github.com/MrBengaliHacker/subscription-tracker',
  },
  {
    id: 'resumelens',
    badge: '03 · Serverless AI',
    badgeBg: 'bg-emerald-300',
    metric: 'Zero-Backend',
    flow: ['PDF Parser', 'Puter.js AI', 'ATS Score'],
    flowAccent: 'bg-emerald-300',
    title: 'ResumeLens',
    summary:
      'Zero-backend AI resume analyzer powered by Puter.js delivering instant ATS keyword diagnostics and actionable bullet rewrites.',
    stack: ['React', 'Puter.js', 'Tailwind CSS', 'TypeScript'],
    waveBg: '#A7F3D0',
    waveBack: '#34D399',
    waveFront: '#FDE047',
    tag: '03 · Serverless AI Diagnostics',
    problem:
      'Job seekers need instant ATS feedback without uploading sensitive resumes to third-party servers or exposing LLM API keys on the client.',
    decision:
      'Combined client-side PDF.js canvas rendering with Puter.js serverless Claude Sonnet inference and Zustand 5 failure-recovery state.',
    bullets: [
      'Problem: Applicants want instant ATS resume scoring without uploading private PDFs to a backend or exposing API keys.',
      'Key Engineering Decision: Built an in-browser PDF.js parser paired with Puter.js serverless Claude Sonnet prompts and Zustand 5 state persistence.',
      'Actionable Output: Generates structured ATS match scores, keyword gap diagnostics, and tailored bullet-point rewrites.',
    ],
    liveUrl: 'https://resumelens-tau.vercel.app',
    url: 'https://github.com/MrBengaliHacker/resumelens',
  },
  {
    id: 'leetcodevault',
    badge: '04 · C++17 & STL',
    badgeBg: 'bg-lime-300',
    metric: 'PATTERNS.md',
    flow: ['90+ Solutions', 'O(N log N)', '100d Badge'],
    flowAccent: 'bg-lime-300',
    title: 'LeetCodeVault',
    summary:
      'Structured C++17 Data Structures & Algorithms archive indexed by reusable algorithmic patterns with complexity notes.',
    stack: ['C++17', 'STL', 'Binary Search'],
    waveBg: '#D9F99D',
    waveBack: '#A3E635',
    waveFront: '#38BDF8',
    tag: '04 · C++17 Algorithms Archive',
    problem:
      'Solving random LeetCode problems without pattern grouping makes interview recall slow under time pressure.',
    decision:
      'Organized 90+ C++17 solutions around a central PATTERNS.md index with explicit time/space complexity and edge-case notes in every file.',
    bullets: [
      'Problem: Practicing isolated DSA problems without pattern classification hurts recall during timed coding interviews.',
      'Key Engineering Decision: Indexed 90+ C++17 solutions by reusable patterns (Sliding Window, Two Pointers, Binary Search, Linked Lists) in PATTERNS.md.',
      'Consistency: Backed by both the LeetCode 100-Day and 50-Day consistency badges.',
    ],
    url: 'https://github.com/MrBengaliHacker/LeetCodeVault',
  },
];