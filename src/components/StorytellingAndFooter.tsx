import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Presentation,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  KEY_LEARNINGS,
  PROFILE,
  SKILL_GROUPS,
  TASK4_KPI_METRICS,
  TASK4_SLIDES,
} from '../data/portfolioData';
import { assetUrl, formatINR } from '../utils/assets';
import { FourPointStar, RevealBlock } from './MotionPrimitives';

export function StorytellingAndFooter() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const slide = TASK4_SLIDES[slideIdx];
  const welch = TASK4_KPI_METRICS.welchTest;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: mailto link remains clickable
    }
  };

  return (
    <>
      {/* SECTION H: DATA STORYTELLING & PRESENTATION SHOWCASE */}
      <section id="storytelling" className="border-b hairline-border bg-charcoal/35 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                07 / DATA STORYTELLING & STATISTICAL VALIDATION — TASK 4
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
                The Business Health Check — Executive Narrative
              </h2>
            </div>
            <a
              href={assetUrl('assets/task4/ApexPlanet_Task4_Business_Health_Check_Story.pptx')}
              download="ApexPlanet_Task4_Business_Health_Check_Story.pptx"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-ivory text-obsidian hover:bg-ruby hover:text-ivory font-mono text-xs font-semibold tracking-wider uppercase transition-colors self-start lg:self-auto"
            >
              <Download className="w-4 h-4" />
              Download Real PPTX (12 Slides)
            </a>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive 12-Slide Presentation Viewer */}
            <RevealBlock className="lg:col-span-8 glass-panel rounded-2xl overflow-hidden">
              <div className="px-5 py-3.5 border-b hairline-border bg-obsidian/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs text-ivory">
                  <Presentation className="w-4 h-4 text-ruby" />
                  <span>Interactive Deck Preview</span>
                  <span className="text-muted">•</span>
                  <span className="text-cyan">
                    Slide {slide.slideNumber} / {TASK4_SLIDES.length}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i > 0 ? i - 1 : TASK4_SLIDES.length - 1))}
                    className="p-1.5 rounded-lg border hairline-border hover:border-ruby text-ivory transition-colors"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i < TASK4_SLIDES.length - 1 ? i + 1 : 0))}
                    className="p-1.5 rounded-lg border hairline-border hover:border-ruby text-ivory transition-colors"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Slide Canvas */}
              <motion.div
                key={slide.slideNumber}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8 space-y-6 bg-gradient-to-br from-obsidian via-charcoal to-obsidian min-h-[340px] flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-ruby">
                      {slide.kicker}
                    </span>
                    <FourPointStar className="w-3.5 h-3.5 text-ruby" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-ivory leading-tight">
                      {slide.title}
                    </h3>
                    <p className="text-sm text-muted mt-2">{slide.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {slide.highlights.map((h) => (
                      <div key={h.label} className="rounded-xl border hairline-border bg-panel/75 p-4">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">{h.label}</div>
                        <div className="font-display font-bold text-lg text-ivory mt-1">{h.value}</div>
                        {h.note && <div className="text-[11px] text-muted mt-1">{h.note}</div>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t hairline-border">
                  <div className="text-xs text-ivory/90 leading-relaxed">
                    <span className="font-mono text-[10px] uppercase text-ruby mr-2">Executive Takeaway:</span>
                    {slide.takeaway}
                  </div>
                  <div className="rounded-lg bg-obsidian/70 border hairline-border px-3.5 py-2.5 text-[11px] text-muted italic">
                    “{slide.speakerExcerpt}”
                  </div>
                </div>
              </motion.div>

              {/* Slide Thumbnail Strip */}
              <div className="px-5 py-3 border-t hairline-border bg-obsidian/70 flex items-center gap-1.5 overflow-x-auto">
                {TASK4_SLIDES.map((s, idx) => (
                  <button
                    key={s.slideNumber}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`flex-shrink-0 px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                      idx === slideIdx
                        ? 'bg-crimson text-ivory font-semibold'
                        : 'bg-panel/60 text-muted hover:text-ivory'
                    }`}
                  >
                    {String(s.slideNumber).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </RevealBlock>

            {/* Right: Welch's Hypothesis Validation Card */}
            <RevealBlock delay={0.1} className="lg:col-span-4 glass-panel rounded-2xl p-6 space-y-5 border-l-2 border-l-cyan">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-cyan">
                  STATISTICAL VALIDATION
                </span>
                <Scale className="w-5 h-5 text-cyan" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-ivory">
                  Welch’s Two-Sample T-Test
                </h3>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  Testing whether average order sales differ significantly between Male (n = {welch.maleCount}) and
                  Female (n = {welch.femaleCount}) customers.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border hairline-border bg-obsidian/70 p-3">
                  <div className="font-mono text-[10px] text-muted uppercase">Male Avg</div>
                  <div className="font-display font-bold text-base text-ivory mt-0.5">
                    {formatINR(welch.maleAvg)}
                  </div>
                </div>
                <div className="rounded-xl border hairline-border bg-obsidian/70 p-3">
                  <div className="font-mono text-[10px] text-muted uppercase">Female Avg</div>
                  <div className="font-display font-bold text-base text-ivory mt-0.5">
                    {formatINR(welch.femaleAvg)}
                  </div>
                </div>
                <div className="rounded-xl border hairline-border bg-obsidian/70 p-3">
                  <div className="font-mono text-[10px] text-muted uppercase">t-Statistic</div>
                  <div className="font-mono font-bold text-base text-cyan mt-0.5">{welch.tStat}</div>
                </div>
                <div className="rounded-xl border hairline-border bg-obsidian/70 p-3">
                  <div className="font-mono text-[10px] text-muted uppercase">p-Value (α=0.05)</div>
                  <div className="font-mono font-bold text-base text-ruby mt-0.5">{welch.pValue}</div>
                </div>
              </div>

              <div className="rounded-xl border border-ruby/30 bg-crimson/10 p-3.5 text-xs text-ivory/90 leading-relaxed space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ruby">
                  Decision: Fail to Reject H₀
                </div>
                <p>
                  Mean difference of ₹4,924.13 has a 95% CI of [−₹9,231.58, ₹19,079.85] crossing zero. Gender alone
                  does not drive average sales—segment by RFM &amp; product affinity instead.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* SECTION I & J: TECHNICAL SKILLS + KEY LEARNINGS */}
      <section id="skills" className="border-b hairline-border py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Technical Skills */}
          <div className="space-y-8">
            <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                  08 / TECHNICAL SKILLS MATRIX
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
                  Tools Mapped to Demonstrated Work
                </h2>
              </div>
              <p className="text-xs text-muted max-w-md">
                Every analytical skill below is linked strictly to the internship tasks or academic coursework where it
                was genuinely applied.
              </p>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_GROUPS.map((group, idx) => (
                <RevealBlock key={group.category} delay={idx * 0.05} className="glass-panel rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b hairline-border pb-3">
                    <h3 className="font-display font-bold text-base text-ivory">{group.category}</h3>
                    <Sparkles className="w-4 h-4 text-cyan" />
                  </div>
                  <div className="space-y-3">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="flex items-start justify-between gap-3">
                        <span className="text-xs sm:text-sm text-ivory/90 font-medium">{skill.name}</span>
                        <div className="flex flex-wrap justify-end gap-1">
                          {skill.projects.map((p) => (
                            <span
                              key={p}
                              className="px-2 py-0.5 rounded bg-obsidian border hairline-border font-mono text-[9px] uppercase text-cyan"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Key Learnings */}
          <div className="space-y-6">
            <RevealBlock className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan">
                09 / KEY LEARNINGS
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ivory tracking-tight">
                Technical, Analytical & Communication Growth
              </h2>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {KEY_LEARNINGS.map((item, idx) => (
                <RevealBlock key={item.title} delay={idx * 0.06} className="glass-panel rounded-2xl p-6 space-y-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-ruby">{item.pillar}</span>
                  <h3 className="font-display font-bold text-lg text-ivory">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{item.description}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION K: CONTACT & ARCHITECTURAL FOOTER */}
      <footer id="contact" className="bg-obsidian py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <RevealBlock className="glass-panel rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                10 / LET&apos;S CONNECT
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ivory tracking-tight">
                Ready to Turn Your Data Into Real Decisions.
              </h2>
              <p className="text-sm text-muted max-w-xl leading-relaxed">
                Open to Data Analyst, Business Intelligence, and Data Science internship or full-time graduate
                opportunities. Reach out directly via email, LinkedIn, or GitHub.
              </p>
              <div className="flex items-center gap-2 font-mono text-xs text-muted pt-1">
                <MapPin className="w-4 h-4 text-ruby" />
                <span>{PROFILE.contacts.location}</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border hairline-border bg-charcoal/80">
                <a
                  href={`mailto:${PROFILE.contacts.email}`}
                  className="flex items-center gap-3 text-sm text-ivory hover:text-cyan transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-ruby flex-shrink-0" />
                  <span className="truncate font-mono text-xs sm:text-sm">{PROFILE.contacts.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2 rounded-lg border hairline-border hover:border-cyan/60 text-muted hover:text-ivory transition-colors flex-shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={PROFILE.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl border hairline-border bg-charcoal/80 hover:border-cyan/60 text-ivory transition-colors"
              >
                <span className="flex items-center gap-3 font-mono text-xs sm:text-sm">
                  <Linkedin className="w-4 h-4 text-cyan" />
                  linkedin.com/in/ananya-kanchan
                </span>
                <ExternalLink className="w-4 h-4 text-muted" />
              </a>

              <a
                href={PROFILE.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl border hairline-border bg-charcoal/80 hover:border-ruby/60 text-ivory transition-colors"
              >
                <span className="flex items-center gap-3 font-mono text-xs sm:text-sm">
                  <Github className="w-4 h-4 text-ivory" />
                  github.com/ananyakanchan01-design
                </span>
                <ExternalLink className="w-4 h-4 text-muted" />
              </a>
            </div>
          </RevealBlock>

          <div className="border-t hairline-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-ivory">
              <FourPointStar className="w-3.5 h-3.5 text-ruby" />
              <span>FROM RAW DATA TO REAL DECISIONS — ANANYA KANCHAN.</span>
            </div>
            <div className="font-mono text-[11px] text-muted">
              Built with React, TypeScript, Three.js, Framer Motion &amp; Recharts
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
