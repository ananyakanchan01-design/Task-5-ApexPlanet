import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Database,
  FlaskConical,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CATEGORY_REVENUE_DATA,
  CITY_REVENUE_DATA,
  CORRELATION_DATA,
  RFM_SEGMENTS_DATA,
  TASK1_MISSING_COMPARISON,
  TASK1_PROFILING_METRICS,
} from '../data/portfolioData';
import { formatCrores, formatINR } from '../utils/assets';
import { RevealBlock } from './MotionPrimitives';

const PIPELINE_STEPS = [
  { id: 'raw', label: 'RAW DATA', desc: '1,000 × 12 Excel export' },
  { id: 'cleaning', label: 'CLEANING', desc: '33 nulls resolved, 19 outliers flagged' },
  { id: 'exploration', label: 'EXPLORATION', desc: 'Correlations & 7 SQL queries' },
  { id: 'analysis', label: 'ANALYSIS', desc: 'RFM segmentation & Welch t-test' },
  { id: 'dashboard', label: 'DASHBOARD', desc: '5-filter Looker Studio BI' },
  { id: 'decisions', label: 'DECISIONS', desc: '6 evidence-based prescriptions' },
];

type LabTab = 'questions' | 'cleaning' | 'rfm';
type BusinessQuestion = 'category' | 'city' | 'correlation';

const ILLUSTRATIVE_SAMPLE_ROWS = {
  raw: [
    { order: 'ORD100050', city: 'null', age: 'NaN', product: ' laptop ', sales: '₹4,92,174.10', flag: 'Unchecked' },
    { order: 'ORD100002', city: 'bengaluru ', age: '30.0', product: 'rice', sales: '₹19,808.39', flag: 'Unchecked' },
    { order: 'ORD100050', city: 'pune', age: 'NaN', product: 'MOBILE', sales: '₹1,45,200.00', flag: 'Unchecked' },
  ],
  cleaned: [
    { order: 'ORD100050 (TRX0599)', city: 'Unknown', age: '41 (Median)', product: 'Laptop', sales: '₹4,92,174.10', flag: 'Outlier Flagged' },
    { order: 'ORD100002 (TRX0001)', city: 'Bengaluru', age: '30', product: 'Rice', sales: '₹19,808.39', flag: 'Verified' },
    { order: 'ORD100050 (TRX0049)', city: 'Pune', age: '41 (Median)', product: 'Mobile', sales: '₹1,45,200.00', flag: 'Dup Order_ID Flag' },
  ],
};

