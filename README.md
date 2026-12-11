<div align="center">

  <h1>Ritam Mondal — Developer Portfolio</h1>

  <p>
    A Neo-brutalist, component-grid developer portfolio showcasing backend APIs, full-stack web applications, open-source contributions, and live WakaTime telemetry.
  </p>

  <img src="./public/banner.png" alt="Ritam Mondal — Neo-Brutalist Developer Portfolio Banner" width="100%" />

  <br />
  <br />

  <p>
    <a href="https://dev-portfolio-hazel-gamma.vercel.app/">
      <img src="https://img.shields.io/badge/Live_Demo-Vercel-FACC15?style=for-the-badge&logo=vercel&logoColor=FACC15&labelColor=0F172A" alt="Live Demo" />
    </a>
    &nbsp;&nbsp;
    <img src="https://img.shields.io/badge/React-19-7DD3FC?style=for-the-badge&logo=react&logoColor=7DD3FC&labelColor=0F172A" alt="React" />
    &nbsp;&nbsp;
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-6EE7B7?style=for-the-badge&logo=tailwindcss&logoColor=6EE7B7&labelColor=0F172A" alt="Tailwind CSS" />
    &nbsp;&nbsp;
    <img src="https://img.shields.io/badge/Vite-Bundler-FDE047?style=for-the-badge&logo=vite&logoColor=FDE047&labelColor=0F172A" alt="Vite" />
    &nbsp;&nbsp;
    <a href="./LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-F3EFE4?style=for-the-badge&labelColor=0F172A" alt="MIT License" />
    </a>
  </p>
</div>

---

## Why Use This Template?

Most developer portfolios are heavy, cluttered, or locked behind complex CMS setups. This repository is built as a **zero-backend, single-page React template** that anyone can fork, customize, and deploy to Vercel or Netlify in under 10 minutes:

- **Clean Neo-Brutalist Design System:** High-contrast borders, offset drop shadows, tactile buttons, and instant Light/Dark mode toggling.
- **Data-Driven Architecture:** Projects, tech stack pills, open-source milestones, and contact endpoints are cleanly separated so you only edit a handful of config files—no rewriting layout components.
- **Real Integrations Out of the Box:** Pre-wired for **WakaTime** live coding stats, **Web3Forms** serverless contact submissions, and **Three.js** interactive 3D geometric badges.

---

## Overview

