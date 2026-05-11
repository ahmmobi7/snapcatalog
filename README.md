# SnapCatalog Landing Page

3D scroll-triggered landing page built with React + Framer Motion + Tailwind CSS.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (opens at http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
snapcatalog-landing/
├── App.jsx              ← Complete single-file React component (all logic + UI)
├── index.html           ← Vite HTML entry
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx         ← React root mount
    └── index.css        ← Tailwind directives
```

## Tech Stack

| Library        | Version  | Purpose                                   |
|----------------|----------|-------------------------------------------|
| React          | 18.3     | UI framework                              |
| Framer Motion  | 11       | Scroll-driven animations, springs, layout |
| Tailwind CSS   | 3.4      | Utility styling                           |
| Vite           | 5.3      | Dev server + bundler                      |

## Scroll Stages

| Progress     | Stage                                              |
|--------------|----------------------------------------------------|
| 0 → 25%      | **Stage 1** — WhatsApp Import (green accent)       |
| 25% → 50%    | **Stage 2** — One-Tap Sync (blue accent + 360° flip)|
| 50% → 75%    | **Stage 3** — Customer View (phone → browser morph)|
| 75% → 100%   | **Stage 4** — Order Dashboard (purple + glow CTA)  |

## Deployment

```bash
# Vercel (recommended — one command)
npx vercel

# Netlify drag-and-drop
npm run build
# drag the dist/ folder to app.netlify.com/drop
```

## Contact

Email: snapcatalog@outlook.com
