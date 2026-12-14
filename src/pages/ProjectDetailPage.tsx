import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  X,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import { assetUrl } from '../utils/assets';
import { FourPointStar, RevealBlock } from '../components/MotionPrimitives';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = CASE_STUDIES.findIndex((p) => p.slug === slug);
  const project = CASE_STUDIES[projectIndex] ?? CASE_STUDIES[0];
  const resolvedIndex = projectIndex >= 0 ? projectIndex : 0;

  const prevProject = resolvedIndex > 0 ? CASE_STUDIES[resolvedIndex - 1] : null;
  const nextProject = resolvedIndex < CASE_STUDIES.length - 1 ? CASE_STUDIES[resolvedIndex + 1] : null;

  const [openCodeIdx, setOpenCodeIdx] = useState<number | null>(0);
  const [methodologyOpen, setMethodologyOpen] = useState(true);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  return (
    <main key={project.slug} className="min-h-screen pb-20">
      {/* Top Breadcrumb & Hero Banner */}
      <section className="border-b hairline-border bg-charcoal/45 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-muted hover:text-ivory transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-ruby" />
              Back to Internship Portfolio
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {CASE_STUDIES.map((cs) => (
                <Link
                  key={cs.id}
                  to={`/tasks/${cs.slug}`}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase border transition-colors ${
                    cs.slug === project.slug
                      ? 'bg-crimson border-ruby text-ivory'
                      : 'bg-obsidian/70 hairline-border text-muted hover:text-ivory'
                  }`}
                >
                  Task {cs.stageNumber}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-cyan">
                <FourPointStar className="w-3.5 h-3.5 text-ruby" />
                <span>{project.stageLabel}</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-ivory tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="font-mono text-xs uppercase tracking-widest text-ruby">{project.theme}</p>
              <p className="text-sm sm:text-base text-ivory/85 leading-relaxed max-w-3xl">{project.summary}</p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ivory text-obsidian hover:bg-ruby hover:text-ivory font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View GitHub Repository
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {project.lookerUrl && (
                  <a
                    href={project.lookerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan/40 bg-cyan/10 hover:bg-cyan/20 text-cyan font-mono text-xs uppercase tracking-wider transition-colors"
                  >
                    Live Looker Studio
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.colabUrl && (
                  <a
                    href={project.colabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border hairline-border bg-panel/70 hover:border-ivory/40 text-ivory font-mono text-xs uppercase tracking-wider transition-colors"
                  >
                    Colab Notebook
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.pptxPath && (
                  <a
                    href={assetUrl(project.pptxPath)}
                    download="ApexPlanet_Task4_Business_Health_Check_Story.pptx"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-ruby/50 bg-crimson/20 hover:bg-crimson/35 text-ivory font-mono text-xs uppercase tracking-wider transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download PPTX
                  </a>
                )}
              </div>
            </div>

            {/* Dataset & Metric Card */}
            <div className="lg:col-span-4 glass-panel rounded-2xl p-6 space-y-4 border-t-2 border-t-ruby">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {project.heroMetric.label}
                </div>
                <div className="font-display font-bold text-2xl text-ruby mt-0.5">
                  {project.heroMetric.value}
                </div>
                <div className="text-xs text-ivory/80 mt-1">{project.heroMetric.detail}</div>
              </div>

              <div className="border-t hairline-border pt-4 space-y-2.5 text-xs">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-cyan">
                  <Database className="w-3.5 h-3.5" />
                  Dataset Specification
                </div>
                <div>
                  <span className="text-muted">Source:</span>{' '}
                  <span className="text-ivory font-mono text-[11px]">{project.dataset.name}</span>
                </div>
                <div>
                  <span className="text-muted">Scale:</span>{' '}
                  <span className="text-ivory">{project.dataset.records}</span>
                </div>
                <div>
                  <span className="text-muted">Schema:</span>{' '}
                  <span className="text-ivory">{project.dataset.columns}</span>
                </div>
                <div>
                  <span className="text-muted">Window:</span>{' '}
                  <span className="text-ivory">{project.dataset.dateRange}</span>
                </div>
                <div className="text-[11px] text-muted italic pt-1">{project.dataset.notes}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Business-Friendly Summary: Problem, Objective, Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <RevealBlock className="lg:col-span-4 glass-panel rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ruby">
              <AlertTriangle className="w-4 h-4" />
              Business Problem
            </div>
            <p className="text-sm text-ivory/85 leading-relaxed">{project.businessProblem}</p>
          </RevealBlock>

          <RevealBlock delay={0.06} className="lg:col-span-4 glass-panel rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
              <Target className="w-4 h-4" />
              Analytical Objective
            </div>
            <p className="text-sm text-ivory/85 leading-relaxed">{project.objective}</p>
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-4 glass-panel rounded-2xl p-6 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ivory">Tools & Stack</div>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full border hairline-border bg-obsidian/70 font-mono text-xs text-ivory/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          </RevealBlock>
        </div>

        {/* Technical Deep Dive: Expandable Methodology & Code */}
        <RevealBlock className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-2xl text-ivory flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-cyan" />
              Technical Deep Dive: Methodology &amp; Implementation
            </h2>
          </div>

          {/* Expandable Methodology */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMethodologyOpen((v) => !v)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-panel/60 transition-colors"
            >
              <span className="font-display font-semibold text-base text-ivory">
                Step-by-Step Analytical Methodology ({project.methodology.length} Steps)
              </span>
              <ChevronDown
                className={`w-4 h-4 text-muted transition-transform ${methodologyOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {methodologyOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t hairline-border"
                >
                  <ol className="p-6 space-y-3">
                    {project.methodology.map((step, i) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-ivory/85 leading-relaxed">
                        <span className="font-mono text-xs text-ruby font-bold mt-0.5">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Expandable Code Snippets */}
          <div className="space-y-3">
            {project.codeSnippets.map((snippet, idx) => {
              const isOpen = openCodeIdx === idx;
              return (
                <div key={snippet.title} className="glass-panel rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenCodeIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-panel/60 transition-colors"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan mr-2">
                        {snippet.language}
                      </span>
                      <span className="font-display font-semibold text-base text-ivory">{snippet.title}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t hairline-border p-6 space-y-4 bg-obsidian/70"
                      >
                        <p className="text-xs text-muted">{snippet.description}</p>
                        <pre className="p-4 rounded-xl bg-obsidian border hairline-border overflow-x-auto font-mono text-xs text-ivory/90 leading-relaxed">
                          <code>{snippet.code}</code>
                        </pre>
                        {snippet.outputPreview && (
                          <div className="rounded-xl border border-cyan/25 bg-cyan/5 p-4">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan mb-1.5">
                              Verified Notebook / Query Output
                            </div>
                            <pre className="font-mono text-xs text-ivory/85 whitespace-pre-wrap">
                              {snippet.outputPreview}
                            </pre>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </RevealBlock>

        {/* Actual Visualizations Gallery (rendered immediately without scroll-reveal or lazy delay) */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-2xl text-ivory">
              Actual Project Visualizations
            </h2>
            <span className="font-mono text-xs text-muted">Click any chart to enlarge</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.charts.map((chart) => (
              <button
                key={chart.title}
                type="button"
                onClick={() => setLightboxImg({ src: assetUrl(chart.imagePath), title: chart.title })}
                className="text-left glass-panel glass-panel-hover rounded-2xl overflow-hidden group"
              >
                <div className="bg-obsidian/90 p-3 border-b hairline-border">
                  <img
                    src={assetUrl(chart.imagePath)}
                    alt={chart.title}
                    className="w-full h-64 object-contain rounded-lg group-hover:scale-[1.01] transition-transform"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-display font-semibold text-base text-ivory">{chart.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{chart.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Findings & Business Interpretation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <RevealBlock className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display font-bold text-xl text-ivory">Verified Analytical Findings</h2>
            <ul className="space-y-3">
              {project.findings.map((finding) => (
                <li key={finding} className="flex items-start gap-3 text-sm text-ivory/85 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-cyan flex-shrink-0 mt-1" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 space-y-4 border-l-2 border-l-ruby">
            <h2 className="font-display font-bold text-xl text-ivory">Business Interpretation</h2>
            <p className="text-sm text-ivory/85 leading-relaxed">{project.businessInterpretation}</p>
          </RevealBlock>
        </div>

        {/* Recommendations, Challenges & Learnings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RevealBlock className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-cyan">
              Actionable Recommendations
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ivory/85 leading-relaxed">
              {project.recommendations.map((rec) => (
                <li key={rec} className="flex items-start gap-2">
                  <span className="text-ruby font-bold">→</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </RevealBlock>

          <RevealBlock delay={0.06} className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ruby">
              Technical Challenges Solved
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ivory/85 leading-relaxed">
              {project.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2">
                  <span className="text-cyan font-bold">•</span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </RevealBlock>

          <RevealBlock delay={0.12} className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ivory flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-cyan" />
              Key Learnings
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ivory/85 leading-relaxed">
              {project.learnings.map((ln) => (
                <li key={ln} className="flex items-start gap-2">
                  <span className="text-ruby font-bold">✓</span>
                  <span>{ln}</span>
                </li>
              ))}
            </ul>
          </RevealBlock>
        </div>

        {/* Sequential Stage Navigation */}
        <div className="pt-6 border-t hairline-border flex flex-wrap items-center justify-between gap-4">
          {prevProject ? (
            <Link
              to={`/tasks/${prevProject.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border hairline-border bg-panel/70 hover:border-ruby text-xs font-mono uppercase tracking-wider text-ivory transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-ruby" />
              Task {prevProject.stageNumber}: {prevProject.shortTitle}
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border hairline-border bg-panel/70 hover:border-ruby text-xs font-mono uppercase tracking-wider text-ivory transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-ruby" />
              Internship Home
            </Link>
          )}

          {nextProject ? (
            <Link
              to={`/tasks/${nextProject.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-crimson hover:bg-ruby text-xs font-mono uppercase tracking-wider text-ivory transition-colors"
            >
              Next — Task {nextProject.stageNumber}: {nextProject.shortTitle}
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-crimson hover:bg-ruby text-xs font-mono uppercase tracking-wider text-ivory transition-colors"
            >
              Back to Internship Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </section>

      {/* Chart Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full glass-panel rounded-2xl p-4 sm:p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-base text-ivory">{lightboxImg.title}</span>
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  className="p-2 rounded-lg border hairline-border text-ivory hover:border-ruby"
                  aria-label="Close enlarged chart"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="w-full max-h-[78vh] object-contain rounded-lg bg-obsidian"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
