import { ArrowRight } from 'lucide-react';
import { animate, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROOF_METRICS, SOCIAL_LINKS } from '../data/portfolioData';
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

const PROFILE_BRAND_CLASSES: Record<string, string> = {
  LinkedIn:
    'border-[#0A66C2]/30 bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
  GitHub:
    'border-[#181717]/25 bg-[#181717]/8 text-[#181717] hover:bg-[#181717] hover:text-white hover:border-[#181717]',
  ResearchGate:
    'border-[#00CCBB]/40 bg-[#00CCBB]/12 text-[#008F83] hover:bg-[#00CCBB] hover:text-white hover:border-[#00CCBB]',
  ORCID:
    'border-[#A6CE39]/45 bg-[#A6CE39]/15 text-[#5D7E0A] hover:bg-[#A6CE39] hover:text-white hover:border-[#A6CE39]',
};

function AnimatedVentureCount() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, 5, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(count).padStart(2, '0')}+
    </span>
  );
}

export function HeroSection({ onNavigateContact }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white">
      <div className="relative mx-auto max-w-6xl px-6 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Far-left vertical editorial rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 left-2 hidden flex-col items-center gap-4 xl:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0b1528]" />
          <span className="h-56 w-px bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#0b1528]" />
          <span className="mt-6 [writing-mode:vertical-rl] rotate-180 text-[11px] font-medium tracking-wide text-slate-500">
            Founder Monograph
          </span>
        </div>

        {/* Split Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Organic Cobalt-Blue Gradient Blob Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[410px]" data-cursor="media">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative aspect-square w-full"
              >
                <svg
                  viewBox="0 0 500 500"
                  className="h-full w-full drop-shadow-[0_24px_40px_rgba(29,78,216,0.16)]"
                  role="img"
                  aria-label="Portrait of Faisal Orakzai framed in an organic cobalt-blue gradient silhouette"
                >
                  <defs>
                    <linearGradient id="heroBlobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1d4ed8" />
                      <stop offset="52%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#93c5fd" />
                    </linearGradient>
                    <clipPath id="heroBlobClip">
                      <path d="M266.5,42.5C335.8,37.8,389.6,82.1,426.8,142.3C463.9,202.5,484.4,278.6,454.9,337.9C425.3,397.2,345.7,439.8,266.4,451.7C187.1,463.7,108.1,444.9,66.4,390.5C24.7,336,20.2,245.9,52.8,176.2C85.4,106.5,155.1,57.2,226.4,46.1C240.1,43.9,253.4,43.4,266.5,42.5Z" />
                    </clipPath>
                  </defs>

                  <path
                    d="M266.5,42.5C335.8,37.8,389.6,82.1,426.8,142.3C463.9,202.5,484.4,278.6,454.9,337.9C425.3,397.2,345.7,439.8,266.4,451.7C187.1,463.7,108.1,444.9,66.4,390.5C24.7,336,20.2,245.9,52.8,176.2C85.4,106.5,155.1,57.2,226.4,46.1C240.1,43.9,253.4,43.4,266.5,42.5Z"
                    fill="url(#heroBlobGrad)"
                  />

                  {!imgError ? (
                    <image
                      href="/assets/aistudio/image_6947f7b1.png"
                      x="38"
                      y="24"
                      width="424"
                      height="444"
                      preserveAspectRatio="xMidYMin slice"
                      clipPath="url(#heroBlobClip)"
                      style={{
                        filter: 'contrast(1.06) saturate(1.06) brightness(1.02)',
                      }}
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <g clipPath="url(#heroBlobClip)">
                      <rect x="0" y="0" width="500" height="500" fill="#1d4ed8" />
                      <text
                        x="250"
                        y="265"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="72"
                        fontWeight="700"
                      >
                        FO
                      </text>
                    </g>
                  )}

                  <line
                    x1="76"
                    y1="382"
                    x2="132"
                    y2="342"
                    stroke="#ffffff"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="406"
                    y1="264"
                    x2="454"
                    y2="296"
                    stroke="#ffffff"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="398"
                    y1="278"
                    x2="432"
                    y2="302"
                    stroke="#ffffff"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
              About Faisal Orakzai
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0b1528] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] [text-wrap:balance]">
              Hey, I’m Faisal Orakzai
            </h1>

            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Technology entrepreneur, systems architect, and independent researcher building across
                blockchain infrastructure, decentralized finance, enterprise cloud software, luxury
                digital commerce, and social impact.
              </p>
              <p>
                Through <span className="font-medium text-[#0b1528]">Orakzai Group</span>,{' '}
                <span className="font-medium text-[#0b1528]">OKBOND</span>,{' '}
                <span className="font-medium text-[#0b1528]">OkzByte Technology</span>,{' '}
                <span className="font-medium text-[#0b1528]">Shamim Forever</span>, and{' '}
                <span className="font-medium text-[#0b1528]">Orakzai.org</span>, I pair
                security-hardened engineering with verifiable distributed-systems research.
              </p>
            </div>

            {/* Primary CTA & Secondary Link */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ventures"
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                Explore Ventures
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-[#0b1528] transition-colors duration-150 hover:border-blue-600 hover:bg-blue-50/50 whitespace-nowrap shrink-0"
              >
                Read Research
              </a>
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center px-2 py-3 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get in Touch
              </button>
            </div>

            {/* Verified Profiles — Authentic Brand Colors Always Shown */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
              <span className="text-xs font-medium text-slate-500">Verified Profiles</span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((link) => {
                  const IconComponent = PROFILE_ICON_MAP[link.name];
                  const brandClass = PROFILE_BRAND_CLASSES[link.name] ?? '';
                  return (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      title={link.name}
                      whileHover={{ y: -3, scale: 1.06 }}
                      whileTap={{ scale: 0.96 }}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${brandClass}`}
                    >
                      {IconComponent && <IconComponent className="h-4 w-4" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Proof Strip with Incrementing Counter & Blue Hover Highlight */}
      <div className="border-y border-blue-100/80 bg-[#f4f6ff]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-blue-100/80 sm:grid-cols-4 sm:divide-y-0"
        >
          {PROOF_METRICS.map((item, idx) => (
            <motion.div
              key={item.index}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="group relative cursor-default px-6 py-8 text-center transition-colors duration-200 hover:bg-blue-600"
            >
              <p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase transition-colors duration-200 group-hover:text-blue-100">
                {item.label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0b1528] transition-colors duration-200 group-hover:text-white sm:text-3xl tabular-nums">
                {idx === 0 ? <AnimatedVentureCount /> : item.value}
              </p>
              <p className="mt-1.5 text-xs text-slate-500 transition-colors duration-200 group-hover:text-blue-100">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
