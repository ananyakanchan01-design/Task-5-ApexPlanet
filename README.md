# ApexPlanet Data Analytics Internship Portfolio — Ananya Kanchan

> **“FROM RAW DATA TO REAL DECISIONS.”**

An interactive, 3D-enhanced Data Intelligence & Portfolio web application showcasing my complete **Data Analytics Internship** journey at **ApexPlanet Software Pvt. Ltd.**—connecting data cleaning, SQL exploratory analysis, interactive Looker Studio dashboarding, RFM segmentation, and statistical storytelling into one unified platform.

**Live Portfolio (GitHub Pages):** `https://ananyakanchan01-design.github.io/Task-5-ApexPlanet/`

---

## Internship Tasks Covered

| Task | Stage | Repository | Core Focus & Key Finding |
| :--- | :--- | :--- | :--- |
| **Task 1** | Data Foundation | [task-1-apex-planet](https://github.com/ananyakanchan01-design/task-1-apex-planet) | Data profiling (`1,000 × 12` → `1,000 × 16`), 33 missing cells resolved, 0 duplicates/formula errors, 19 IQR outliers flagged (`> ₹4,38,707.26`) |
| **Task 2** | Exploratory Discovery | [Task-2-ApexPlanet-EDA-Business-Intelligence](https://github.com/ananyakanchan01-design/Task-2-ApexPlanet-EDA-Business-Intelligence) | Univariate/multivariate EDA, SQLite star-schema (`7` SQL queries), correlations (`Unit_Price` `r = 0.68`, `Quantity` `r = 0.65`, `Age` `r = 0.00`) |
| **Task 3** | Business Intelligence | [ApexPlanet-Task3-Deep-Dive-Analysis](https://github.com/ananyakanchan01-design/ApexPlanet-Task3-Deep-Dive-Analysis) | RFM segmentation across `947` customers (`5.49%` repeat rate; `222` High-Value accounts = `50.32%` revenue) + [Live Looker Studio Dashboard](https://datastudio.google.com/reporting/eab0ebe3-7920-4fed-ad2c-56a3fe3f7f61) |
| **Task 4** | Data Storytelling | [Task-4-Apex-Planet](https://github.com/ananyakanchan01-design/Task-4-Apex-Planet) | *"The Business Health Check"* 12-slide executive deck, AOV audit (`₹1,40,523.63` per 992 unique orders), Welch’s t-test (`t = 0.6826`, `p = 0.495011`) |

---

## Key Verified Business Metrics

- **Total Revenue:** `₹13,93,99,439.65` (`₹13.94 Cr`)
- **Total Orders:** `992` unique `Order_ID`s across `1,000` transaction records
- **Unique Customers:** `947` (`52` repeat buyers • `5.49%` repeat rate)
- **Average Order Value:** `₹1,40,523.63` (audited against `992` orders; `₹1,39,399.44` per `1,000` records)
- **Top Category & Product:** `Electronics` (`₹5.08 Cr`, `36.43%`) • `Laptop` (`₹2.54 Cr`) & `Mobile` (`₹2.53 Cr`)
- **Top City:** `Patna` (`₹1.93 Cr` across `135` records)

---

## Interactive Features & Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **3D & Motion:** Three.js / React Three Fiber (neural-node & orbital data backdrop), Framer Motion (scroll reveals, parallax portrait portal, animated KPI counters, `prefers-reduced-motion` support)
- **Data Visualization:** Recharts (interactive Business Question & RFM explorers, monthly revenue trajectory) + high-resolution chart exports from Python notebooks
- **Interactive Modules:**
  - **The Data Intelligence Lab:** 6-stage analytical pipeline, interactive Recharts query console, RFM explorer, and clearly labeled conceptual cleaning sandbox
  - **Live Looker Studio Hub:** Embedded interactive Looker Studio report (`Executive Overview` & `Customer Insights` static PDF/PNG fallbacks included)
  - **12-Slide Presentation Viewer:** Flip through all 12 slides of *"The Business Health Check"* with speaker notes and direct `.pptx` download
  - **Dedicated Task Deep-Dive Pages (`/#/tasks/task-1` – `task-4`):** Full methodology, expandable Python/SQL code blocks, verified outputs, and zoomable chart gallery

---

## Project Structure

```text
Task-5-ApexPlanet/
├── .github/workflows/deploy.yml   # GitHub Actions Pages deployment
├── public/assets/                 # Verified portrait GIF, notebook PNGs, Looker Studio PDFs, Task 4 PPTX
├── src/
│   ├── components/                # HeroScene3D, HeroSection, AboutAndCapabilities, JourneyAndProjects,
│   │                              # DataIntelligenceLab, DashboardAndPerformance, StorytellingAndFooter
│   ├── data/portfolioData.ts      # Structured, verified metrics, SQL, slides & case studies
│   ├── pages/                     # HomePage & ProjectDetailPage
│   └── utils/assets.ts            # Base-aware asset paths & INR formatters
├── index.html
├── tailwind.config.js
└── vite.config.ts                 # Configured with base: '/Task-5-ApexPlanet/'
```

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/Task-5-ApexPlanet/` in your browser.

To test the production build locally:

```bash
npm run build
npm run preview
```

---

## Deployment to GitHub Pages

1. Push to the `main` branch:
   ```bash
   git add .
   git commit -m "Deploy ApexPlanet Data Analytics Internship Portfolio"
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Alternatively, publish directly to the `gh-pages` branch using `npm run deploy`.

---

## Author & Contact

**Ananya Harish Kanchan**
Data Analyst | Business Intelligence | Data Science Enthusiast
B.E. Information Technology, Thakur College of Engineering & Technology (2024–2028) • **CGPA: 9.72**
Mumbai, Maharashtra, India

- **Email:** [ananyakanchan01@gmail.com](mailto:ananyakanchan01@gmail.com)
- **LinkedIn:** [linkedin.com/in/ananya-kanchan](https://www.linkedin.com/in/ananya-kanchan/)
- **GitHub:** [github.com/ananyakanchan01-design](https://github.com/ananyakanchan01-design)
