# Arjun Chouhan — Full Stack / MERN Developer Portfolio

Single-page developer portfolio for **Arjun Chouhan** (Full Stack / MERN Stack Developer with 5+ years of production experience), built with React, Vite, Framer Motion, and modern CSS.

**Live Deployment:** [https://arjun-chouhan.vercel.app/](https://arjun-chouhan.vercel.app/)

---

## Highlights & Features

- **Interactive Production Architecture Switcher:** Tabbed walkthrough in the hero section covering real production pipelines built at Kifwat India (*AI Novel-to-Comic Engine*, *NB Live WebRTC & PK Battles*, and *KI Real Estate Geospatial Search*).
- **Filterable Project Showcase + Native `<dialog>` Deep Dives:** Category filtering across 7 production systems (*Novelbeat*, *NB Live*, *NB Ink*, *KI Real Estate*, *FluxGrid*, *Job Referral Portal*, *1Swis*) and 5 open-source GitHub projects (*rove-commerce-ops*, *warehouse-picking-service*, *chat-backend*, *morning-ops-dashboard*, *content-analysis*). Each modal shows the summary, my role, features, challenges solved and the full stack, with live-demo and GitHub links. An expandable panel lists 5 enterprise PHP/Laravel/CodeIgniter platforms.
- **Searchable Technical Matrix:** Real-time client-side skill highlighter across 7 engineering domains (Frontend, Backend & Real-Time, AI & Media Pipelines, Databases & Caching, Cloud & DevOps, Testing & Security, Integrations & Auth).
- **System-Aware Light & Dark Theme:** Uses `<meta name="color-scheme" content="light dark">`, CSS `light-dark()` tokens, an inline FOUC-prevention script, and a two-state header toggle backed by `localStorage`.
- **Accessible Motion & Forms:** Respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`), uses native landmarks/skip links/focus-visible indicators, and includes an accessible contact form with blur/submit validation and `mailto:` + clipboard fallback.
- **Auto-Updating Work Status:** [`src/data/status.js`](src/data/status.js) switches the site on **1 Jan 2027, 00:00 IST** (visitor's clock): the status pill and contact text change from "Serving Notice Period – Immediate Joiner" to "Immediate Joiner – Available Now", Kifwat's dates change from "Jun 2023 – Present" to "Jun 2023 – Dec 2026", and the resume download switches PDFs. No redeploy needed.
- **Direct Resume Download:** Serves the v4 resume from `public/`: [`Arjun_Chouhan_MERN_Developer.pdf`](public/Arjun_Chouhan_MERN_Developer.pdf) until 31 Dec 2026, then [`Arjun_Chouhan_MERN_Developer-Jan.pdf`](public/Arjun_Chouhan_MERN_Developer-Jan.pdf).

---

## Tech Stack

- **UI & Rendering:** React 19, Vite 6
- **Animations & Icons:** Framer Motion 12, Lucide React
- **Styling:** Layered CSS (`tokens.css` + `global.css`) with CSS custom properties, `light-dark()`, and `@media (forced-colors: active)` support
- **Hosting:** Vercel (`vercel.json` SPA rewrites + immutable asset cache headers)

---

## Project Structure

```text
├── index.html                  # Document head, FOUC color-scheme script, Google Fonts
├── vercel.json                 # Vite build & SPA rewrite configuration
├── public/
│   ├── Arjun_Chouhan_MERN_Developer.pdf      # v4 resume (until 31 Dec 2026)
│   ├── Arjun_Chouhan_MERN_Developer-Jan.pdf  # v4 resume (from 1 Jan 2027)
│   └── favicon.svg
└── src/
    ├── App.jsx                 # Section IntersectionObserver & MotionConfig wrapper
    ├── main.jsx                # Entry point
    ├── data/
    │   ├── portfolioData.js    # Resume-backed profile, blueprints, projects, open-source, experience & skills
    │   └── status.js           # Date-based work status (switches on 1 Jan 2027 IST)
    ├── styles/
    │   ├── tokens.css          # Adaptive light/dark design tokens
    │   └── global.css          # Layered reset, layout, components & native dialog styles
    └── components/
        ├── Header.jsx          # Sticky nav, scroll progress bar, theme toggle & mobile drawer
        ├── Hero.jsx            # Intro, CTAs & tabbed architecture blueprint showcase
        ├── ProofStrip.jsx      # 4-card production engineering summary
        ├── ProjectsSection.jsx # Filterable project grid (work + open source) & expandable PHP/Laravel section
        ├── ProjectDialog.jsx   # Native <dialog> case-study modal
        ├── ExperienceSection.jsx # Career timeline, education & certifications
        ├── SkillsSection.jsx   # Live-searchable technical skill matrix
        ├── ContactSection.jsx  # Direct contact cards & accessible inquiry form
        └── Footer.jsx          # Footer links & back-to-top anchor
```

---

## Local Development

```bash
npm install
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

The production bundle is output to `dist/` and automatically deployed on Vercel via `vercel.json`.

---

## Contact

- **Email:** [arjunchouhan9354@gmail.com](mailto:arjunchouhan9354@gmail.com)
- **LinkedIn:** [linkedin.com/in/er-arjun-chouhan](https://www.linkedin.com/in/er-arjun-chouhan)
- **GitHub:** [github.com/arjunchouhan9354](https://github.com/arjunchouhan9354)
- **Location:** Indore, India
