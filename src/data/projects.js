export const PROJECTS = [
  {
    id: 'akshar',
    badge: '01 · MERN Platform',
    badgeBg: 'bg-amber-300',
    meta: '104 Commits',
    nodes: ['React Client', 'JWT + RBAC', 'MongoDB'],
    nodeHighlightBg: 'bg-amber-300',
    title: 'Akshar',
    summary:
      'Full-stack MERN publishing platform featuring refresh-token rotation, HTTP-only cookie sessions, and granular Role-Based Access Control.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    modalTag: '01 · Full-Stack MERN Publishing',
    modalDesc:
      'Production blogging and editorial publishing platform engineered across 100+ commits and deployed on Vercel & Render.',
    bullets: [
      'Implemented dual-token JWT authentication with automatic refresh-token rotation and HTTP-only cookies.',
      'Built granular Role-Based Access Control (RBAC) separating Reader, Author, and Admin workflows.',
      'Structured Mongoose schemas with indexed slug lookups and paginated feed queries.',
    ],
    fullStack: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'RBAC'],
    url: 'https://github.com/MrBengaliHacker',
    waves: {
      rect: '#FDE68A',
      path1: '#34D399',
      path2: '#FBBF24',
    },
  },
  {
    id: 'subcore',
    badge: '02 · REST Engine',
    badgeBg: 'bg-sky-300',
    meta: 'PostgreSQL',
    nodes: ['Cron Worker', 'Supabase PG', 'SMTP Alert'],
    nodeHighlightBg: 'bg-sky-300',
    title: 'SubCore',
    summary:
      'Subscription-tracking REST API with deterministic billing-cycle calculation, idempotent renewal alerts, and PostgreSQL indexing.',
    stack: ['Node.js', 'PostgreSQL', 'Supabase', 'REST API'],
    modalTag: '02 · Subscription REST API',
    modalDesc:
      'Backend REST engine built with Node.js, Express, and PostgreSQL (Supabase) to track recurring subscriptions and prevent missed renewals.',
    bullets: [
      'Engineered deterministic billing-cycle date calculation handling variable month lengths and leap years.',
      'Built automated reminder pipelines dispatching timely transactional email notifications prior to renewal.',
      'Designed normalized PostgreSQL tables with row-level security and clean REST error contracts.',
    ],
    fullStack: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'REST'],
    url: 'https://github.com/MrBengaliHacker',
    waves: {
      rect: '#BAE6FD',
      path1: '#38BDF8',
      path2: '#34D399',
    },
  },
  {
    id: 'resumelens',
    badge: '03 · Serverless AI',
    badgeBg: 'bg-emerald-300',
    meta: 'Puter.js',
    nodes: ['PDF Parser', 'Puter.js AI', 'ATS Score'],
    nodeHighlightBg: 'bg-emerald-300',
    title: 'ResumeLens',
    summary:
      'Zero-backend AI resume analyzer powered by Puter.js delivering instant ATS keyword diagnostics and actionable bullet rewrites.',
    stack: ['React', 'Puter.js', 'Tailwind CSS'],
    modalTag: '03 · Serverless AI Diagnostics',
    modalDesc:
      'Client-side AI resume evaluation app leveraging Puter.js for serverless LLM inference without backend API key exposure.',
    bullets: [
      'Extracts structured resume sections directly in the browser for instant ATS compatibility scoring.',
      'Generates role-specific keyword gap analyses and quantified bullet-point improvements.',
      'Zero-latency static architecture with clean responsive typography.',
    ],
    fullStack: ['React', 'Puter.js', 'Tailwind CSS', 'JavaScript'],
    url: 'https://github.com/MrBengaliHacker',
    waves: {
      rect: '#A7F3D0',
      path1: '#34D399',
      path2: '#FDE047',
    },
  },
  {
    id: 'leetcodevault',
    badge: '04 · C++17 & STL',
    badgeBg: 'bg-lime-300',
    meta: 'PATTERNS.md',
    nodes: ['90+ Solutions', 'O(N log N)', '100d Badge'],
    nodeHighlightBg: 'bg-lime-300',
    title: 'LeetCodeVault',
    summary:
      'Structured C++17 Data Structures & Algorithms archive indexed by reusable algorithmic patterns with complexity proofs.',
    stack: ['C++17', 'STL', 'Binary Search'],
    modalTag: '04 · C++17 Algorithms Archive',
    modalDesc:
      'Open repository of 90+ documented C++17 solutions organized by algorithmic patterns rather than arbitrary problem numbers.',
    bullets: [
      'Indexed by PATTERNS.md covering Sliding Window, Two Pointers, Binary Search on Answer, and Linked Lists.',
      'Includes explicit time & space complexity annotations and edge-case notes in every source file.',
      'Backed by a 100+ day problem-solving streak on LeetCode.',
    ],
    fullStack: ['C++17', 'STL', 'Algorithms', 'Data Structures'],
    url: 'https://github.com/MrBengaliHacker',
    waves: {
      rect: '#D9F99D',
      path1: '#A3E635',
      path2: '#38BDF8',
    },
  },
];