1. **Hero & Identity (`#home`)** — Instant overview, interactive 3D geometric badge, quick stats (`100+ Day Streak`, `90+ C++ DSA`, `3+ Deployed Apps`), and one-click PDF resume access.
2. **Selected Work (`#projects`)** — Curated project cards with live deployment links, source repositories, and detailed architecture modals (**Akshar**, **SubCore**, **ResumeLens**, and **LeetCodeVault**).
3. **Core Skills (`#stack`)** — Categorized `2×2` grid covering **Languages**, **Backend & DB**, **Frontend & UI**, and **Tools & Cloud**.
4. **Open Source & Velocity (`#rhythm`)** — Verified open-source pull request history (`quickdrawjs/quickdraw` PR #6), DSA consistency milestones, and B.Tech CSE academic profile.
5. **WakaTime Telemetry (`#activity`)** — Live client-side WakaTime feed displaying all-time logged hours, top programming languages, peak focus day, and editor workflow.
6. **Direct Contact (`#contact`)** — One-click email copy, direct GitHub and LinkedIn links, and an async contact form powered by **Web3Forms**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & Styling** | React, Tailwind CSS, Custom Neo-Brutalist CSS Tokens, Lucide Icons |
| **Interactive Badges** | Three.js (Interactive draggable 3D polyhedra) |
| **Live Integrations** | WakaTime Public JSON Telemetry API, Web3Forms REST Endpoint |
| **Build & Deployment** | Vite, Git, GitHub, Vercel |

---

## Getting Started Locally

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**

### Installation & Development

```bash
# 1. Fork or clone the repository
git clone https://github.com/MrBengaliHacker/dev-portfolio.git
cd dev-portfolio

# 2. Install dependencies
npm install

# 3. Start the local Vite dev server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Build Your Own (Customization Guide)

Want to use this portfolio for yourself? Fork the repo and update your personal details in the exact files listed below:

| What to Change | Exact File Path | What to Update |
| :--- | :--- | :--- |
| **Page Title & Favicon** | `index.html` | Replace `<title>` and meta description with your own name and role. |
| **Navbar Brand & Status** | `src/components/Navbar.jsx` | Update the `RM` monogram, your name, and the `Open to Internships` status pill. |
| **Hero Bio, Stats & Resume** | `src/components/Hero.jsx` & `public/` | Swap `public/Ritam_Mondal_Resume.pdf` with your own CV PDF, and update your location, headline, quick-stat cards, and GitHub URL in `Hero.jsx`. |
| **Projects & Modals** | `src/data/projects.js` | Replace the project entries with your own repositories, live demo URLs, tech tags, and architecture highlights. |
| **Tech Stack & Icons** | `src/data/skills.js` | Add or remove languages, frameworks, and tools across the 4 skill categories. |
| **Open Source & Education** | `src/components/RhythmSection.jsx` | Update the `CARDS` array with your own merged PRs, coding achievements, and degree details. |
| **WakaTime Live Telemetry** | `src/components/WakaTimeSection.jsx` | Generate public JSON share URLs from **WakaTime → Settings → Share** (`Coding Activity` & `Languages`) and replace `ACTIVITY_URL`, `LANGUAGES_URL`, and `FALLBACK_STATS`. |
| **Contact Form & Socials** | `src/components/ContactSection.jsx` | Replace `EMAIL`, `LINKEDIN_URL`, GitHub URL, and `WEB3FORMS_KEY` (get a free access key at [web3forms.com](https://web3forms.com/)). |
| **Footer Credits** | `src/components/Footer.jsx` | Update the copyright name, handle, and city at the bottom of the page. |

### Deploy in 1 Click
Push your customized repository to GitHub, import it into **[Vercel](https://vercel.com/)** (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`), and click **Deploy**.

---

## Project Structure

```text
dev-portfolio/
├── public/
│   ├── banner.jpg                  # Repository social & README banner
│   └── Ritam_Mondal_Resume.pdf     # Direct downloadable/viewable CV
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Floating pill navbar + Light/Dark theme toggle
│   │   ├── Hero.jsx                # Intro, CTA buttons, and profile summary card
│   │   ├── WorkSection.jsx         # Featured projects grid
│   │   ├── ProjectModal.jsx        # Detailed architecture & feature modal
│   │   ├── StackSection.jsx        # 2x2 categorized skills layout
│   │   ├── RhythmSection.jsx       # Open-source PRs, DSA streak & education
│   │   ├── WakaTimeSection.jsx     # Live coding activity & language bars
│   │   ├── ContactSection.jsx      # Web3Forms async contact form & social links
│   │   ├── Footer.jsx              # Minimal footer
│   │   ├── ThreeBadge.jsx          # Interactive 3D wireframe/solid geometry badge
│   │   └── GitHubIcon.jsx          # Custom SVG brand icon
│   ├── data/
│   │   ├── projects.js             # Project metadata, tech tags & modal details
│   │   └── skills.js               # Skill categories and icon URLs
│   ├── App.jsx                     # Section layout, theme state & toast notifications
│   └── index.css                   # Neo-brutalist utility classes & theme variables
├── index.html
└── LICENSE
```

---

## Contact

- **Live Portfolio:** [dev-portfolio-hazel-gamma.vercel.app](https://dev-portfolio-hazel-gamma.vercel.app/)
- **GitHub:** [@MrBengaliHacker](https://github.com/MrBengaliHacker)
- **LinkedIn:** [Ritam Mondal](https://www.linkedin.com/in/ritam-mondal-677944322)
- **Email:** `ritammondal700144@gmail.com`

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

- **Free to use & customize:** Feel free to fork this template, modify the design, and deploy it as your own portfolio.
- **Attribution:** Please keep the original copyright notice and `LICENSE` file in your repository. A link back to this repo or a star is always appreciated!