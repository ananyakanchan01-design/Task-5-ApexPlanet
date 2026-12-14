export interface ProjectChart {
  title: string;
  caption: string;
  imagePath: string;
}

export interface CodeSnippet {
  title: string;
  language: string;
  description: string;
  code: string;
  outputPreview?: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: 'task-1' | 'task-2' | 'task-3' | 'task-4';
  stageNumber: string;
  stageLabel: string;
  title: string;
  shortTitle: string;
  theme: string;
  tagline: string;
  summary: string;
  businessProblem: string;
  objective: string;
  dataset: {
    name: string;
    records: string;
    columns: string;
    dateRange: string;
    notes: string;
  };
  tools: string[];
  methodology: string[];
  keyFinding: string;
  heroMetric: {
    label: string;
    value: string;
    detail: string;
  };
  previewImage: string;
  githubUrl: string;
  colabUrl?: string;
  lookerUrl?: string;
  pptxPath?: string;
  charts: ProjectChart[];
  codeSnippets: CodeSnippet[];
  findings: string[];
  businessInterpretation: string;
  recommendations: string[];
  challenges: string[];
  learnings: string[];
}

export const PROFILE = {
  name: 'Ananya Harish Kanchan',
  displayName: 'ANANYA KANCHAN',
  roleHeadline: ['DATA ANALYST', 'BUSINESS INTELLIGENCE', 'DATA SCIENCE ENTHUSIAST'],
  theme: 'FROM RAW DATA TO REAL DECISIONS.',
  heroStatement: 'Turning Data Into Decisions.',
  heroSupport:
    'Explore my analytical journey through data preparation, exploratory analysis, business intelligence, interactive dashboards and data storytelling.',
  mainStatement:
    'I transform raw data into meaningful insights through analytical thinking, statistical investigation, interactive visualizations and business storytelling.',
  education: {
    degree: 'B.E. Information Technology',
    college: 'Thakur College of Engineering & Technology',
    years: '2024–2028',
    cgpa: '9.72',
    location: 'Mumbai, Maharashtra, India',
  },
  internship: {
    company: 'ApexPlanet Software Pvt. Ltd.',
    role: 'Data Analytics Intern',
    scope: '4 End-to-End Progressive Analytics Tasks',
  },
  interests: [
    'Data Analytics',
    'Data Science',
    'Business Intelligence',
    'Artificial Intelligence',
    'Machine Learning',
    'Problem Solving',
    'Technology and Innovation',
  ],
  contacts: {
    email: 'ananyakanchan01@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ananya-kanchan/',
    github: 'https://github.com/ananyakanchan01-design',
    location: 'Mumbai, Maharashtra, India',
  },
  lookerStudio: {
    reportUrl: 'https://datastudio.google.com/reporting/eab0ebe3-7920-4fed-ad2c-56a3fe3f7f61',
    embedUrl: 'https://datastudio.google.com/embed/reporting/eab0ebe3-7920-4fed-ad2c-56a3fe3f7f61/page/wu6EG',
    filters: ['Year', 'Category', 'City', 'Gender', 'Customer_Segment'],
  },
};

export const CAPABILITY_PILLARS = [
  {
    code: '01',
    title: 'Data Cleaning & Engineering',
    description:
      'Systematic profiling, median/categorical imputation, formula verification, IQR outlier flagging, and date feature extraction.',
  },
  {
    code: '02',
    title: 'Exploratory & Statistical Analysis',
    description:
      'Univariate distributions, correlation matrices, multivariate scatter/boxplots, and Welch’s two-sample hypothesis testing.',
  },
  {
    code: '03',
    title: 'SQL & Relational Modeling',
    description:
      'SQLite schema normalization into dimension & fact tables with multi-table JOINs, time-series aggregation, and KPI queries.',
  },
  {
    code: '04',
    title: 'Interactive BI Dashboarding',
    description:
      'RFM customer segmentation merged with transaction logs powering multi-filter Looker Studio executive & customer dashboards.',
  },
  {
    code: '05',
    title: 'Executive Data Storytelling',
    description:
      'Translating statistical validation and operational metrics into narrative decks, speaker briefs, and prioritized prescriptions.',
  },
];

export const TASK1_PROFILING_METRICS = [
  { check: 'Total Records', initial: '1,000', final: '1,000', status: 'Verified' },
  { check: 'Total Columns', initial: '12', final: '16', status: '+4 Engineered' },
  { check: 'Missing Age Values', initial: '20 (2.0%)', final: '0', status: 'Median Imputed (41)' },
  { check: 'Missing City Values', initial: '13 (1.3%)', final: '0', status: 'Filled ("Unknown")' },
  { check: 'Total Missing Cells', initial: '33', final: '0', status: '100% Resolved' },
  { check: 'Exact Duplicate Rows', initial: '0', final: '0', status: 'Clean' },
  { check: 'Invalid Dates', initial: '0', final: '0', status: 'ISO Datetime' },
  { check: 'Sales Formula Mismatches', initial: '0', final: '0', status: 'Quantity × Price OK' },
  { check: 'Total_Sales IQR Outliers', initial: '19 (> ₹4,38,707.26)', final: '19 Flagged', status: 'Preserved for Review' },
];

export const TASK1_MISSING_COMPARISON = [
  { field: 'Age', missingBefore: 20, missingAfter: 0, strategy: 'Median (41 yrs)' },
  { field: 'City', missingBefore: 13, missingAfter: 0, strategy: '"Unknown" tag' },
  { field: 'Order_Date', missingBefore: 0, missingAfter: 0, strategy: 'Datetime cast' },
  { field: 'Total_Sales', missingBefore: 0, missingAfter: 0, strategy: 'IQR Flagged (19)' },
];

export const MONTHLY_REVENUE_DATA = [
  { month: '2025-01', label: 'Jan 25', revenue: 10096190.73, units: 376, records: 76 },
  { month: '2025-02', label: 'Feb 25', revenue: 11511181.46, units: 444, records: 86 },
  { month: '2025-03', label: 'Mar 25', revenue: 13059899.94, units: 467, records: 89 },
  { month: '2025-04', label: 'Apr 25', revenue: 12222700.17, units: 482, records: 80 },
  { month: '2025-05', label: 'May 25', revenue: 10984689.25, units: 424, records: 85 },
  { month: '2025-06', label: 'Jun 25', revenue: 12912332.64, units: 477, records: 83 },
  { month: '2025-07', label: 'Jul 25', revenue: 11746226.8, units: 466, records: 83 },
  { month: '2025-08', label: 'Aug 25', revenue: 9448471.22, units: 391, records: 75 },
  { month: '2025-09', label: 'Sep 25', revenue: 9179896.29, units: 406, records: 79 },
  { month: '2025-10', label: 'Oct 25', revenue: 12500936.5, units: 499, records: 86 },
  { month: '2025-11', label: 'Nov 25', revenue: 12627620.22, units: 498, records: 84 },
  { month: '2025-12', label: 'Dec 25', revenue: 12299904.44, units: 479, records: 86 },
  { month: '2026-01', label: 'Jan 26*', revenue: 809389.99, units: 26, records: 8 },
];

