# Arjun Chouhan — Full Stack / MERN Developer Portfolio

Single-page developer portfolio for **Arjun Chouhan** (Full Stack / MERN Stack Developer with 5+ years of production experience), built with React, Vite, Framer Motion, and modern CSS.

**Live Deployment:** [https://arjun-chouhan.vercel.app/](https://arjun-chouhan.vercel.app/)

---

## Highlights & Features

- **Interactive Production Architecture Switcher:** Tabbed walkthrough in the hero section covering real production pipelines built at Kifwat India (*AI Novel-to-Comic Engine*, *NB Live WebRTC & PK Battles*, and *1KI Geospatial Search*).
- **Filterable Project Showcase + Native `<dialog>` Deep Dives:** Category filtering across 7 MERN/Next.js systems (*Novelbeat*, *NB Live*, *NB Ink*, *1KI Real Estate*, *FluxGrid*, *Job Referral Portal*, *1Swis*) with accessible top-layer modal breakdowns and an expandable panel for 5 enterprise PHP/Laravel/CodeIgniter platforms.
- **Searchable Technical Matrix:** Real-time client-side skill highlighter across 7 engineering domains (Frontend, Backend & Real-Time, AI & Media Pipelines, Databases & Caching, Cloud & DevOps, Testing & Security, Integrations & Auth).
- **System-Aware Light & Dark Theme:** Uses `<meta name="color-scheme" content="light dark">`, CSS `light-dark()` tokens, an inline FOUC-prevention script, and a two-state header toggle backed by `localStorage`.
- **Accessible Motion & Forms:** Respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`), uses native landmarks/skip links/focus-visible indicators, and includes an accessible contact form with blur/submit validation and `mailto:` + clipboard fallback.
- **Direct Resume Download:** Serves [`Arjun_Chouhan_MERN_Developer.pdf`](public/Arjun_Chouhan_MERN_Developer.pdf) directly from `public/`.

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
│   ├── Arjun_Chouhan_MERN_Developer.pdf
│   └── favicon.svg
└── src/
    ├── App.jsx                 # Section IntersectionObserver & MotionConfig wrapper
    ├── main.jsx                # Entry point
    ├── data/
    │   └── portfolioData.js    # Resume-backed profile, blueprints, projects, experience & skills
    ├── styles/
    │   ├── tokens.css          # Adaptive light/dark design tokens
    │   └── global.css          # Layered reset, layout, components & native dialog styles
    └── components/
        ├── Header.jsx          # Sticky nav, scroll progress bar, theme toggle & mobile drawer
        ├── Hero.jsx            # Intro, CTAs & tabbed architecture blueprint showcase
        ├── ProofStrip.jsx      # 4-card production engineering summary
        ├── ProjectsSection.jsx # Filterable MERN grid & expandable PHP/Laravel section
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
- **Location:** Indore, India
