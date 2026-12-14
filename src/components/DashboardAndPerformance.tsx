import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  BarChart3,
  ExternalLink,
  FileText,
  Filter,
  Info,
  MonitorPlay,
  TrendingUp,
} from 'lucide-react';
import {
  MONTHLY_REVENUE_DATA,
  PROFILE,
  TASK4_KPI_METRICS,
} from '../data/portfolioData';
import { assetUrl, formatINR } from '../utils/assets';
import { AnimatedMetricCounter, RevealBlock } from './MotionPrimitives';

type DashboardView = 'embed' | 'executive-preview' | 'customer-preview';

export function DashboardAndPerformance() {
  const [viewMode, setViewMode] = useState<DashboardView>('embed');

  return (
    <section id="dashboard" className="border-b hairline-border py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* SECTION F: INTERACTIVE LOOKER STUDIO DASHBOARD (TASK 3) */}
        <div className="space-y-8">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                05 / INTERACTIVE DASHBOARDING — TASK 3
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
                Making Business Performance Visible in Looker Studio
              </h2>
            </div>
            <a
              href={PROFILE.lookerStudio.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-crimson hover:bg-ruby text-ivory font-mono text-xs tracking-wider uppercase transition-colors self-start lg:self-auto"
            >
              Launch Live Looker Studio
              <ExternalLink className="w-4 h-4" />
            </a>
          </RevealBlock>

          {/* Filters & Analytical Dimensions Bar */}
          <RevealBlock className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan mr-1">
                  <Filter className="w-3.5 h-3.5" />
                  Dashboard Filters:
                </span>
                {PROFILE.lookerStudio.filters.map((f) => (
                  <span
                    key={f}
                    className="px-3 py-1 rounded-full border hairline-border bg-obsidian/70 font-mono text-[11px] text-ivory"
                  >
                    {f}
                  </span>
                ))}
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex flex-wrap rounded-xl border hairline-border p-1 bg-obsidian">
                <button
                  type="button"
                  onClick={() => setViewMode('embed')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] transition-colors ${
                    viewMode === 'embed' ? 'bg-crimson text-ivory' : 'text-muted hover:text-ivory'
                  }`}
                >
                  <MonitorPlay className="w-3.5 h-3.5" />
                  Live Interactive Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('executive-preview')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] transition-colors ${
                    viewMode === 'executive-preview' ? 'bg-crimson text-ivory' : 'text-muted hover:text-ivory'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Executive Overview (Static Export)
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('customer-preview')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] transition-colors ${
                    viewMode === 'customer-preview' ? 'bg-crimson text-ivory' : 'text-muted hover:text-ivory'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Customer Insights (Static Export)
                </button>
              </div>
            </div>

            {/* Viewport */}
            <div className="rounded-xl overflow-hidden border hairline-border bg-obsidian">
              {viewMode === 'embed' && (
                <div className="space-y-0">
                  <div className="relative w-full aspect-[16/10] min-h-[480px] bg-charcoal">
                    <iframe
                      title="Ananya Kanchan — ApexPlanet Looker Studio Dashboard"
                      src={PROFILE.lookerStudio.embedUrl}
                      className="w-full h-full border-0"
                      allowFullScreen
                      sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    />
                  </div>
                  <div className="px-4 py-3 bg-panel/80 border-t hairline-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <span>
                      Live interactive Looker Studio report connected to your 23-column RFM Google Sheets dataset. Use
                      the static export tabs above if your browser blocks third-party embeds.
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <a
                        href={assetUrl('assets/task3/Executive_Overview.pdf')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan hover:underline"
                      >
                        Executive PDF ↗
                      </a>
                      <a
                        href={assetUrl('assets/task3/Customer_Insights.pdf')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan hover:underline"
                      >
                        Customer PDF ↗
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {viewMode === 'executive-preview' && (
                <div className="p-4 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-ivory">
                      Static Looker Studio Export — Page 1: Executive Overview (use button above for live interactive filters)
                    </span>
                    <a
                      href={assetUrl('assets/task3/Executive_Overview.pdf')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-cyan hover:underline"
                    >
                      Open Original PDF ↗
                    </a>
                  </div>
                  <img
                    src={assetUrl('assets/task3/Executive_Overview.png')}
                    alt="Looker Studio Executive Overview static export showing ₹139,399,439.65 revenue, 1,000 records, 5,435 units, and 947 customers"
                    className="w-full rounded-lg border hairline-border"
                  />
                </div>
              )}

              {viewMode === 'customer-preview' && (
                <div className="p-4 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-ivory">
                      Static Looker Studio Export — Page 2: Customer Insights (use button above for live interactive filters)
                    </span>
                    <a
                      href={assetUrl('assets/task3/Customer_Insights.pdf')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-cyan hover:underline"
                    >
                      Open Original PDF ↗
                    </a>
                  </div>
                  <img
                    src={assetUrl('assets/task3/Customer_Insights.png')}
                    alt="Looker Studio Customer Insights static export showing RFM segment breakdown and Top 10 Customers"
                    className="w-full rounded-lg border hairline-border"
                  />
                  <div className="flex items-start gap-2 text-xs text-muted bg-panel/60 rounded-lg p-3 border hairline-border">
                    <Info className="w-4 h-4 text-cyan flex-shrink-0 mt-0.5" />
                    <span>
                      Note: The exported Looker Studio PDF scorecard displays summed Recency (174,711), whereas Python
                      verified the true mean customer recency as <strong className="text-ivory">178.78 days</strong>{' '}
                      across 947 unique customers.
                    </span>
                  </div>
                </div>
              )}
            </div>
          </RevealBlock>
        </div>

        {/* SECTION G: BUSINESS PERFORMANCE KPI SHOWCASE (TASK 4) */}
        <div className="space-y-8">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                06 / BUSINESS PERFORMANCE — TASK 4
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
                Executive Vital Signs & Revenue Rhythm
              </h2>
            </div>
            <span className="font-mono text-xs text-muted flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-cyan" />
              Jan 2025 – Jan 2026 • 5,435 Units Sold
            </span>
          </RevealBlock>

          {/* 4 Animated KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <RevealBlock className="glass-panel rounded-2xl p-6 border-t-2 border-t-ruby space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Total Revenue</div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-ivory">
                <AnimatedMetricCounter
                  value={TASK4_KPI_METRICS.totalRevenue}
                  decimals={2}
                  prefix="₹"
                  indianFormat
                />
              </div>
              <p className="text-xs text-muted">
                ₹13.94 Crore cumulative sales across Electronics (36.4%), Education, Grocery, Furniture & Fashion.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.05} className="glass-panel rounded-2xl p-6 border-t-2 border-t-cyan space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Total Orders</div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-ivory">
                <AnimatedMetricCounter value={TASK4_KPI_METRICS.totalOrders} />
              </div>
              <p className="text-xs text-muted">
                992 unique Order_IDs across 1,000 transaction rows (ORD100050 appears 9 times).
              </p>
            </RevealBlock>

            <RevealBlock delay={0.1} className="glass-panel rounded-2xl p-6 border-t-2 border-t-violet space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Unique Customers</div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-ivory">
                <AnimatedMetricCounter value={TASK4_KPI_METRICS.uniqueCustomers} />
              </div>
              <p className="text-xs text-muted">
                52 repeat customers (5.49% Repeat Rate); 222 High-Value accounts generate 50.32% of revenue.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.15} className="glass-panel rounded-2xl p-6 border-t-2 border-t-ruby space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Average Order Value</div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-ruby">
                <AnimatedMetricCounter
                  value={TASK4_KPI_METRICS.averageOrderValue}
                  decimals={2}
                  prefix="₹"
                  indianFormat
                />
              </div>
              <p className="text-xs text-muted">
                ₹13,93,99,439.65 ÷ 992 orders (vs. ₹1,39,399.44 per 1,000 line records—audited in Slide 3).
              </p>
            </RevealBlock>
          </div>

          {/* Monthly Revenue Trend Chart */}
          <RevealBlock className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-lg text-ivory">
                  Monthly Revenue Trajectory (2025 – Jan 2026*)
                </h3>
                <p className="text-xs text-muted mt-0.5">
                  Peak full month: March 2025 (₹1.31 Cr) • Lowest full month: September 2025 (₹91.80 Lakh) • *Jan 2026
                  contains partial data (Jan 1 only: ₹8.09 Lakh)
                </p>
              </div>
              <span className="telemetry-pill px-3 py-1 rounded-full font-mono text-[10px]">
                VERIFIED TIME SERIES
              </span>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_REVENUE_DATA} margin={{ top: 10, right: 16, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C93842" stopOpacity={0.55} />
                      <stop offset="95%" stopColor="#C93842" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(242,236,225,0.08)" />
                  <XAxis dataKey="label" stroke="#9A8F8A" tick={{ fontSize: 11 }} />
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
                    formatter={(v: number) => [formatINR(v), 'Monthly Revenue']}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#C93842"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#revGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