export const CATEGORY_REVENUE_DATA = [
  { category: 'Electronics', revenue: 50778581.7, share: 36.43, units: 1978, records: 354, avg: 143442.32 },
  { category: 'Education', revenue: 25031689.4, share: 17.96, units: 977, records: 178, avg: 140627.47 },
  { category: 'Grocery', revenue: 22231711.28, share: 15.95, units: 826, records: 153, avg: 145305.3 },
  { category: 'Furniture', revenue: 21521561.48, share: 15.44, units: 855, records: 159, avg: 135355.73 },
  { category: 'Fashion', revenue: 19835895.79, share: 14.23, units: 799, records: 156, avg: 127153.18 },
];

export const PRODUCT_REVENUE_DATA = [
  { product: 'Laptop', category: 'Electronics', revenue: 25443008.51, units: 970, records: 170 },
  { product: 'Mobile', category: 'Electronics', revenue: 25335573.19, units: 1008, records: 184 },
  { product: 'Book', category: 'Education', revenue: 25031689.4, units: 977, records: 178 },
  { product: 'Rice', category: 'Grocery', revenue: 22231711.28, units: 826, records: 153 },
  { product: 'Chair', category: 'Furniture', revenue: 21521561.48, units: 855, records: 159 },
  { product: 'Shoes', category: 'Fashion', revenue: 19835895.79, units: 799, records: 156 },
];

export const CITY_REVENUE_DATA = [
  { city: 'Patna', revenue: 19285966.89, units: 753, records: 135 },
  { city: 'Kolkata', revenue: 18884349.57, units: 748, records: 133 },
  { city: 'Bengaluru', revenue: 18773574.32, units: 670, records: 122 },
  { city: 'Mumbai', revenue: 18757050.17, units: 707, records: 131 },
  { city: 'Hyderabad', revenue: 17166766.87, units: 669, records: 125 },
  { city: 'Delhi', revenue: 16097079.0, units: 662, records: 125 },
  { city: 'Pune', revenue: 14513175.9, units: 552, records: 99 },
  { city: 'Gaya', revenue: 14380859.39, units: 609, records: 117 },
  { city: 'Unknown', revenue: 1540617.54, units: 65, records: 13 },
];

export const RFM_SEGMENTS_DATA = [
  {
    segment: 'High Value',
    customers: 222,
    revenue: 70144575.51,
    share: 50.32,
    avgRecency: 166.23,
    avgFreq: 1.08,
    rule: 'Monetary ≥ 75th percentile (₹2,14,435+)',
  },
  {
    segment: 'One-Time / Occasional',
    customers: 620,
    revenue: 53619995.82,
    share: 38.47,
    avgRecency: 203.99,
    avgFreq: 1.0,
    rule: 'Frequency = 1 & Recency > 30 days',
  },
  {
    segment: 'At Risk',
    customers: 26,
    revenue: 8171275.49,
    share: 5.86,
    avgRecency: 168.73,
    avgFreq: 2.0,
    rule: 'Frequency ≥ 2 & Recency > 90 days',
  },
  {
    segment: 'Recent',
    customers: 70,
    revenue: 6081092.82,
    share: 4.36,
    avgRecency: 15.1,
    avgFreq: 1.0,
    rule: 'Recency ≤ 30 days (not High Value / Repeat)',
  },
  {
    segment: 'Loyal',
    customers: 9,
    revenue: 1382500.01,
    share: 0.99,
    avgRecency: 53.67,
    avgFreq: 2.0,
    rule: 'Frequency ≥ 2 & Recency ≤ 90 days',
  },
];

export const CORRELATION_DATA = [
  { pair: 'Unit_Price ↔ Total_Sales', r: 0.6828 },
  { pair: 'Quantity ↔ Total_Sales', r: 0.6476 },
  { pair: 'Quantity ↔ Unit_Price', r: 0.0191 },
  { pair: 'Age ↔ Total_Sales', r: 0.0015 },
  { pair: 'Age ↔ Unit_Price', r: -0.0122 },
  { pair: 'Age ↔ Quantity', r: -0.0276 },
];

export const TASK4_KPI_METRICS = {
  totalRevenue: 139399439.65,
  totalOrders: 992,
  totalRecords: 1000,
  uniqueCustomers: 947,
  totalUnits: 5435,
  averageOrderValue: 140523.63,
  avgSalesPerRecord: 139399.44,
  repeatCustomers: 52,
  repeatRate: 5.49,
  welchTest: {
    maleAvg: 141807.34,
    maleCount: 511,
    maleTotal: 72463550.63,
    femaleAvg: 136883.21,
    femaleCount: 489,
    femaleTotal: 66935889.02,
    meanDiff: 4924.13,
    tStat: 0.6826,
    pValue: 0.495011,
    ciLower: -9231.58,
    ciUpper: 19079.85,
    alpha: 0.05,
  },
};

export interface PresentationSlide {
  slideNumber: number;
  kicker: string;
  title: string;
  subtitle: string;
  highlights: { label: string; value: string; note?: string }[];
  takeaway: string;
  speakerExcerpt: string;
}

