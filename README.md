# Tarun PVS — Personal Portfolio Website

A clean, fast, and thoughtfully structured personal portfolio built for [The Odin Project's Building Your Personal Website](https://www.theodinproject.com/lessons/node-path-getting-hired-building-your-personal-website) lesson—designed to let real full-stack engineering work speak for itself without unnecessary visual bloat.

---

## Why I Built This

After building database-backed applications across The Odin Project's Full-Stack JavaScript path (`OdinBook`, `Vibe`, `NovaDrive`, `Waldoverse`, `Members Only`, and `Resume Studio`), I wanted a single, distraction-free home where hiring managers, engineers, and collaborators can:

1. **Scan my core stack and best projects in under 30 seconds** without fighting heavy animations or gimmicks.
2. **Inspect engineering depth on demand** via each project's *Engineering Deep Dive* drawer (database models, security choices, WebSocket architecture, and automated test coverage).
3. **Verify credentials and contact me effortlessly** with a dual Obsidian Dark / Editorial Light theme, an interactive `⌘K` command palette, a mini developer terminal, and a print-ready resume view.

---

## Key Features

- **Curated & Filterable Project Showcase:** Filter projects by `All`, `Full-Stack`, `Real-Time`, or `Frontend`, with instant links to GitHub repositories and live Render deployments.
- **Engineering Deep Dive Modals:** Concise cards up front; click *Engineering Deep Dive* on any project to inspect *Why I Built It*, *Architecture & Implementation*, and *Reliability & Testing*.
- **Signature `⌘K` / `Ctrl+K` Command Palette:** Keyboard-first navigation to jump across sections, open any project deep dive, toggle themes, copy email, or print a PDF summary.
- **Interactive Mini-Terminal:** Run `whoami`, `stack`, `projects`, `certs`, `contact`, or `help` right inside the hero card.
- **Obsidian Dark & Light Theme Toggle:** Persists preference in `localStorage` with high-contrast typography (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Print / Save PDF Support:** Dedicated `@media print` rules turn the portfolio into a clean, readable resume snapshot via `Ctrl+P` / `⌘P` or the Print button, alongside a link to [Resume Studio](https://react-resume-studio.onrender.com).

---

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Testing:** Node.js built-in test runner (`node --test`)

---

## Running Locally

### For Non-Technical Visitors (Quick Preview)

If you just want to run this website on your computer:

1. Download and install **Node.js** (version 20 or newer) from [nodejs.org](https://nodejs.org/).
2. Open your computer's **Terminal** (Mac/Linux) or **Command Prompt / PowerShell** (Windows).
3. Navigate into this project folder:
   ```bash
   cd personal-website
   ```
4. Install the required packages (one-time step):
   ```bash
   npm install
   ```
5. Start the website:
   ```bash
   npm run dev
   ```
6. Look for the web address printed in your terminal (usually `http://localhost:5173`) and open it in your browser.

---

### For Developers (Technical Setup & Verification)

```bash
# 1. Clone or navigate to the project
cd personal-website

# 2. Install dependencies
npm install

# 3. Run data & integrity tests
npm test

# 4. Start development server with HMR
npm run dev

# 5. Create an optimized production build (outputs to dist/)
npm run build

# 6. Preview the production bundle locally
npm run preview
```

---

## Customizing Project Links

All profile details, project summaries, live URLs, and deep-dive notes live in [`src/data/portfolioData.js`](src/data/portfolioData.js). Whenever you deploy a new project to Render or push a repository to GitHub, update its `liveUrl` or `repoUrl` in that single file.

---

## Deploying to Production

Because the app compiles to static assets in `dist/`, it deploys cleanly on any static host:

- **Vercel / Netlify:** Connect the repository, set build command to `npm run build`, and output directory to `dist`.
- **Render (Static Site):** Build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** Set `base` in `vite.config.js` if deploying to a subpath repository, then publish `dist/`.
# portfolio
