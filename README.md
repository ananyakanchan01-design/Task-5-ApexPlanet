# Ananya Kanchan — Elite Data Analyst Portfolio (ApexPlanet Task 5)

**Theme:** *FROM RAW DATA TO REAL DECISIONS.*

Interactive Data Intelligence Portfolio built with **React, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, Recharts, and Lucide React**.

---

## Features & Architecture

- **Cinematic 3D Hero (`HeroSection` + `HeroScene3D`):** Monumental editorial layout with Three.js orbital data rings & neural particles, mouse-driven parallax, and replaceable portrait container (`public/assets/portrait/ananya-portrait.jpg`).
- **About & 5-Pillar Capability Grid:** Education (`B.E. Information Technology, TCET 2024–2028, CGPA 9.72`), ApexPlanet internship overview, and core analytical disciplines.
- **4-Stage Analytics Journey & Case Study Pages (`/projects/task-1` to `/projects/task-4`):** Full technical deep-dives with expandable Python/SQL code blocks, verified outputs, and zoomable matplotlib/Seaborn visualizations extracted from all 4 internship repositories.
- **The Data Intelligence Lab:** Interactive workflow stream (`RAW DATA → CLEANING → EXPLORATION → ANALYSIS → DASHBOARD → DECISIONS`), interactive business question charts, RFM segment explorer, and clearly labeled conceptual cleaning sandbox.
- **Live Looker Studio Dashboard Hub:** Interactive Looker Studio embed (`eab0ebe3-7920-4fed-ad2c-56a3fe3f7f61`) alongside static `Executive_Overview` and `Customer_Insights` PDF/PNG previews.
- **Executive Performance & 12-Slide Presentation Viewer:** Animated KPI cards (`₹13,93,99,439.65`, `992` Orders, `947` Customers, `₹1,40,523.63` AOV), Welch’s t-test statistical validation (`p = 0.495011`), interactive 12-slide deck viewer, and downloadable `.pptx`.

---

## Local Development

```bash
npm install
npm run dev
```

Open the URL printed by Vite (with `base: '/Task-5-ApexPlanet/'`, dev serves at `http://localhost:5173/Task-5-ApexPlanet/`).

---

## Production Build & GitHub Pages Deployment

`vite.config.ts` is pre-configured with `base: '/Task-5-ApexPlanet/'` and `HashRouter` routing so all assets and `/#/projects/task-1`–`task-4` routes work cleanly on GitHub Pages.

### Option 1: Automatic GitHub Actions Deployment (Recommended)
1. Push this repository to `main` on GitHub (`https://github.com/ananyakanchan01-design/Task-5-ApexPlanet`).
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically build and publish `dist/` to `https://ananyakanchan01-design.github.io/Task-5-ApexPlanet/`.

### Option 2: Manual `gh-pages` Branch Deployment
```bash
npm run build
npm run deploy
```
Then set **Settings → Pages → Branch** to `gh-pages` (`/ (root)`).

---

## Optional Asset Replacement

- **Animated Hero Portrait:** Replace `public/assets/portrait/ananya-portrait.jpg` (or swap the `<img>` in `src/components/HeroSection.tsx` for a `<video>`/`<img>` GIF while preserving container aspect ratio).
- **Task 1 Screenshots:** Drop `dataset_overview.png`, `missing_values.png`, and `cleaned_dataset.png` into `public/assets/task1/` and reference them in `src/data/portfolioData.ts` (`task-1` `charts`).
