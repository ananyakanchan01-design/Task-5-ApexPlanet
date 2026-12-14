import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { FourPointStar } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'About', target: 'about' },
  { label: 'Journey', target: 'journey' },
  { label: 'Tasks', target: 'tasks' },
  { label: 'Data Lab', target: 'lab' },
  { label: 'Dashboard', target: 'dashboard' },
  { label: 'Story', target: 'storytelling' },
  { label: 'Contact', target: 'contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (sectionId: string) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-obsidian/85 backdrop-blur-md border-b hairline-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group"
        >
          <FourPointStar className="w-4 h-4 text-ruby transition-transform duration-300 group-hover:rotate-45" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-ivory">
            APEXPLANET PORTFOLIO
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.16em] uppercase text-muted border-l hairline-border pl-2.5">
            ANANYA KANCHAN
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleAnchor(item.target)}
              className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted hover:text-ivory transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PROFILE.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border hairline-border bg-panel/70 hover:border-ruby/60 font-mono text-[11px] tracking-[0.12em] uppercase text-ivory transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to Roles
            <ArrowUpRight className="w-3.5 h-3.5 text-ruby" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border hairline-border text-ivory hover:border-ruby/50"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t hairline-border bg-charcoal/95 backdrop-blur-lg px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleAnchor(item.target)}
              className="block w-full text-left py-2 px-3 rounded-lg font-mono text-xs tracking-[0.16em] uppercase text-muted hover:text-ivory hover:bg-panel/80"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
