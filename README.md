# Keval Shah — Portfolio

A fast, accessible developer portfolio built with **React + TypeScript + Tailwind CSS v4** and **Motion** for Apple-style scroll animations.

## Tech
- Vite 6 + React 18 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Motion (`motion/react`) for scroll-scrubbed reveals, spotlight cards, and a scroll-progress bar
- Geist / Geist Mono typography

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
```

## Build
```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

## Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm i -g vercel
vercel           # follow prompts, link to your account
vercel --prod    # promote to production
```

### Option B — GitHub + Vercel git integration
```bash
git init
git add -A
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/keval718/portfolio.git
git push -u origin main
```
Then in the Vercel dashboard: **Add New → Project → Import** the repo.
Vercel auto-detects Vite. Every future `git push` redeploys automatically.

## Editing content
All resume content lives in **`src/data/content.ts`** — update text there and
the whole site updates. No component edits needed for copy changes.
