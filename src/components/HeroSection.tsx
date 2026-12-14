import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Briefcase, Terminal, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { assetUrl } from '../utils/assets';
import { HeroScene3D } from './HeroScene3D';
import { AnimatedMetricCounter, FourPointStar } from './MotionPrimitives';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [portraitSrc, setPortraitSrc] = useState(() => assetUrl('assets/portrait/ananya-portrait.gif'));

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * -16 });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden border-b hairline-border"
    >
      {/* 3D Interactive Neural & Orbital Backdrop */}
      <HeroScene3D />

      {/* Top Editorial Identity Micro-Row — Internship Context First */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono tracking-[0.18em] uppercase text-muted">
          <span className="flex items-center gap-2 text-ivory">
            <span className="w-2 h-2 rounded-full bg-ruby animate-pulse" />
            APEXPLANET SOFTWARE PVT. LTD. • DATA ANALYTICS INTERNSHIP PORTFOLIO
          </span>
          <span className="telemetry-pill px-3 py-1 rounded-full text-[10px]">
            {PROFILE.theme}
          </span>
        </div>

        {/* Monumental Display Headline */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-6 text-center select-none space-y-2"
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.26em] uppercase text-cyan">
            4-TASK INTERNSHIP SHOWCASE • PRESENTED BY
          </p>
          <h1 className="font-editorial font-extrabold uppercase tracking-[-0.03em] text-ivory leading-[0.88] text-[clamp(2.5rem,9vw,7.4rem)]">
            {PROFILE.displayName}
          </h1>
        </motion.div>
      </div>

      {/* Main Split Editorial + Centered Animated Portrait Frame */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: Internship Context First, Then Personal Analytical Identity */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-4 space-y-6 order-2 lg:order-1"
        >
          <div className="space-y-2 border-l-2 border-ruby pl-4">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
              DATA ANALYTICS INTERN • APEXPLANET
            </p>
            <div className="font-display font-bold text-lg sm:text-xl tracking-tight text-ivory space-y-0.5">
              {PROFILE.roleHeadline.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>

          <blockquote className="glass-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan">
                INTERNSHIP THESIS
              </span>
              <FourPointStar className="w-3.5 h-3.5 text-ruby" />
            </div>
            <p className="text-sm sm:text-base text-ivory/90 leading-relaxed font-medium">
              “{PROFILE.mainStatement}”
            </p>
            <div className="pt-1 flex items-center gap-2 font-mono text-[11px] text-muted">
              <Terminal className="w-3.5 h-3.5 text-ruby" />
              <span>B.E. IT • TCET Mumbai • CGPA {PROFILE.education.cgpa}</span>
            </div>
          </blockquote>
        </motion.div>

        {/* Center Column: Animated Portrait Portal with Floating Motion, Pulse Aura & Interactive Chips */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2"
        >
          <div
            className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
            style={{
              transform: prefersReduced
                ? undefined
                : `perspective(900px) rotateY(${tilt.x * 0.55}deg) rotateX(${tilt.y * 0.55}deg)`,
              transition: 'transform 0.2s ease-out',
            }}
          >
            {/* Pulsing Ambient Crimson + Cyan Glow Rings */}
            <motion.div
              animate={prefersReduced ? undefined : { scale: [1, 1.08, 1], opacity: [0.65, 0.95, 0.65] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-6 rounded-full bg-radial-crimson blur-2xl pointer-events-none"
            />
            <div className="absolute -inset-2 rounded-full border border-ruby/45 animate-[spin_22s_linear_infinite] pointer-events-none" />
            <div className="absolute -inset-6 rounded-full border border-dashed border-cyan/30 animate-[spin_36s_linear_infinite_reverse] pointer-events-none" />

            {/* Floating Navigation Chips (Replaced per request) */}
            <motion.button
              type="button"
              onClick={() => scrollTo('tasks')}
              animate={prefersReduced ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -left-12 top-7 z-20 glass-panel hover:border-cyan/60 px-3 py-1.5 rounded-full items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
            >
              <Briefcase className="w-3 h-3 text-cyan" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-ivory">
                MY APEXPLANET INTERNSHIP PORTFOLIO
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('about')}
              animate={prefersReduced ? undefined : { y: [5, -5, 5] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -right-6 bottom-9 z-20 glass-panel hover:border-ruby/60 px-3.5 py-1.5 rounded-full items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
            >
              <User className="w-3 h-3 text-ruby" />
              <span className="font-mono text-[10px] tracking-wider uppercase text-ivory">ABOUT ME</span>
            </motion.button>

            {/* Portrait Container with Continuous Floating & Breathing Animation */}
            <motion.div
              animate={
                prefersReduced
                  ? undefined
                  : {
                      y: [-6, 6, -6],
                      scale: [1, 1.022, 1],
                    }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-ivory/25 bg-obsidian shadow-[0_0_70px_-10px_rgba(201,56,66,0.8)] flex items-center justify-center"
            >
              {/* Subtle rotating rim highlight */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none opacity-35 animate-[spin_10s_linear_infinite]"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg 260deg, rgba(56,189,248,0.45) 300deg, rgba(201,56,66,0.55) 340deg, transparent 360deg)',
                }}
              />
              {/* Replaceable Portrait Asset Slot: automatically uses ananya-portrait.gif when present, else falls back to ananya-portrait.jpg */}
              <img
                src={portraitSrc}
                onError={() => {
                  const fallback = assetUrl('assets/portrait/ananya-portrait.jpg');
                  if (portraitSrc !== fallback) setPortraitSrc(fallback);
                }}
                alt="Ananya Harish Kanchan — Data Analytics Intern Portrait"
                className="relative z-10 w-full h-full object-contain bg-obsidian scale-[1.01]"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Internship Narrative, Verified Counters & CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="lg:col-span-4 space-y-6 order-3"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-cyan">
              <span className="w-4 h-px bg-cyan" />
              APEXPLANET INTERNSHIP JOURNEY
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ivory leading-tight">
              {PROFILE.heroStatement}
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              This portfolio documents my complete four-task analytical progression at ApexPlanet Software Pvt. Ltd.—from
              data cleaning and SQL exploration to Looker Studio BI and statistical storytelling.
            </p>
          </div>

          {/* 3 Verified Snapshot Counters */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="glass-panel rounded-lg p-3">
              <div className="font-display font-bold text-lg sm:text-xl text-ivory">
                <AnimatedMetricCounter value={4} />
              </div>
              <div className="font-mono text-[10px] tracking-wider uppercase text-muted mt-0.5">
                Internship Tasks
              </div>
            </div>
            <div className="glass-panel rounded-lg p-3">
              <div className="font-display font-bold text-lg sm:text-xl text-ivory">
                <AnimatedMetricCounter value={9.72} decimals={2} />
              </div>
              <div className="font-mono text-[10px] tracking-wider uppercase text-muted mt-0.5">
                B.E. IT CGPA
              </div>
            </div>
            <div className="glass-panel rounded-lg p-3">
              <div className="font-display font-bold text-lg sm:text-xl text-ruby">
                <AnimatedMetricCounter value={13.94} decimals={2} prefix="₹" suffix=" Cr" />
              </div>
              <div className="font-mono text-[10px] tracking-wider uppercase text-muted mt-0.5">
                Sales Audited
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('lab')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-crimson hover:bg-ruby text-ivory font-mono text-xs tracking-[0.14em] uppercase transition-colors shadow-lg shadow-crimson/25"
            >
              EXPLORE MY WORK
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('tasks')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border hairline-border bg-panel/70 hover:border-ivory/40 text-ivory font-mono text-xs tracking-[0.14em] uppercase transition-colors"
            >
              VIEW MY TASKS
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan/35 bg-cyan/10 hover:bg-cyan/20 text-cyan font-mono text-xs tracking-[0.14em] uppercase transition-colors"
            >
              LET&apos;S CONNECT
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 pb-5 flex justify-center">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex flex-col items-center gap-1 text-muted hover:text-ivory transition-colors group"
          aria-label="Scroll to About Me section"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll to Explore</span>
          <ArrowDown className="w-4 h-4 text-ruby group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
