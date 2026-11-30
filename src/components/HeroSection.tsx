import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  LENS_CONFIGS,
  PROOF_METRICS,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import {
  GitHubIcon,
  LinkedInIcon,
  OrcidIcon,
  ResearchGateIcon,
} from './SocialIcons';

interface HeroSectionProps {
  onNavigateContact: () => void;
}

const PROFILE_ICON_MAP: Record<string, typeof LinkedInIcon> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  ResearchGate: ResearchGateIcon,
  ORCID: OrcidIcon,
};

export function HeroSection({ onNavigateContact }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const overview = LENS_CONFIGS.overview;

  return (
    <section
      id="top"
      className="border-b border-blue-100 bg-gradient-to-b from-[#f4f8ff] via-white to-white"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#0b1528] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] [text-wrap:balance]">
                {overview.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {overview.subheadline}
              </p>
            </div>

            {/* Primary CTAs & Icon-Only Verified Profile Links */}
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#ventures"
                  className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-900/15 transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  Explore Ventures
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#research"
                  className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1528] transition-colors duration-150 hover:border-blue-700 hover:bg-blue-50/50 whitespace-nowrap shrink-0"
                >
                  Read Research
                </a>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-blue-700 transition-colors duration-150 hover:text-blue-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Get in Touch
                </button>
              </div>

              {/* Verified Academic & Engineering Profiles — Clean Icon Buttons */}
              <div className="flex flex-wrap items-center gap-4 border-t border-blue-100 pt-5">
                <span className="text-xs font-medium text-slate-500">Verified Profiles</span>
                <div className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.map((link) => {
                    const IconComponent = PROFILE_ICON_MAP[link.name];
                    return (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        title={link.name}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-blue-100 bg-white text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        {IconComponent && <IconComponent className="h-4 w-4" />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-blue-200 bg-white shadow-sm shadow-blue-950/5">
              <div className="relative min-h-[340px] flex-1 overflow-hidden bg-[#0e93ab]">
                {!imgError ? (
                  <img
                    src="/assets/aistudio/image_6947f7b1.png"
                    alt="Portrait of Faisal Orakzai, Technology Entrepreneur, Systems Architect, and Researcher"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-[#0b1528] p-8 text-center text-white">
                    <span className="font-display text-3xl font-semibold tracking-tight">FO</span>
                    <span className="mt-2 text-xs text-blue-200">
                      Faisal Orakzai · Karachi, Pakistan
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-blue-100 bg-white px-4 py-3 text-xs text-slate-600">
                <span className="font-semibold text-[#0b1528]">Fig. 01 — Faisal Orakzai</span>
                <span className="font-mono text-[11px] text-blue-800 tabular-nums">
                  Founder · Architect · Researcher
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof & Affiliation Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 border-t border-l border-blue-100 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROOF_METRICS.map((item) => (
            <div
              key={item.index}
              className="border-r border-b border-blue-100 bg-blue-50/25 p-5 transition-colors hover:bg-blue-50/60"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                  {item.index}
                </span>
                <span className="text-xs font-medium text-slate-500">{item.label}</span>
              </div>
              <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#0b1528] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