export function DataIntelligenceLab() {
  const [activePipeline, setActivePipeline] = useState(0);
  const [activeTab, setActiveTab] = useState<LabTab>('questions');
  const [question, setQuestion] = useState<BusinessQuestion>('category');
  const [cleaningMode, setCleaningMode] = useState<'raw' | 'cleaned'>('cleaned');

  return (
    <section id="lab" className="border-b hairline-border bg-charcoal/40 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-cyan">
              <FlaskConical className="w-4 h-4" />
              <span>04 / SIGNATURE INTERACTIVE WORKSPACE</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
              THE DATA INTELLIGENCE LAB
            </h2>
          </div>
          <p className="text-sm text-muted max-w-xl">
            Step through how a data analyst turns raw tables into executive clarity. Verified ApexPlanet internship
            metrics are kept strictly distinct from conceptual demonstrations.
          </p>
        </RevealBlock>

        {/* Animated 6-Stage Data Flow Bar */}
        <RevealBlock className="glass-panel rounded-2xl p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted">
              ANALYTICAL WORKFLOW STREAM
            </span>
            <span className="telemetry-pill px-2.5 py-0.5 rounded-full font-mono text-[10px]">
              CLICK STAGE TO INSPECT
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {PIPELINE_STEPS.map((step, i) => {
              const active = i === activePipeline;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setActivePipeline(i);
                    if (step.id === 'cleaning') setActiveTab('cleaning');
                    else if (step.id === 'analysis') setActiveTab('rfm');
                    else setActiveTab('questions');
                  }}
                  className={`relative text-left p-3.5 rounded-xl border transition-all ${
                    active
                      ? 'bg-crimson/20 border-ruby text-ivory shadow-lg shadow-crimson/15'
                      : 'bg-obsidian/70 hairline-border text-muted hover:text-ivory hover:border-ivory/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-cyan">0{i + 1}</span>
                    {i < PIPELINE_STEPS.length - 1 && (
                      <ArrowRight className="hidden lg:block w-3 h-3 text-muted/60" />
                    )}
                  </div>
                  <div className="font-display font-bold text-xs tracking-wider uppercase text-ivory">
                    {step.label}
                  </div>
                  <div className="text-[11px] text-muted mt-1 leading-snug">{step.desc}</div>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Lab Mode Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('questions')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider border transition-colors ${
              activeTab === 'questions'
                ? 'bg-ivory text-obsidian border-ivory font-semibold'
                : 'bg-panel/60 text-muted hairline-border hover:text-ivory'
            }`}
          >
            Business Question Explorer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cleaning')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider border transition-colors ${
              activeTab === 'cleaning'
                ? 'bg-ivory text-obsidian border-ivory font-semibold'
                : 'bg-panel/60 text-muted hairline-border hover:text-ivory'
            }`}
          >
            Data Cleaning Sandbox
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rfm')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider border transition-colors ${
              activeTab === 'rfm'
                ? 'bg-ivory text-obsidian border-ivory font-semibold'
                : 'bg-panel/60 text-muted hairline-border hover:text-ivory'
            }`}
          >
            RFM & KPI Explorer
          </button>
        </div>

        {/* Workspace Panels */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel rounded-2xl p-6 sm:p-8"
        >
          {activeTab === 'questions' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-[10px] uppercase text-emerald-300">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified Internship Data
                </div>
                <h3 className="font-display font-bold text-xl text-ivory">
                  Interactive Analytical Query Console
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Select a business question investigated in Tasks 2–4 to inspect the verified dataset breakdown and
                  analytical takeaway.
                </p>

                <div className="space-y-2">
                  {[
                    { id: 'category' as const, label: 'Which product categories drive revenue?' },
                    { id: 'city' as const, label: 'How does revenue distribute across cities?' },
                    { id: 'correlation' as const, label: 'What actually correlates with Total_Sales?' },
                  ].map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQuestion(q.id)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all ${
                        question === q.id
                          ? 'bg-crimson/20 border-ruby text-ivory'
                          : 'bg-obsidian/60 hairline-border text-muted hover:text-ivory'
                      }`}
                    >
                      <span className="font-mono text-[10px] text-cyan block mb-0.5">QUERY // {q.id.toUpperCase()}</span>
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="rounded-xl border hairline-border bg-obsidian/70 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-ivory uppercase tracking-wider">
                      {question === 'category' && 'Category Revenue Contribution (₹)'}
                      {question === 'city' && 'City-Wise Revenue Distribution (₹)'}
                      {question === 'correlation' && 'Pearson Correlation (r) vs. Variables'}
                    </span>
                    <span className="font-mono text-[11px] text-cyan">n = 1,000 records</span>
                  </div>

                  <div className="h-72 w-full">
                    {question === 'category' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={CATEGORY_REVENUE_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,236,225,0.08)" />
                          <XAxis dataKey="category" stroke="#9A8F8A" tick={{ fontSize: 12 }} />
                          <YAxis
                            stroke="#9A8F8A"
                            tick={{ fontSize: 11 }}
                            tickFormatter={(v) => `₹${(v / 10000000).toFixed(1)}Cr`}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#120D0E',
                              borderColor: 'rgba(201,56,66,0.5)',
                              borderRadius: '10px',
                              fontSize: '12px',
                            }}
                            formatter={(v: number) => [formatINR(v), 'Total Revenue']}
                          />
                          <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                            {CATEGORY_REVENUE_DATA.map((entry, idx) => (
                              <Cell key={entry.category} fill={idx === 0 ? '#C93842' : '#38BDF8'} fillOpacity={idx === 0 ? 0.95 : 0.72} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                    {question === 'city' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={CITY_REVENUE_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,236,225,0.08)" />
                          <XAxis dataKey="city" stroke="#9A8F8A" tick={{ fontSize: 11 }} />
                          <YAxis
                            stroke="#9A8F8A"
                            tick={{ fontSize: 11 }}
                            tickFormatter={(v) => `₹${(v / 10000000).toFixed(1)}Cr`}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#120D0E',
                              borderColor: 'rgba(56,189,248,0.45)',
                              borderRadius: '10px',
                              fontSize: '12px',
                            }}
                            formatter={(v: number) => [formatINR(v), 'City Revenue']}
                          />
                          <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                            {CITY_REVENUE_DATA.map((entry) => (
                              <Cell
                                key={entry.city}
                                fill={entry.city === 'Patna' ? '#C93842' : entry.city === 'Unknown' ? '#9A8F8A' : '#818CF8'}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}

                    {question === 'correlation' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={CORRELATION_DATA} layout="vertical" margin={{ top: 5, right: 24, left: 40, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,236,225,0.08)" />
                          <XAxis type="number" domain={[-0.2, 0.8]} stroke="#9A8F8A" tick={{ fontSize: 11 }} />
                          <YAxis dataKey="pair" type="category" width={150} stroke="#9A8F8A" tick={{ fontSize: 11 }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#120D0E',
                              borderColor: 'rgba(201,56,66,0.5)',
                              borderRadius: '10px',
                              fontSize: '12px',
                            }}
                            formatter={(v: number) => [v.toFixed(4), 'Pearson r']}
                          />
                          <Bar dataKey="r" radius={[0, 6, 6, 0]}>
                            {CORRELATION_DATA.map((item) => (
                              <Cell key={item.pair} fill={item.r > 0.5 ? '#C93842' : '#38BDF8'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border hairline-border bg-panel/70 p-4 text-xs text-ivory/85 leading-relaxed">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ruby mr-2">Analyst Insight:</span>
                  {question === 'category' &&
                    'Electronics accounts for 36.43% (₹5.08 Cr) of revenue—led almost equally by Laptop (₹2.54 Cr) and Mobile (₹2.53 Cr).'}
                  {question === 'city' &&
                    'Patna leads at ₹1.93 Cr across 135 records, closely followed by Kolkata, Bengaluru, and Mumbai (~₹1.88 Cr each). Note: 13 records lack city metadata (₹15.41 Lakh under Unknown).'}
                  {question === 'correlation' &&
                    'Unit_Price (r = 0.6828) and Quantity (r = 0.6476) drive Total_Sales, whereas Customer Age (r = 0.0015) has virtually zero relationship with order value.'}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cleaning' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Verified Task 1 Audit */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-[10px] uppercase text-emerald-300">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Task 1 Audit Results
                  </div>
                  <h3 className="font-display font-bold text-xl text-ivory">
                    Initial Profiling vs. Cleaned State
                  </h3>
                  <div className="overflow-x-auto rounded-xl border hairline-border">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-obsidian text-muted font-mono uppercase text-[10px]">
                        <tr>
                          <th className="p-3">Quality Check</th>
                          <th className="p-3">Initial</th>
                          <th className="p-3">Final</th>
                          <th className="p-3">Resolution</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ivory/10">
                        {TASK1_PROFILING_METRICS.map((row) => (
                          <tr key={row.check} className="hover:bg-obsidian/40">
                            <td className="p-3 font-medium text-ivory">{row.check}</td>
                            <td className="p-3 font-mono text-muted">{row.initial}</td>
                            <td className="p-3 font-mono text-cyan">{row.final}</td>
                            <td className="p-3 font-mono text-[11px] text-ruby">{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Illustrative Conceptual Cleaning Demo (Explicitly Labeled) */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/35 font-mono text-[10px] uppercase text-amber-300">
                      <Sparkles className="w-3 h-3" />
                      Illustrative Conceptual Demo
                    </div>
                    <div className="inline-flex rounded-lg border hairline-border p-0.5 bg-obsidian">
                      <button
                        type="button"
                        onClick={() => setCleaningMode('raw')}
                        className={`px-3 py-1 rounded-md font-mono text-[11px] transition-colors ${
                          cleaningMode === 'raw' ? 'bg-crimson text-ivory' : 'text-muted hover:text-ivory'
                        }`}
                      >
                        Raw State
                      </button>
                      <button
                        type="button"
                        onClick={() => setCleaningMode('cleaned')}
                        className={`px-3 py-1 rounded-md font-mono text-[11px] transition-colors ${
                          cleaningMode === 'cleaned' ? 'bg-cyan/25 text-cyan' : 'text-muted hover:text-ivory'
                        }`}
                      >
                        After Cleaning
                      </button>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-ivory">
                    Interactive Cleaning Transformation Preview
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    Conceptual illustration demonstrating how Task 1’s Pandas rules (text trimming, title-casing, median
                    Age imputation = 41, Unknown city fill, and non-destructive IQR/Order_ID flagging) standardize rows.
                  </p>

                  <div className="overflow-x-auto rounded-xl border hairline-border bg-obsidian/80">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-panel font-mono text-[10px] uppercase text-muted">
                        <tr>
                          <th className="p-3">Order / TRX</th>
                          <th className="p-3">City</th>
                          <th className="p-3">Age</th>
                          <th className="p-3">Product</th>
                          <th className="p-3">Audit Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ivory/10 font-mono text-[11px]">
                        {ILLUSTRATIVE_SAMPLE_ROWS[cleaningMode].map((r, i) => (
                          <tr key={i}>
                            <td className="p-3 text-ivory">{r.order}</td>
                            <td className={`p-3 ${r.city === 'null' ? 'text-ruby' : 'text-cyan'}`}>{r.city}</td>
                            <td className={`p-3 ${r.age === 'NaN' ? 'text-ruby' : 'text-ivory'}`}>{r.age}</td>
                            <td className="p-3 text-ivory/85">{r.product}</td>
                            <td className="p-3 text-emerald-300">{r.flag}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Missingness visual chart */}
                  <div className="rounded-xl border hairline-border bg-obsidian/70 p-4">
                    <div className="font-mono text-[10px] uppercase text-muted mb-2">
                      Verified Missing Cell Resolution (33 → 0)
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {TASK1_MISSING_COMPARISON.map((item) => (
                        <div key={item.field} className="p-2.5 rounded-lg bg-panel/70 border hairline-border">
                          <div className="font-mono text-[11px] text-ivory">{item.field}</div>
                          <div className="font-display font-bold text-sm text-ruby mt-0.5">
                            {item.missingBefore} → {item.missingAfter}
                          </div>
                          <div className="text-[10px] text-muted mt-0.5">{item.strategy}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rfm' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-[10px] uppercase text-emerald-300">
                  <Activity className="w-3 h-3" />
                  Verified Task 3 RFM Model
                </div>
                <h3 className="font-display font-bold text-xl text-ivory">
                  947 Customers Segmented by Recency, Frequency & Monetary Value
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Reference date <span className="font-mono text-ivory">2026-01-02</span>. High-Value threshold set at
                  the 75th percentile of customer spend (<span className="font-mono text-ivory">₹2,14,435.46</span>).
                </p>

                <div className="space-y-2.5">
                  {RFM_SEGMENTS_DATA.map((seg) => (
                    <div key={seg.segment} className="rounded-xl border hairline-border bg-obsidian/70 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-semibold text-sm text-ivory">{seg.segment}</span>
                        <span className="font-mono text-xs text-cyan">{seg.share.toFixed(2)}% rev</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 text-[11px] font-mono text-muted">
                        <span>{seg.customers} customers</span>
                        <span>{formatCrores(seg.revenue)}</span>
                        <span>Avg Recency: {seg.avgRecency.toFixed(1)}d</span>
                      </div>
                      <div className="text-[10px] text-muted/80 mt-1">{seg.rule}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-xl border hairline-border bg-obsidian/70 p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-ivory">
                      Revenue Share by RFM Customer Segment
                    </span>
                    <span className="font-mono text-[11px] text-ruby flex items-center gap-1">
                      <Database className="w-3.5 h-3.5" />
                      5.49% Repeat Customer Rate
                    </span>
                  </div>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={RFM_SEGMENTS_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,236,225,0.08)" />
                        <XAxis dataKey="segment" stroke="#9A8F8A" tick={{ fontSize: 10 }} />
                        <YAxis
                          stroke="#9A8F8A"
                          tick={{ fontSize: 11 }}
                          tickFormatter={(v) => `₹${(v / 10000000).toFixed(1)}Cr`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#120D0E',
                            borderColor: 'rgba(201,56,66,0.5)',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                          formatter={(v: number) => [formatINR(v), 'Segment Revenue']}
                        />
                        <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                          {RFM_SEGMENTS_DATA.map((s, idx) => (
                            <Cell key={s.segment} fill={idx === 0 ? '#C93842' : idx === 1 ? '#38BDF8' : '#818CF8'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl border border-cyan/25 bg-cyan/5 p-4 flex items-start gap-3">
                  <Terminal className="w-4 h-4 text-cyan flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-ivory/85 leading-relaxed">
                    <strong>Retention Leverage:</strong> Only 52 of 947 customers made repeat purchases (5.49%). Re-engaging
                    the 26 <span className="text-ruby">At Risk</span> repeat buyers (₹81.71 Lakh) and converting the 70{' '}
                    <span className="text-cyan">Recent</span> buyers (recency ≤ 30 days) offers immediate LTV expansion.
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
