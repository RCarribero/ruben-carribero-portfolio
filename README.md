# Rubén Carribero — Portfolio

[![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE?logo=astro&logoColor=fff)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=fff)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript_Strict-3178C6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=fff)](https://ruben-carribero-portfolio.vercel.app)
[![Licence](https://img.shields.io/badge/Licence-MIT-yellow)](LICENSE)

Bilingual (es/en) professional portfolio built with **Astro 7.x**, **Tailwind CSS v4** and **TypeScript** (strict mode).

🔗 **Live site:** [ruben-carribero-portfolio.vercel.app](https://ruben-carribero-portfolio.vercel.app)

---

## ✨ Features

- 🌐 **Bilingual** — Spanish (default) and English, with locale-prefixed routes (`/es/`, `/en/`)
- 🌓 **Dark/Light mode** — Toggle with `localStorage` persistence
- 📱 **Fully responsive** — Mobile-first, adaptive navigation
- ♿ **Accessible** — Semantic HTML and ARIA attributes
- 🚀 **Static Site Generation** — Pre-rendered HTML for maximum performance
- 📄 **SEO optimized** — Meta tags, Open Graph, sitemap, robots.txt
- 📬 **Contact form** — Functional via Formspree, with confirmation page
- 📎 **CV download** — Direct PDF download
- 🧪 **Verification history** — Dated results are documented below

---

## 🛠️ Stack

| Technology | Purpose |
|---|---|
| **Astro 7.x** | Static site generator & routing |
| **Tailwind CSS v4** | Utility-first styling with `@theme inline` |
| **TypeScript (strict)** | Type safety |
| **pnpm** | Package manager (required) |
| **Vitest** | Unit testing |
| **Astro i18n** | Internationalization (native) |
| **Vercel** | Deployment & hosting |
| **Formspree** | Contact form backend |

---

## 🚀 Quick start

```bash
# Install dependencies
pnpm install

# Development server (hot reload)
pnpm dev

# Production build
pnpm build

# Preview production build locally
pnpm preview

# Run tests
pnpm test

# Type checking
pnpm astro check
```

---

## 📁 Project structure

```
src/
├── components/          # Reusable Astro components
│   ├── layout/         # Header, Footer, PageLayout
│   ├── sections/       # Page sections (Hero, Projects, Contact, etc.)
│   └── ui/             # ThemeToggle, LangSwitcher
├── data/               # Content data (JSON + Zod validation)
│   ├── index.ts        # Data loader & schema validator
│   ├── schemas.ts      # Zod schemas
│   └── json/           # Content files (projects, experience, skills, education)
├── i18n/               # Translation files (es.json, en.json) + helper
├── layouts/            # BaseLayout, PageLayout
├── pages/              # Routes
│   ├── es/             # Spanish pages
│   └── en/             # English pages
└── styles/             # Global CSS with Tailwind + theme variables
```

---

## 🌍 i18n

- **Default locale:** `es` (Spanish)
- **Secondary locale:** `en` (English)
- All routes prefixed: `/es/...`, `/en/...`
- Root `/` redirects to `/es/`
- Translation keys organized by namespace: `common.*`, `nav.*`, `home.*`, etc.
- Interpolation support: `t(lang, 'footer.rights', { year })`
- Raw data access via `getRaw()` for arrays and complex structures

---

## 🎨 Design system

- **Dark-first** — Site loads in dark mode by default
- **Primary color:** `#171717` (near-black)
- **Typography:** Geist/Inter (via Stitch MCP)
- **Roundness:** `rounded-lg`, `rounded-2xl` for cards
- **Source of truth:** Google Stitch MCP design system & mockups

---

## 🧪 Verification history

The following results are historical measurements recorded on **2026-06-27**. They have not been rerun against the current repository state:

- Vitest: **30 tests passed**.
- Lighthouse: **100 accessibility**, **100 best practices**, **100 SEO**, **66 performance**.

Run the checks against the current checkout before treating these numbers as current results.

---

## 🚢 Deployment

The site is deployed on **Vercel** with automatic builds from the main branch.

```bash
vercel --prod
```

---

## 📄 License

MIT © Rubén Carribero

---

*Built with precision.*
