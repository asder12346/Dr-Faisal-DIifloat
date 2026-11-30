import { SOCIAL_LINKS } from '../data/portfolioData';
import {
  GitHubIcon,
  LinkedInIcon,
  OrcidIcon,
  ResearchGateIcon,
} from './SocialIcons';

const PROFILE_ICON_MAP: Record<string, typeof LinkedInIcon> = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  ResearchGate: ResearchGateIcon,
  ORCID: OrcidIcon,
};

export function Footer() {
  return (
    <footer className="bg-[#0b1528] text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 border-b border-blue-900/70 pb-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              Faisal Orakzai
            </p>
            <p className="mt-1 text-xs text-blue-200">
              Systems Architect · Founder · Researcher · Karachi, Pakistan
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Orakzai Group · Orakzai Bond (OKBOND) · OkzByte Technology · Shamim Forever · Orakzai.org
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-xs">
            <div className="space-y-2">
              <p className="font-semibold text-blue-300">Sections</p>
              <nav aria-label="Footer navigation" className="flex flex-col gap-1.5 text-slate-300">
                <a href="#architecture" className="hover:text-white">
                  3D Architecture
                </a>
                <a href="#ventures" className="hover:text-white">
                  Ventures
                </a>
                <a href="#capabilities" className="hover:text-white">
                  Capabilities
                </a>
                <a href="#research" className="hover:text-white">
                  Research
                </a>
                <a href="#milestones" className="hover:text-white">
                  Milestones
                </a>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </nav>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-blue-300">Verified Profiles</p>
              <div className="flex items-center gap-2 pt-1">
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
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-blue-800/80 bg-[#0f1d36] text-blue-200 transition-colors hover:border-blue-500 hover:bg-blue-700 hover:text-white"
                    >
                      {IconComponent && <IconComponent className="h-4 w-4" />}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">© 2026 Faisal Orakzai. All rights reserved.</p>
          <p>Single-Source-of-Truth Personal & Founder Monograph</p>
        </div>
      </div>
    </footer>
  );
}
