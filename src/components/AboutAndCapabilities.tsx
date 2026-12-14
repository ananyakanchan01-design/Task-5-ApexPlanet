import { Award, Briefcase, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { CAPABILITY_PILLARS, PROFILE } from '../data/portfolioData';
import { FourPointStar, RevealBlock } from './MotionPrimitives';

export function AboutAndCapabilities() {
  return (
    <section id="about" className="border-b hairline-border bg-charcoal/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-14">
        {/* Top Row: Internship Overview First, Followed by About Ananya & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Bento Stack: ApexPlanet Internship Overview + Education */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            <RevealBlock className="glass-panel rounded-2xl p-6 space-y-3 border-l-2 border-l-ruby">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                  01 / APEXPLANET INTERNSHIP OVERVIEW
                </span>
                <Briefcase className="w-5 h-5 text-ruby" />
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-ivory">
                  {PROFILE.internship.role} — {PROFILE.internship.company}
                </h2>
                <p className="text-xs sm:text-sm text-muted mt-1.5 leading-relaxed">
                  This portfolio showcases four progressive internship tasks executed over a single commercial sales
                  ecosystem (1,000 transactions, ₹13.94 Cr revenue, 947 unique customers)—spanning data cleaning,
                  SQL/EDA, Looker Studio BI, and Welch’s t-test storytelling.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan">
                  EDUCATION &amp; CREDENTIALS
                </span>
                <GraduationCap className="w-5 h-5 text-cyan" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-ivory">
                  {PROFILE.education.degree}
                </h3>
                <p className="text-sm text-ivory/80 mt-0.5">{PROFILE.education.college}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border hairline-border bg-obsidian/60 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Academic Score</div>
                  <div className="font-display font-bold text-xl text-ruby mt-0.5 flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    {PROFILE.education.cgpa} CGPA
                  </div>
                </div>
                <div className="rounded-xl border hairline-border bg-obsidian/60 p-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted">Timeline</div>
                  <div className="font-display font-bold text-xl text-ivory mt-0.5">
                    {PROFILE.education.years}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted font-mono">
                <MapPin className="w-3.5 h-3.5 text-ruby" />
                <span>{PROFILE.education.location}</span>
              </div>
            </RevealBlock>
          </div>

          {/* Right: About Me */}
          <RevealBlock delay={0.12} className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan">
                  02 / ABOUT ANANYA KANCHAN
                </span>
                <FourPointStar className="w-4 h-4 text-ruby" />
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ivory tracking-tight">
                Analytical Mindset Meets Business Storytelling
              </h2>
              <p className="text-sm sm:text-base text-ivory/85 leading-relaxed">
                I am <span className="text-ivory font-semibold">{PROFILE.name}</span>, an Information
                Technology engineering student in Mumbai with a <span className="text-ruby font-semibold">9.72 CGPA</span> and
                a deep commitment to turning raw operational datasets into evidence-backed business decisions.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                Every task in this ApexPlanet internship portfolio reflects how I approach analytics in practice:
                verifying data integrity first, querying relational truths with SQL and Python, surfacing KPIs in
                interactive BI dashboards, and validating business assumptions with formal statistical tests.
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted mb-3">
                Core Areas of Interest
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border hairline-border bg-obsidian/70 text-xs text-ivory/90"
                  >
                    <Sparkles className="w-3 h-3 text-cyan" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* 5-Column Architectural "WHAT I DO" Strip (extracted from Reference #2) */}
        <RevealBlock delay={0.1} className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ruby">
                WHAT I DO
              </span>
              <span className="h-px w-12 bg-ruby/60" />
            </div>
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted hidden sm:inline">
              5 CORE ANALYTICAL DISCIPLINES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border hairline-border rounded-2xl overflow-hidden bg-obsidian/70 divide-y sm:divide-y-0 sm:divide-x divide-ivory/10">
            {CAPABILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="p-5 sm:p-6 hover:bg-panel/80 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ruby font-semibold">{pillar.code}</span>
                  <span className="w-2 h-2 rounded-full bg-cyan/70" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-base text-ivory leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
