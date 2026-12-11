import { ArrowUpRight, FileText, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { VENTURES, type Venture } from '../data/portfolioData';

interface VenturesSectionProps {
  onInquireAboutVenture: (ventureName: string) => void;
}

export function VenturesSection({ onInquireAboutVenture }: VenturesSectionProps) {
  const [selectedVenture, setSelectedVenture] = useState<Venture | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedVenture(null);
      }
    };
    if (selectedVenture) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVenture]);

  return (
    <section id="ventures" className="border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 border-b border-blue-100 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium text-blue-600 tabular-nums">
              01. Venture Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              Multi-Vertical Entities & Protocol Initiatives
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            Five complementary ventures operating with clear domain boundaries while sharing
            engineering standards and governance under Orakzai Group.
          </p>
        </motion.div>

        {/* Visual Venture Cards Grid (2-up top row + 3-up bottom row) */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
          {VENTURES.map((venture, idx) => {
            const colSpanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const imgFailed = failedImages[venture.id];

            return (
              <motion.article
                key={venture.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -5 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} group flex flex-col overflow-hidden rounded-xl border border-blue-100 bg-white shadow-xs transition-all duration-200 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-900/10`}
              >
                {/* Interactive Architectural Image Frame */}
                <div
                  data-cursor="media"
                  onClick={() => setSelectedVenture(venture)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-gradient-to-br from-blue-900 to-blue-600"
                >
                  {!imgFailed ? (
                    <motion.img
                      src={venture.imageUrl}
                      alt={`${venture.name} — ${venture.category}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [venture.id]: true }))
                      }
                      initial={{ scale: 1.06 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                      <span className="font-mono text-xs text-blue-200">{venture.index}</span>
                      <span className="mt-1 font-display text-xl font-bold">
                        {venture.name}
                      </span>
                    </div>
                  )}

                  {/* Dynamic Blue Wash & Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-blue-900/10 transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b1528]/80 via-[#0b1528]/30 to-transparent"
                  />

                  {/* Animated Sheen Sweep Across Image on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 ease-out group-hover:left-[140%]"
                  />

                  {/* Animated Architectural Corner Brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-white/60 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-blue-300"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-white/60 transition-all duration-300 group-hover:h-6 group-hover:w-6 group-hover:border-blue-300"
                  />

                  <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-white/95">
                    <span className="font-mono tabular-nums">
                      {venture.index} / {venture.tickerOrTag}
                    </span>
                    <span className="font-medium text-blue-200 transition-transform duration-300 group-hover:translate-x-0.5">
                      {venture.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0b1528] transition-colors group-hover:text-blue-700">
                      {venture.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-blue-600">
                      {venture.role} <span aria-hidden="true">·</span> {venture.category}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                      {venture.summary}
                    </p>

                    <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs leading-relaxed">
                      <div>
                        <span className="font-semibold text-[#0b1528]">Problem Solved: </span>
                        <span className="text-slate-600">{venture.problemSolved}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#0b1528]">Model: </span>
                        <span className="text-slate-600">{venture.architectureAndModel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 border-t border-blue-50 pt-4">
                    <p className="text-xs text-slate-500">
                      {venture.stackOrVerticals.join(' · ')}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedVenture(venture)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Inspect Dossier
                      </button>

                      <a
                        href={venture.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0"
                      >
                        {venture.externalLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Venture Dossier Modal */}
      {selectedVenture && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="venture-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1528]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedVenture(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-blue-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 w-full overflow-hidden bg-blue-950">
              <img
                src={selectedVenture.imageUrl}
                alt={selectedVenture.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1528]/80 via-[#0b1528]/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedVenture(null)}
                aria-label="Close venture dossier"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/90 text-[#0b1528] transition-colors hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute right-6 bottom-4 left-6 text-white">
                <p className="font-mono text-xs text-blue-200 tabular-nums">
                  {selectedVenture.index} · {selectedVenture.tickerOrTag} · {selectedVenture.status}
                </p>
                <h3
                  id="venture-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight"
                >
                  {selectedVenture.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm font-medium text-blue-700">
                {selectedVenture.role} · {selectedVenture.category}
              </p>

              <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700">
                <p>{selectedVenture.summary}</p>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-semibold text-[#0b1528]">Problem Space</h4>
                  <p className="mt-1.5 text-slate-600">{selectedVenture.problemSolved}</p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-semibold text-[#0b1528]">
                    System Architecture & Operating Model
                  </h4>
                  <p className="mt-1.5 text-slate-600">{selectedVenture.architectureAndModel}</p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-semibold text-[#0b1528]">
                    Verifiable Artifacts & Proof Points
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selectedVenture.proofArtifacts.map((artifact) => (
                      <li
                        key={artifact}
                        className="flex items-start gap-2.5 text-slate-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                        <span>{artifact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-semibold text-[#0b1528]">
                    Core Verticals & Technologies
                  </h4>
                  <p className="mt-1.5 font-mono text-xs text-slate-600">
                    {selectedVenture.stackOrVerticals.join(' / ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedVenture.name;
                    setSelectedVenture(null);
                    onInquireAboutVenture(name);
                  }}
                  className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
                >
                  Inquire About {selectedVenture.name}
                </button>

                <a
                  href={selectedVenture.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
                >
                  {selectedVenture.externalLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