export const TASK4_SLIDES: PresentationSlide[] = [
  {
    slideNumber: 1,
    kicker: 'APEXPLANET INTERNSHIP • TASK 4',
    title: 'THE BUSINESS HEALTH CHECK',
    subtitle: 'A doctor’s visit to discover what is working, what needs attention, and what to do next.',
    highlights: [
      { label: 'Core Theme', value: 'Strong Sales Pulse', note: 'Evidence-based prescription' },
      { label: 'Scope', value: '1,000 Records', note: 'Jan 2025 – Jan 2026' },
    ],
    takeaway: 'Treating the sales dataset like a medical file to move from raw revenue headlines to diagnostic action.',
    speakerExcerpt:
      'A doctor does not diagnose a patient by appearance alone. The doctor checks vital signs, reviews test results, looks for warning signs and then gives a prescription.',
  },
  {
    slideNumber: 2,
    kicker: '01 / THE CONSULTATION',
    title: 'A successful-looking patient walks into the clinic',
    subtitle: 'Our patient is the ApexPlanet business; its sales dataset is the medical file.',
    highlights: [
      { label: 'Case File', value: '1,000 Rows × 12 Fields', note: 'Orders, customers, products, cities' },
      { label: 'First Impression', value: '₹13.94 Cr Revenue', note: '992 reported orders • 5,435 units' },
    ],
    takeaway: 'Objective: Assess performance, verify data reliability, isolate drivers, test a gender assumption, and prescribe action.',
    speakerExcerpt:
      'Our objective is to assess overall business performance, check whether the data is reliable, understand the strongest sales drivers, examine changes over time and test one important assumption.',
  },
  {
    slideNumber: 3,
    kicker: '02 / VITAL SIGNS',
    title: 'The business has a strong sales pulse',
    subtitle: 'Headline vital signs alongside a critical metric-definition audit.',
    highlights: [
      { label: 'Total Revenue', value: '₹13.94 Cr', note: '₹13,93,99,439.65 exact' },
      { label: 'Reported Orders', value: '992', note: '1,000 transaction rows (ORD100050 ×9)' },
      { label: 'Unique Customers', value: '947', note: '5,435 total units sold' },
      { label: 'AOV Audit', value: '₹1,40,523.63 / order', note: 'vs. ₹1,39,399.44 per 1,000 records' },
    ],
    takeaway: 'Always validate denominator definitions (992 unique orders vs. 1,000 line records) before publishing executive AOV.',
    speakerExcerpt:
      'The report labels ₹1,39,399.44 as average order value. But revenue divided by 992 orders is about ₹1,40,523.63. Confirm the order-count definition before publishing AOV.',
  },
  {
    slideNumber: 4,
    kicker: '03 / BLOOD TEST',
    title: 'Are the records healthy enough to trust?',
    subtitle: 'Data quality acts as the business blood test to ensure diagnostic credibility.',
    highlights: [
      { label: 'Missing Cells', value: '33 Total', note: '20 Age (2.0%) + 13 City (1.3%)' },
      { label: 'Structural Integrity', value: '0 Errors', note: '0 duplicates, 0 invalid dates, 0 formula mismatches' },
      { label: 'Outlier Watchlist', value: '19 Flagged', note: 'High-value sales > ₹4,38,707.26 preserved' },
    ],
    takeaway: 'Never delete statistical outliers automatically—review whether the 19 high-ticket transactions are genuine enterprise/bulk buys.',
    speakerExcerpt:
      'We found 20 missing age values and 13 missing city values, 33 missing cells in total. We also found 19 potential sales outliers—these should be investigated, not automatically deleted.',
  },
  {
    slideNumber: 5,
    kicker: '04 / STRONGEST ORGANS',
    title: 'Electronics is the business’s strongest organ',
    subtitle: 'Category-level contribution exposes revenue concentration.',
    highlights: [
      { label: 'Electronics', value: '₹5.08 Cr (36.4%)', note: '354 transaction records' },
      { label: 'Education', value: '₹2.50 Cr (18.0%)', note: '178 records' },
      { label: 'Grocery / Furniture / Fashion', value: '₹2.22 Cr / ₹2.15 Cr / ₹1.98 Cr', note: 'Balanced secondary mix' },
    ],
    takeaway: 'Protect availability and service quality in Electronics while sustaining the balanced secondary categories.',
    speakerExcerpt:
      'Electronics leads with about ₹5.08 crore, approximately 36.4 percent of total revenue. The business should protect its leading category while continuing to support the others.',
  },
  {
    slideNumber: 6,
    kicker: '05 / PRODUCT SCAN',
    title: 'Laptops and mobiles are the leading products',
    subtitle: 'Transparent reporting across all six distinct catalog items.',
    highlights: [
      { label: '#1 Laptop', value: '₹2.54 Cr', note: '₹2,54,43,008.51 • 970 units' },
      { label: '#2 Mobile', value: '₹2.53 Cr', note: '₹2,53,35,573.19 • 1,008 units (top volume)' },
      { label: 'Remaining 4 SKUs', value: 'Book, Rice, Chair, Shoes', note: 'All 6 available products reported transparently' },
    ],
    takeaway: 'Monitor inventory continuity, gross margins, and repeat demand for Laptop and Mobile—they drive 36.4% of business revenue.',
    speakerExcerpt:
      'The heading says Top 10 Products, but only six rows were supplied, so the slide reports the six available products. Monitor availability, margins and repeat demand for leading products.',
  },
  {
    slideNumber: 7,
    kicker: '06 / HEARTBEAT RHYTHM',
    title: 'Monthly sales rise and fall — the rhythm matters',
    subtitle: 'Tracking seasonality across 12 full 2025 months and partial Jan 2026.',
    highlights: [
      { label: 'Peak Month (2025)', value: 'March: ₹1.31 Cr', note: 'June close second at ₹1.29 Cr' },
      { label: 'Trough (2025)', value: 'September: ₹91.8 Lakh', note: 'August–September dip before Q4 recovery' },
      { label: 'Jan 2026 Caveat', value: '₹8.09 Lakh', note: 'Partial month (Jan 1 only) — excluded from MoM comparison' },
    ],
    takeaway: 'Investigate what drove March/June surges and the Aug–Sep contraction rather than treating aggregate annual revenue as flat.',
    speakerExcerpt:
      'Monthly revenue peaks in March 2025 at about ₹1.31 crore and drops to ₹91.8 lakh in September before recovering in October and November. January 2026 is partial and should not be compared with full months.',
  },
  {
    slideNumber: 8,
    kicker: '07 / CIRCULATION',
    title: 'Sales are flowing across several cities',
    subtitle: 'Regional revenue leaders paired with data-completeness caveats.',
    highlights: [
      { label: 'Top City', value: 'Patna: ₹1.93 Cr', note: '135 transaction records' },
      { label: 'Next Tier', value: 'Kolkata / Bengaluru / Mumbai', note: '₹1.89 Cr / ₹1.88 Cr / ₹1.88 Cr' },
      { label: 'Coverage Gap', value: '13 Missing Cities', note: '₹15.41 Lakh recorded under Unknown' },
    ],
    takeaway: 'Revenue alone does not equal profitability—compare city-level fulfillment costs, retention, and capture missing location fields.',
    speakerExcerpt:
      'Patna leads with approximately ₹1.93 crore, with Kolkata, Bengaluru and Mumbai close behind. Revenue alone does not tell us profitability or future potential.',
  },
  {
    slideNumber: 9,
    kicker: '08 / DIAGNOSTIC LAB',
    title: 'Does gender meaningfully change average sales?',
    subtitle: 'Welch’s independent two-sample t-test (α = 0.05) tests a common demographic assumption.',
    highlights: [
      { label: 'Male Avg (n = 511)', value: '₹1,41,807.34', note: 'Female Avg (n = 489): ₹1,36,883.21' },
      { label: 'Mean Difference', value: '₹4,924.13', note: '95% CI: −₹9,231.58 to ₹19,079.85 (crosses 0)' },
      { label: 'Test Decision', value: 't = 0.6826 | p = 0.495011', note: 'Fail to reject H₀ — not statistically significant' },
    ],
    takeaway: 'Despite Male aggregate sales appearing higher, average order size does not differ significantly by gender. Avoid gender-biased targeting.',
    speakerExcerpt:
      'The p-value is 0.495, greater than 0.05, and the 95% confidence interval includes zero. We fail to reject the null hypothesis and should segment on preferences rather than gender alone.',
  },
  {
    slideNumber: 10,
    kicker: '09 / DIAGNOSIS',
    title: 'The patient is strong — with a few areas to monitor',
    subtitle: 'Balanced synthesis of growth engines, operational risks, and disproven assumptions.',
    highlights: [
      { label: 'Strengths', value: '₹13.94 Cr Pulse', note: 'Electronics, Laptop & Mobile leadership' },
      { label: 'Watchlist', value: '33 Missing + 19 Outliers', note: 'Aug–Sep seasonal dip + 5.49% repeat rate' },
    ],
    takeaway: 'Strong topline demand coexists with low repeat retention (5.49%) and seasonal swings—creating clear operational leverage.',
    speakerExcerpt:
      'The business has a strong sales pulse, with Electronics, Laptop and Mobile contributing strongly. However, monthly revenue fluctuates, some records are incomplete and potential outliers need review.',
  },
  {
    slideNumber: 11,
    kicker: '10 / THE PRESCRIPTION',
    title: 'Six actions to keep the business healthy',
    subtitle: 'Concrete, measurable prescriptions tied directly to verified diagnostic findings.',
    highlights: [
      { label: '01–03 Commercial', value: 'Protect Leaders • Audit Dip • Study Patna', note: 'Inventory, seasonality & city margin review' },
      { label: '04–06 Governance', value: 'Clean Records • Smart RFM • Track KPIs', note: 'Fix Age/City gaps & replace gender guesses' },
    ],
    takeaway: 'Every prescription requires an assigned owner, a verified baseline, and a scheduled review cadence.',
    speakerExcerpt:
      'Protect leading products; investigate the August–September dip; learn from Patna; clean missing records and review outliers; segment smartly; and track outcomes against baselines.',
  },
  {
    slideNumber: 12,
    kicker: 'THE FINAL CONSULTATION',
    title: 'A healthy business is more than a big number.',
    subtitle: 'It knows what drives success, checks information quality, responds to warning signs, and acts on evidence.',
    highlights: [
      { label: 'Next Step', value: 'Execute & Measure', note: 'Assign owners • Set baselines • Review impact' },
      { label: 'Core Principle', value: 'Raw Data → Real Decisions', note: 'End-to-end ApexPlanet Analytics Journey' },
    ],
    takeaway: 'Analytical credibility comes from pairing commercial storytelling with transparent methodology and statistical rigor.',
    speakerExcerpt:
      'A healthy business is more than a big number. It understands what drives its success, checks the quality of its information, responds to warning signs and acts on evidence.',
  },
];

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'task-1',
    slug: 'task-1',
    stageNumber: '01',
    stageLabel: 'TASK 01 • DATA FOUNDATION',
    title: 'Data Cleaning & Preprocessing Pipeline',
    shortTitle: 'Data Foundation',
    theme: 'BUILDING A RELIABLE DATA FOUNDATION.',
    tagline: 'Auditing, standardizing, imputing, and validating 1,000 sales transactions into an analysis-ready asset.',
    summary:
      'Before a single chart or executive KPI can be trusted, raw operational data must survive rigorous quality profiling. In Task 1, I audited the 1,000 × 12 ApexPlanet sales dataset, resolved 33 missing cells without distorting age distributions, verified row-level revenue math, engineered calendar dimensions, and flagged 19 statistical outliers without prematurely deleting high-value transactions.',
    businessProblem:
      'Raw transaction exports frequently contain unparsed date strings, inconsistent text casing, missing customer attributes (Age, City), and extreme order values that silently skew downstream BI dashboards and KPIs.',
    objective:
      'Inspect dataset schema, build a business-aligned data dictionary, eliminate missing-value blind spots, validate Total_Sales = Quantity × Unit_Price integrity, and export a clean 16-column dataset.',
    dataset: {
      name: 'ApexPlanet_DataAnalytics_Dataset.xlsx (Sheet: Sales_Dataset)',
      records: '1,000 rows (1,000 retained)',
      columns: '12 raw → 16 cleaned & engineered',
      dateRange: '2025-01-01 to 2026-01-01',
      notes: 'Same base transaction file refined progressively across Tasks 1–4.',
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Google Colab', 'Excel'],
    methodology: [
      'Loaded Sales_Dataset sheet via Pandas and documented all 12 attributes in a structured Data Dictionary.',
      'Profiled null counts (20 Age, 13 City = 33 missing cells), exact row duplicates (0), and categorical cardinalities.',
      'Validated temporal parsing with pd.to_datetime(..., errors="coerce") and confirmed 0 invalid dates.',
      'Verified arithmetic consistency (|Quantity × Unit_Price − Total_Sales| ≤ 0.02) across all 1,000 rows (0 mismatches).',
      'Standardized strings (.strip() + .title()), imputed Age via median (41), tagged missing City as "Unknown", and engineered Order_Year, Order_Month, Order_Month_Name.',
      'Computed IQR bounds on Total_Sales (Q1 = ₹47,066.63, Q3 = ₹2,03,722.88, Upper Fence = ₹4,38,707.26) and created Total_Sales_Outlier_Flag for 19 high-value rows.',
    ],
    keyFinding: '33 missing cells resolved & 19 high-value Total_Sales outliers preserved via boolean flag with 0 formula mismatches.',
    heroMetric: {
      label: 'Data Quality Pass',
      value: '1,000 → 0 Nulls',
      detail: '33 missing cells resolved • 19 IQR outliers flagged',
    },
    previewImage: 'assets/task2/charts/outlier_boxplots.png',
    githubUrl: 'https://github.com/ananyakanchan01-design/task-1-apex-planet',
    charts: [
      {
        title: 'IQR Outlier & Distribution Reference',
        caption:
          'Task 1 identified 19 Total_Sales values above the ₹4,38,707.26 IQR upper fence; visualized via Task 2 boxplots of the same dataset.',
        imagePath: 'assets/task2/charts/outlier_boxplots.png',
      },
    ],
    codeSnippets: [
      {
        title: 'Validation & IQR Outlier Detection',
        language: 'python',
        description: 'Verifies date parsing, Quantity × Unit_Price arithmetic integrity, and IQR thresholds before cleaning.',
        code: `parsed_dates = pd.to_datetime(df["Order_Date"], errors="coerce")
print("Invalid dates:", parsed_dates.isna().sum())

sales_mismatch = (
    (pd.to_numeric(df["Quantity"], errors="coerce") *
     pd.to_numeric(df["Unit_Price"], errors="coerce") -
     pd.to_numeric(df["Total_Sales"], errors="coerce")).abs() > 0.02
)
print("Sales calculation mismatches:", sales_mismatch.sum())

sales = pd.to_numeric(df["Total_Sales"], errors="coerce").dropna()
q1, q3 = sales.quantile([0.25, 0.75])
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
outlier_mask = (sales < lower) | (sales > upper)
print("Total_Sales outliers:", outlier_mask.sum())`,
        outputPreview: `Invalid dates: 0
Sales calculation mismatches: 0
Total_Sales outliers: 19
IQR lower and upper limits: -187917.7425 438707.2575`,
      },
      {
        title: 'Standardization, Imputation & Feature Engineering',
        language: 'python',
        description: 'Applies median Age imputation, Unknown City tagging, datetime extraction, and non-destructive outlier flagging.',
        code: `clean_df["Age"] = clean_df["Age"].fillna(clean_df["Age"].median()).round().astype("Int64")
clean_df["City"] = clean_df["City"].fillna("Unknown")

clean_df["Order_Year"] = clean_df["Order_Date"].dt.year.astype("Int64")
clean_df["Order_Month"] = clean_df["Order_Date"].dt.month.astype("Int64")
clean_df["Order_Month_Name"] = clean_df["Order_Date"].dt.month_name().astype("string")

clean_df["Total_Sales_Outlier_Flag"] = (
    (clean_df["Total_Sales"] < lower) | (clean_df["Total_Sales"] > upper)
)`,
        outputPreview: `Final shape: (1000, 16)
Duplicate rows after cleaning: 0
Outlier rows flagged: 19
Sales calculation mismatches: 0`,
      },
    ],
    findings: [
      'Initial dataset contains 1,000 records across 12 columns with 33 total missing cells (20 Age = 2.0%, 13 City = 1.3%).',
      'Zero exact duplicate rows, zero invalid dates, and zero Quantity × Unit_Price calculation mismatches.',
      'Median Age (41.0) closely matches Mean Age (41.36), making median imputation unbiased against skew.',
      '19 transactions exceed the IQR upper bound of ₹4,38,707.26 (max ₹4,93,677.50) and represent legitimate high-quantity, high-unit-price orders rather than errors.',
    ],
    businessInterpretation:
      'Preserving the 19 IQR outliers with a boolean flag instead of deleting them prevented accidental loss of ₹85L+ in legitimate enterprise/high-ticket sales while keeping analysts aware of skew.',
    recommendations: [
      'Enforce mandatory City and Age validation rules at checkout/CRM capture to eliminate the 3.3% combined metadata gap.',
      'Retain Total_Sales_Outlier_Flag in reporting models so executive averages can be viewed both with and without high-ticket orders.',
      'Audit Order_ID uniqueness upstream (later flagged in Task 3 where ORD100050 appears across 9 distinct rows).',
    ],
    challenges: [
      'Distinguishing genuine high-ticket orders from corrupted outliers when max Total_Sales reached ₹4,93,677.50.',
      'Ensuring nullable integer Age handling (Int64) without breaking downstream Excel exports.',
    ],
    learnings: [
      'Data profiling must precede transformation: verifying Quantity × Unit_Price rules out silent calculation bugs early.',
      'Non-destructive flagging is superior to blind outlier deletion in commercial analytics.',
    ],
  },
  {
    id: 'task-2',
    slug: 'task-2',
    stageNumber: '02',
    stageLabel: 'TASK 02 • EXPLORATORY DISCOVERY',
    title: 'Exploratory Data Analysis & SQL Business Intelligence',
    shortTitle: 'Exploratory Discovery',
    theme: 'DISCOVERING THE STORY HIDDEN INSIDE DATA.',
    tagline: 'Uncovering revenue drivers, correlation structure, and relational SQL insights across ₹13.94 Cr in sales.',
    summary:
      'With a verified data foundation, Task 2 combined Python statistical EDA with a normalized SQLite relational database to answer seven core business questions. I examined central tendencies, univariate and multivariate distributions, correlation structure, and built a 9-panel Python executive BI dashboard.',
    businessProblem:
      'Raw transaction tables hide which categories, products, cities, and pricing levers actually drive revenue—and whether customer age influences order size.',
    objective:
      'Execute comprehensive univariate and multivariate EDA, normalize sales data into SQLite dimension tables, answer 7 SQL business questions, and synthesize a static BI overview.',
    dataset: {
      name: 'ApexPlanet_DataAnalytics_Dataset.xlsx → apexplanet_sales.db',
      records: '1,000 transaction records (947 unique Customer_IDs)',
      columns: '12 attributes + SQLite product_dimension & city_dimension',
      dateRange: 'January 2025 – January 2026',
      notes: 'Note: SQL JOIN on city_dimension excludes 13 NULL City rows per inner-join logic.',
    },
    tools: ['Python', 'SQL', 'SQLite', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Google Colab'],
    methodology: [
      'Computed mean, median, mode, variance, standard deviation, and IQR quartiles across numerical fields (exported to descriptive_statistics.csv).',
      'Built univariate histograms with KDE curves, categorical countplots, boxplots, and daily order histograms.',
      'Constructed SQLite database (apexplanet_sales.db) with sales_data, product_dimension, and city_dimension tables.',
      'Authored and executed 7 SQL queries in business_queries.sql using GROUP BY, ORDER BY, strftime(), and multi-table JOINs.',
      'Evaluated multivariate relationships via Pearson correlation heatmap (correlation_matrix.csv), scatter plots, category boxplots, and pairplots.',
      'Assembled a 2000×1400 Matplotlib/Seaborn executive dashboard (ApexPlanet_Sales_Dashboard.png).',
    ],
    keyFinding: 'Unit_Price (r = 0.68) and Quantity (r = 0.65) drive Total_Sales; Age shows near-zero correlation (r = 0.00).',
    heroMetric: {
      label: 'Key Correlations',
      value: 'r = 0.68 / 0.65',
      detail: 'Unit Price & Quantity drive revenue • Age r = 0.00',
    },
    previewImage: 'assets/task2/ApexPlanet_Sales_Dashboard.png',
    githubUrl: 'https://github.com/ananyakanchan01-design/Task-2-ApexPlanet-EDA-Business-Intelligence',
    charts: [
      {
        title: 'Sales & Business Intelligence Static Dashboard',
        caption: '9-panel executive summary built in Python (Matplotlib/Seaborn) showing KPIs, monthly trend, category, product, city, and gender.',
        imagePath: 'assets/task2/ApexPlanet_Sales_Dashboard.png',
      },
      {
        title: 'Correlation Matrix Heatmap',
        caption: 'Pearson correlations showing Total_Sales driven by Unit_Price (0.68) and Quantity (0.65), with Age uncorrelated (0.00).',
        imagePath: 'assets/task2/charts/correlation_heatmap.png',
      },
      {
        title: 'Univariate Numerical Distributions',
        caption: 'Histograms with KDE revealing right-skewed Total_Sales (mean ₹1,39,399 vs median ₹1,08,594).',
        imagePath: 'assets/task2/charts/univariate_histograms.png',
      },
      {
        title: 'Quantity vs. Total Sales by Category',
        caption: 'Positive linear fan across all five product categories as unit price scales order totals.',
        imagePath: 'assets/task2/charts/quantity_vs_sales.png',
      },
      {
        title: 'Sales Distribution Across Categories',
        caption: 'Category boxplots showing Grocery achieving highest per-record mean (₹1,45,305) despite Electronics leading total volume.',
        imagePath: 'assets/task2/charts/category_sales_boxplot.png',
      },
      {
        title: 'Numerical Pairplot',
        caption: 'Multivariate grid across Age, Quantity, Unit_Price, and Total_Sales.',
        imagePath: 'assets/task2/charts/numerical_pairplot.png',
      },
    ],
    codeSnippets: [
      {
        title: 'SQLite Star Schema & Multi-Table JOIN Queries',
        language: 'sql',
        description: 'Excerpt from business_queries.sql analyzing city-wise and category-wise revenue via dimension table JOINs.',
        code: `-- Question 3 - City-wise Revenue (JOIN city_dimension)
SELECT
    c.City,
    SUM(s.Total_Sales) AS Total_Revenue,
    COUNT(*) AS Transaction_Records
FROM sales_data s
JOIN city_dimension c
    ON s.City = c.City
GROUP BY c.City
ORDER BY Total_Revenue DESC;

-- Question 4 - Category-wise Revenue (JOIN product_dimension)
SELECT
    p.Category,
    SUM(s.Total_Sales) AS Total_Revenue
FROM sales_data s
JOIN product_dimension p
    ON s.Product = p.Product
    AND s.Category = p.Category
GROUP BY p.Category
ORDER BY Total_Revenue DESC;`,
        outputPreview: `Top Cities: Patna ₹1,92,85,966.89 (135) | Kolkata ₹1,88,84,349.57 (133) | Bengaluru ₹1,87,73,574.32 (122)
Top Categories: Electronics ₹5,07,78,581.70 | Education ₹2,50,31,689.40 | Grocery ₹2,22,31,711.28`,
      },
      {
        title: 'Monthly Sales Trend Query (SQLite strftime)',
        language: 'sql',
        description: 'Extracts YYYY-MM periods in SQLite to track monthly revenue progression.',
        code: `SELECT
    strftime('%Y-%m', Order_Date) AS Month,
    SUM(Total_Sales) AS Monthly_Revenue
FROM sales_data
WHERE Order_Date IS NOT NULL
GROUP BY Month
ORDER BY Month;`,
        outputPreview: `2025-03 Peak: ₹1,30,59,899.94 | 2025-06: ₹1,29,12,332.64 | 2025-09 Trough: ₹91,79,896.29`,
      },
    ],
    findings: [
      'Electronics generates ₹5,07,78,581.70 (36.43% of total revenue) across 354 transactions—more than double any other category.',
      'Laptop (₹2.54 Cr) and Mobile (₹2.53 Cr) lead product revenue, while Book leads non-electronics at ₹2.50 Cr.',
      'Patna leads city revenue (₹1.93 Cr across 135 records), followed closely by Kolkata (₹1.89 Cr), Bengaluru (₹1.88 Cr), and Mumbai (₹1.88 Cr).',
      'Grocery has the highest average sales per record (₹1,45,305.30), showing high basket sizes even with fewer transactions (153).',
      'Customer Age (18–65, mean 41.36) exhibits virtually zero linear correlation with Total_Sales (r = 0.0015).',
    ],
    businessInterpretation:
      'Revenue concentration is driven by pricing and order volume rather than customer age demographics. Meanwhile, SQLite JOIN behavior exposed an important nuance: inner-joining city_dimension drops the 13 records with missing cities, reinforcing why Task 1’s "Unknown" imputation matters.',
    recommendations: [
      'Design bundle and volume-discount pricing strategies since Quantity (r = 0.65) and Unit_Price (r = 0.68) directly scale Total_Sales.',
      'Avoid age-bracket restrictions in promotions—spending power is uniform across ages 18–65.',
      'Always group customer metrics by Customer_ID rather than Customer_Name (425 unique names vs. 947 unique IDs).',
    ],
    challenges: [
      'Discovering that Customer_Name is non-unique across Customer_IDs (425 names shared across 947 customer IDs).',
      'Handling NULL City exclusion cleanly during SQL inner-join aggregation.',
    ],
    learnings: [
      'Combining SQL relational modeling with Python statistical visualization yields faster, cross-verified insights.',
      'Checking correlation before building demographic assumptions prevents wasted analytical effort.',
    ],
  },
  {
    id: 'task-3',
    slug: 'task-3',
    stageNumber: '03',
    stageLabel: 'TASK 03 • BUSINESS INTELLIGENCE',
    title: 'Deep-Dive RFM Analysis & Looker Studio Dashboarding',
    shortTitle: 'Business Intelligence',
    theme: 'MAKING BUSINESS PERFORMANCE VISIBLE.',
    tagline: 'Engineering RFM customer segments and interactive Looker Studio dashboards across 947 customers.',
    summary:
      'In Task 3, I evolved descriptive exploration into customer-centric business intelligence. Auditing Order_ID uniqueness uncovered 9 records sharing ORD100050, prompting unique Transaction_Record_ID generation. I then engineered Recency, Frequency, and Monetary (RFM) segmentation and deployed a two-page interactive Looker Studio dashboard.',
    businessProblem:
      'Aggregate revenue hides customer retention fragility: leadership needs to know how much revenue comes from repeat buyers versus one-time shoppers, and which segments are slipping away.',
    objective:
      'Establish clean KPI baselines, implement rule-based RFM customer segmentation, export a 23-column dashboard-ready dataset, and publish an interactive Looker Studio report.',
    dataset: {
      name: 'ApexPlanet_Final_Dashboard_Dataset.csv (via Google Sheets → Looker Studio)',
      records: '1,000 transaction records • 947 unique customers',
      columns: '23 enriched columns (including Recency, Customer_Frequency, Customer_Segment)',
      dateRange: 'Reference Date: 2026-01-02',
      notes: 'Includes ApexPlanet_KPI_Report.csv & ApexPlanet_Cleaned_Dataset.csv.',
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Google Sheets', 'Looker Studio', 'Google Colab'],
    methodology: [
      'Audited Order_ID duplicates and discovered ORD100050 repeated 9 times across distinct customers/dates; created TRX0001–TRX1000 Transaction_Record_ID + Order_ID_Duplicate_Flag.',
      'Computed 5 core KPIs in ApexPlanet_KPI_Report.csv including Repeat Customer Rate (52 / 947 = 5.49%).',
      'Calculated customer-level Recency (days from 2026-01-02), Frequency, and Monetary value for all 947 unique Customer_IDs.',
      'Classified customers into 5 actionable segments using 75th-percentile Monetary threshold (₹2,14,435.46) and Recency/Frequency rules.',
      'Merged RFM attributes back onto transactions (many-to-one validation) to build the 23-column Looker Studio data source.',
      'Built Executive Overview and Customer Insights pages in Looker Studio with 5 live interactive filters.',
    ],
    keyFinding: 'Only 5.49% of customers (52/947) are repeat buyers, while 222 High-Value customers drive 50.32% of all revenue.',
    heroMetric: {
      label: 'Retention Signal',
      value: '5.49% Repeat Rate',
      detail: '52 repeat buyers • 222 High-Value drive 50.32% revenue',
    },
    previewImage: 'assets/task3/Executive_Overview.png',
    githubUrl: 'https://github.com/ananyakanchan01-design/ApexPlanet-Task3-Deep-Dive-Analysis',
    colabUrl: 'https://colab.research.google.com/drive/1MxLyiqWlQfVCOPNfHeemO1XIqe8B3Zwg?usp=sharing',
    lookerUrl: 'https://datastudio.google.com/reporting/eab0ebe3-7920-4fed-ad2c-56a3fe3f7f61',
    charts: [
      {
        title: 'Looker Studio — Executive Overview',
        caption: 'Page 1 of the live Looker Studio report featuring KPI scorecards, 5 interactive filters, daily revenue timeline, and category breakdown.',
        imagePath: 'assets/task3/Executive_Overview.png',
      },
      {
        title: 'Looker Studio — Customer Insights',
        caption: 'Page 2 of the Looker Studio report showing segment recency, revenue share donut, top 10 customers, and 100% stacked composition.',
        imagePath: 'assets/task3/Customer_Insights.png',
      },
      {
        title: 'Customer Segmentation Distribution & Revenue Share',
        caption: 'High Value (222 customers) generates 50.32% of revenue, while 620 One-Time / Occasional buyers represent 38.47%.',
        imagePath: 'assets/task3/charts/customer_segmentation.png',
      },
      {
        title: 'Business KPI Overview (4-Panel)',
        caption: 'Category revenue, category units sold, repeat vs. one-time customer split (5.5% vs 94.5%), and gender revenue.',
        imagePath: 'assets/task3/charts/business_kpi_overview.png',
      },
      {
        title: 'Top 10 Customers by Lifetime Monetary Value',
        caption: 'CUST9510 (Customer_345, Kolkata) leads at ₹8,67,333.24 across 2 transactions.',
        imagePath: 'assets/task3/charts/top_10_customers.png',
      },
      {
        title: 'Monthly Revenue Trend',
        caption: 'Full-year 2025 trajectory peaking in March (₹1.31 Cr) and dipping in September (₹91.80 Lakh).',
        imagePath: 'assets/task3/charts/monthly_revenue_trend.png',
      },
    ],
    codeSnippets: [
      {
        title: 'RFM Customer Segmentation Engine',
        language: 'python',
        description: 'Computes Recency, Frequency, and Monetary metrics across 947 unique customers and assigns business segments.',
        code: `reference_date = clean_df['Order_Date'].max() + pd.Timedelta(days=1)

rfm = clean_df.groupby('Customer_ID').agg(
    Recency=('Order_Date', lambda x: (reference_date - x.max()).days),
    Frequency=('Transaction_Record_ID', 'count'),
    Monetary=('Total_Sales', 'sum'),
).reset_index()

high_value_threshold = rfm['Monetary'].quantile(0.75)

def assign_segment(row):
    if row['Recency'] > 90 and row['Frequency'] >= 2:
        return 'At Risk'
    elif row['Monetary'] >= high_value_threshold:
        return 'High Value'
    elif row['Frequency'] >= 2:
        return 'Loyal'
    elif row['Recency'] <= 30:
        return 'Recent'
    return 'One-Time / Occasional'`,
        outputPreview: `High Value: 222 customers | ₹7,01,44,575.51 (50.32%)
One-Time / Occasional: 620 customers | ₹5,36,19,995.82 (38.47%)
At Risk: 26 customers | ₹81,71,275.49 (5.86%)
Recent: 70 customers | ₹60,81,092.82 (4.36%)
Loyal: 9 customers | ₹13,82,500.01 (0.99%)`,
      },
      {
        title: 'Transaction-Safe Primary Key & Duplicate Flagging',
        language: 'python',
        description: 'Assigns deterministic TRX IDs after discovering ORD100050 repeated 9 times across distinct customers.',
        code: `clean_df['Transaction_Record_ID'] = [
    f"TRX{i+1:04d}" for i in range(len(clean_df))
]
clean_df['Order_ID_Duplicate_Flag'] = (
    clean_df['Order_ID'].duplicated(keep=False)
)`,
        outputPreview: `Exact Duplicate Records: 0
Repeated Order ID Records: 9 (ORD100050)`,
      },
    ],
    findings: [
      'Repeat Customer Rate is just 5.49% (52 of 947 customers), indicating heavy reliance on one-time acquisition.',
      '222 High-Value customers (23.4% of base) account for ₹7.01 Cr (50.32% of total revenue).',
      '26 repeat buyers fall into the "At Risk" segment (average recency 168.7 days, ₹81.71 Lakh historical spend).',
      '70 "Recent" buyers purchased within 30 days (mean recency 15.1 days), representing immediate second-order conversion targets.',
      'Top individual customer by ID is CUST9510 (Customer_345, Kolkata) with ₹8,67,333.24 across 2 purchases.',
    ],
    businessInterpretation:
      'Growth is currently acquisition-heavy. Moving even a fraction of the 620 One-Time buyers and 70 Recent buyers into a second purchase—and re-activating the 26 At-Risk repeat customers—offers high leverage without raising customer acquisition spend.',
    recommendations: [
      'Launch targeted 14-day and 30-day post-purchase retention campaigns for the 70 Recent customers.',
      'Deploy win-back incentives for the 26 At-Risk repeat customers (₹81.71 Lakh segment value).',
      'Introduce VIP loyalty perks for the 222 High-Value customers to protect half of total revenue.',
      'Note on BI governance: verify scorecard aggregation in Looker Studio (Customer_Insights.pdf summed Recency as 174,711 instead of averaging ~178.8 days).',
    ],
    challenges: [
      'Detecting that Order_ID was not globally unique (ORD100050 repeated 9 times across different customers), requiring a synthetic Transaction_Record_ID.',
      'Preventing many-to-many join inflation when merging customer-level RFM back to transaction rows.',
    ],
    learnings: [
      'Always validate join keys with validate="many_to_one" and audit BI tool default aggregations (SUM vs. AVG).',
      'RFM segmentation immediately turns flat sales logs into prioritized retention audiences.',
    ],
  },
  {
    id: 'task-4',
    slug: 'task-4',
    stageNumber: '04',
    stageLabel: 'TASK 04 • DATA STORYTELLING',
    title: 'The Business Health Check — Statistical Validation & Executive Story',
    shortTitle: 'Data Storytelling',
    theme: 'TURNING INSIGHTS INTO DECISIONS.',
    tagline: 'Combining Welch’s t-test hypothesis validation with an executive 12-slide "Business Health Check" narrative.',
    summary:
      'Data analysis only creates value when stakeholders understand and act on it. In Task 4, I framed the entire ApexPlanet business performance as a medical "Business Health Check"—pairing vital signs and data quality "blood tests" with a formal Welch’s two-sample t-test on gender spending, a 12-slide PowerPoint narrative, and a timed speaker script.',
    businessProblem:
      'Executives observed Male aggregate revenue (₹7.25 Cr) exceeding Female revenue (₹6.69 Cr) and risked assuming male customers spend significantly more per order—while an unvalidated AOV definition masked order-count discrepancies.',
    objective:
      'Test whether average sales differ significantly by gender using Welch’s t-test, audit AOV calculations, and deliver an executive presentation & speaker script with evidence-backed prescriptions.',
    dataset: {
      name: 'ApexPlanet_DataAnalytics_Dataset.xlsx',
      records: '1,000 records • 992 unique Order_IDs • 947 unique Customers',
      columns: '12 core columns (511 Male records, 489 Female records)',
      dateRange: '2025-01-01 to 2026-01-01',
      notes: 'AOV audit: ₹13,93,99,439.65 ÷ 992 orders = ₹1,40,523.63 (vs. ₹1,39,399.44 per 1,000 rows).',
    },
    tools: ['Python', 'Pandas', 'NumPy', 'SciPy (Welch t-test)', 'Matplotlib', 'PowerPoint', 'Business Storytelling'],
    methodology: [
      'Framed business KPIs as clinical Vital Signs and missing/outlier audits as a diagnostic Blood Test.',
      'Audited Average Order Value discrepancy between 992 unique Order_IDs (₹1,40,523.63) and 1,000 line records (₹1,39,399.44).',
      'Conducted Welch’s independent two-sample t-test (equal_var=False) comparing Male (n = 511) vs. Female (n = 489) Total_Sales.',
      'Computed Welch-Satterthwaite degrees of freedom and 95% confidence interval for mean difference.',
      'Generated high-DPI matplotlib visuals and authored a 12-slide PowerPoint deck plus a 7–9 minute speaker script.',
    ],
    keyFinding: 'Welch’s t-test (t = 0.6826, p = 0.495011) proves no statistically significant gender difference in average sales.',
    heroMetric: {
      label: 'Hypothesis Validation',
      value: 'p = 0.495011',
      detail: 'Fail to reject H₀ • 95% CI [−₹9,231.58, ₹19,079.85]',
    },
    previewImage: 'assets/task4/charts/gender_sales_comparison.png',
    githubUrl: 'https://github.com/ananyakanchan01-design/Task-4-Apex-Planet',
    pptxPath: 'assets/task4/ApexPlanet_Task4_Business_Health_Check_Story.pptx',
    charts: [
      {
        title: 'Average Order Sales by Gender (Hypothesis Visual)',
        caption: 'Male mean ₹1,41,807.34 vs Female mean ₹1,36,883.21 — difference of ₹4,924.13 is statistically indistinguishable from noise (p = 0.495).',
        imagePath: 'assets/task4/charts/gender_sales_comparison.png',
      },
      {
        title: 'Revenue by Product Category',
        caption: 'Electronics leads at ₹5.08 Cr (36.4%), followed by Education (₹2.50 Cr), Grocery (₹2.22 Cr), Furniture (₹2.15 Cr), and Fashion (₹1.98 Cr).',
        imagePath: 'assets/task4/charts/category_performance.png',
      },
      {
        title: 'Monthly Revenue Rhythm',
        caption: 'March 2025 peak (₹1.31 Cr), September dip (₹91.80 Lakh), Q4 recovery, and partial Jan 2026 bar.',
        imagePath: 'assets/task4/charts/monthly_revenue.png',
      },
      {
        title: 'Available Products by Revenue',
        caption: 'All 6 products present in the dataset ranked by revenue, transparently noting 6 SKUs rather than 10.',
        imagePath: 'assets/task4/charts/top_products.png',
      },
    ],
    codeSnippets: [
      {
        title: 'Welch’s Two-Sample T-Test & 95% Confidence Interval',
        language: 'python',
        description: 'Statistical validation comparing Male and Female transaction sales with unequal-variance Welch correction.',
        code: `from scipy import stats
import numpy as np

male_sales = df[df["Gender"] == "Male"]["Total_Sales"].dropna()
female_sales = df[df["Gender"] == "Female"]["Total_Sales"].dropna()

t_stat, p_value = stats.ttest_ind(male_sales, female_sales, equal_var=False)
mean_diff = male_sales.mean() - female_sales.mean()

se = np.sqrt(male_sales.var(ddof=1)/len(male_sales) + female_sales.var(ddof=1)/len(female_sales))
df_welch = (
    (male_sales.var(ddof=1)/len(male_sales) + female_sales.var(ddof=1)/len(female_sales))**2
    / ((male_sales.var(ddof=1)/len(male_sales))**2/(len(male_sales)-1)
       + (female_sales.var(ddof=1)/len(female_sales))**2/(len(female_sales)-1))
)
crit = stats.t.ppf(0.975, df_welch)
ci_lower, ci_upper = mean_diff - crit * se, mean_diff + crit * se`,
        outputPreview: `Male Average Sales: 141807.34 (n=511)
Female Average Sales: 136883.21 (n=489)
T-Statistic: 0.6826 | P-Value: 0.495011
Mean Difference: 4924.13
95% CI: (-9231.58, 19079.85) -> Fail to Reject H0`,
      },
    ],
    findings: [
      'Total Revenue stands at ₹13,93,99,439.65 across 992 unique orders (1,000 records), 947 unique customers, and 5,435 units.',
      'Welch’s t-test yields t = 0.6826, p = 0.495011, and a 95% CI of (−₹9,231.58, ₹19,079.85) crossing zero—no significant gender difference in average sales.',
      'March 2025 peaked at ₹1.31 Cr; September 2025 fell to ₹91.80 Lakh; January 2026 (₹8.09 Lakh) is a partial month and excluded from trend comparisons.',
      'AOV requires strict definition governance: ₹1,40,523.63 per unique Order_ID (992) vs. ₹1,39,399.44 per transaction row (1,000).',
    ],
    businessInterpretation:
      'Without hypothesis testing, stakeholders could misallocate marketing budget by assuming Male shoppers spend significantly more per purchase. Statistical validation redirects strategy toward product preferences, seasonality, and customer retention.',
    recommendations: [
      'Protect stock availability, margins, and repeat demand for Laptop and Mobile.',
      'Investigate operational or promotional drivers behind the March/June peaks and the August–September dip.',
      'Compare city-level profitability and retention in Patna, Kolkata, Bengaluru, and Mumbai before scaling spend.',
      'Resolve the 33 missing Age/City values and review the 19 outlier transactions in context.',
      'Target marketing by RFM behavior and category preference rather than gender.',
      'Standardize AOV order-count definition and assign metric owners + review cadences.',
    ],
    challenges: [
      'Communicating statistical caveats (observational data, repeat customers affecting independence, partial Jan 2026) cleanly to non-technical executives.',
      'Documenting the 6-product catalog limit transparently where standard templates asked for "Top 10 Products."',
    ],
    learnings: [
      'A compelling analogy ("Business Health Check") makes hypothesis tests and data-quality audits intuitive for executives.',
      'Intellectual honesty—calling out partial months, denominator discrepancies, and sample-independence caveats—builds analytical trust.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    skills: [
      { name: 'Python', projects: ['Task 1', 'Task 2', 'Task 3', 'Task 4'] },
      { name: 'SQL', projects: ['Task 2'] },
      { name: 'C', projects: ['Academic Foundation (B.E. IT)'] },
      { name: 'C++', projects: ['Academic Foundation (B.E. IT)'] },
    ],
  },
  {
    category: 'Data Analysis',
    skills: [
      { name: 'Pandas & NumPy', projects: ['Task 1', 'Task 2', 'Task 3', 'Task 4'] },
      { name: 'Matplotlib & Seaborn', projects: ['Task 1', 'Task 2', 'Task 3', 'Task 4'] },
      { name: 'EDA & Profiling', projects: ['Task 1', 'Task 2', 'Task 3'] },
      { name: 'Statistical Analysis & Hypothesis Testing', projects: ['Task 1', 'Task 2', 'Task 4'] },
      { name: 'Data Cleaning & Validation', projects: ['Task 1', 'Task 3', 'Task 4'] },
      { name: 'Feature Engineering & RFM', projects: ['Task 1', 'Task 3'] },
    ],
  },
  {
    category: 'Business Intelligence',
    skills: [
      { name: 'Looker Studio', projects: ['Task 3'] },
      { name: 'KPI Development', projects: ['Task 2', 'Task 3', 'Task 4'] },
      { name: 'Dashboarding', projects: ['Task 2', 'Task 3'] },
      { name: 'Business Analysis', projects: ['Task 2', 'Task 3', 'Task 4'] },
      { name: 'Data Storytelling', projects: ['Task 4'] },
    ],
  },
  {
    category: 'Development Tools',
    skills: [
      { name: 'Git & GitHub', projects: ['Task 1', 'Task 2', 'Task 3', 'Task 4'] },
      { name: 'Google Colab', projects: ['Task 1', 'Task 2', 'Task 3', 'Task 4'] },
      { name: 'SQLite', projects: ['Task 2'] },
      { name: 'Jupyter Notebook & VS Code', projects: ['Task 1', 'Task 2', 'Task 3', 'Task 4'] },
    ],
  },
  {
    category: 'AI & Technology',
    skills: [
      { name: 'AI / ML Fundamentals', projects: ['Core Technical Interest'] },
      { name: 'Prompt Engineering', projects: ['Analytical Workflow Acceleration'] },
    ],
  },
];

export const KEY_LEARNINGS = [
  {
    pillar: 'Technical Rigor',
    title: 'Data Hygiene Before Visual Polish',
    description:
      'Discovering ORD100050 repeated across 9 rows and verifying Quantity × Unit_Price integrity proved that primary-key and denominator checks must come before KPI reporting.',
  },
  {
    pillar: 'Analytical Judgment',
    title: 'Statistical Validation Over Intuition',
    description:
      'Welch’s t-test (p = 0.495) overturned what looked like a gender revenue gap, while IQR flagging preserved 19 legitimate high-ticket transactions instead of blind deletion.',
  },
  {
    pillar: 'Business Communication',
    title: 'Decision-First Storytelling',
    description:
      'Translating RFM segments, monthly rhythm, and p-values into a clear "Business Health Check" deck bridges technical notebooks and executive action.',
  },
];
