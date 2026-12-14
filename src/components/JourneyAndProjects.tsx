import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Layers, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import { assetUrl } from '../utils/assets';
import { RevealBlock } from './MotionPrimitives';

export function JourneyAndProjects() {
  const [activeStage, setActiveStage] = useState(0);
  const currentStage = CASE_STUDIES[activeStage];

  return (
    <section id="journey" className="border-b hairline-border py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
              02 / INTERNSHIP ANALYTICAL JOURNEY
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
              Four Connected Internship Tasks From Raw Data to Decisions
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Select any internship task to trace how cleaning, SQL exploration, RFM dashboarding, and statistical
            storytelling build sequentially on the ApexPlanet sales dataset.
          </p>
        </RevealBlock>

        {/* Split Layout inspired by Reference #2: Left Interactive Process Timeline + Right Stage Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Vertical Numbered Timeline (01–04) */}
          <div className="lg:col-span-5 space-y-3 relative">
            <div className="hidden sm:block absolute left-7 top-8 bottom-8 w-px bg-ivory/10 pointer-events-none" />
            {CASE_STUDIES.map((study, index) => {
              const isSelected = index === activeStage;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveStage(index)}
                  className={`w-full text-left relative flex items-start gap-4 p-4 sm:p-5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-panel border-ruby/60 shadow-lg shadow-crimson/15'
                      : 'bg-obsidian/55 hairline-border hover:border-ivory/30'
                  }`}
                >
                  <div
                    className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-colors ${
                      isSelected
                        ? 'bg-crimson text-ivory border-ruby'
                        : 'bg-charcoal text-muted border-ivory/15'
                    }`}
                  >
                    {study.stageNumber}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-cyan">
                      {study.stageLabel}
                    </div>
                    <h3 className="font-display font-semibold text-base text-ivory truncate">
                      {study.shortTitle} — {study.title}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2">{study.theme}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Active Stage Spotlight Card */}
          <motion.div
            key={currentStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline-border pb-4">
              <div>
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-ruby">
                  {currentStage.stageLabel}
                </span>
                <h3 className="font-display font-bold text-2xl text-ivory mt-1">
                  {currentStage.title}
                </h3>
              </div>
              <div className="telemetry-pill px-3 py-1.5 rounded-lg text-right">
                <div className="font-mono text-[10px] uppercase opacity-80">{currentStage.heroMetric.label}</div>
                <div className="font-display font-bold text-sm">{currentStage.heroMetric.value}</div>
              </div>
            </div>

            <p className="text-sm text-ivory/85 leading-relaxed">{currentStage.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentStage.findings.slice(0, 4).map((finding) => (
                <div
                  key={finding}
                  className="flex items-start gap-2.5 rounded-xl border hairline-border bg-obsidian/65 p-3.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-ivory/85 leading-relaxed">{finding}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {currentStage.tools.slice(0, 5).map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-md bg-obsidian border hairline-border font-mono text-[10px] text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <Link
                to={`/tasks/${currentStage.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-crimson hover:bg-ruby text-ivory font-mono text-xs tracking-wider uppercase transition-colors"
              >
                Open Task {currentStage.stageNumber} Breakdown
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Internship Task Showcase Grid (4 Detailed Task Cards) */}
        <div id="tasks" className="pt-8 space-y-8">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                03 / INTERNSHIP TASK SHOWCASE
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
                ApexPlanet Internship Tasks (01–04)
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <Layers className="w-4 h-4 text-cyan" />
              Click any task for full methodology, code &amp; visuals
            </span>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CASE_STUDIES.map((project, idx) => (
              <RevealBlock
                key={project.id}
                delay={idx * 0.06}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Task Visual Preview */}
                  <div className="relative h-56 sm:h-64 bg-obsidian border-b hairline-border overflow-hidden group">
                    <img
                      src={assetUrl(project.previewImage)}
                      alt={`${project.title} visualization preview`}
                      className="w-full h-full object-cover object-top opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-obsidian/85 backdrop-blur-md border hairline-border font-mono text-[11px] text-ivory">
                        TASK {project.stageNumber}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-crimson/90 font-mono text-[10px] tracking-wider uppercase text-ivory">
                        {project.shortTitle}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-cyan">
                        {project.theme}
                      </div>
                      <h3 className="font-display font-bold text-xl text-ivory mt-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted mt-2 leading-relaxed">{project.tagline}</p>
                    </div>

                    {/* Key Finding Callout */}
                    <div className="rounded-xl border border-ruby/30 bg-crimson/10 p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ruby mb-1">
                        Verified Key Finding
                      </div>
                      <p className="text-xs text-ivory/90 leading-relaxed">{project.keyFinding}</p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full border hairline-border bg-obsidian/80 font-mono text-[10px] text-ivory/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 border-t hairline-border bg-obsidian/50 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/tasks/${project.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ivory text-obsidian hover:bg-ruby hover:text-ivory font-mono text-xs font-semibold tracking-wider uppercase transition-colors"
                  >
                    Explore Task
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ivory transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Repository
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
