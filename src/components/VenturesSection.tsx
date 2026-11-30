import { ArrowUpRight, FileText, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  LENS_CONFIGS,
  VENTURES,
  type Venture,
  type VisitorLens,
} from '../data/portfolioData';

interface VenturesSectionProps {
  activeLens: VisitorLens;
  onInquireAboutVenture: (ventureName: string) => void;
}

export function VenturesSection({
  activeLens,
  onInquireAboutVenture,
}: VenturesSectionProps) {
  const [selectedVenture, setSelectedVenture] = useState<Venture | null>(null);
  const [filterToLens, setFilterToLens] = useState(false);

  const lensConfig = LENS_CONFIGS[activeLens];
  const displayedVentures =
    filterToLens && activeLens !== 'overview'
      ? VENTURES.filter((v) => lensConfig.highlightedVentureIds.includes(v.id))
      : VENTURES;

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
    <section id="ventures" className="border-b border-blue-100 bg-[#f6f9ff]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 border-b border-blue-100 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
              02. Venture Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              Multi-Vertical Entities & Protocol Initiatives
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Each venture operates with clear domain boundaries while sharing engineering standards,
              product governance, and single-source-of-truth documentation under Orakzai Group.
            </p>
          </div>

          {activeLens !== 'overview' && (
            <div className="flex items-center gap-1 rounded-md border border-blue-100 bg-white p-1 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setFilterToLens(false)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !filterToLens
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:text-blue-700'
                }`}
              >
                All Five (05)
              </button>
              <button
                type="button"
                onClick={() => setFilterToLens(true)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterToLens
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-600 hover:text-blue-700'
                }`}
              >
                {lensConfig.label} Focus
              </button>
            </div>
          )}
        </motion.div>

        {/* Venture Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {displayedVentures.map((venture, idx) => {
            const isHighlighted =
              activeLens === 'overview' ||
              lensConfig.highlightedVentureIds.includes(venture.id);
            const colSpanClass =
              displayedVentures.length === 5
                ? idx < 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : 'lg:col-span-3';

            return (
              <motion.article
                key={venture.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} flex flex-col justify-between rounded-lg border bg-white p-6 shadow-xs transition-colors duration-150 ${
                  isHighlighted
                    ? 'border-blue-100 hover:border-blue-500'
                    : 'border-blue-100/70 opacity-75 hover:opacity-100'
                }`}
              >
                <div>
                  {/* Clean unboxed metadata header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums text-blue-600">
                      {venture.index} <span aria-hidden="true">/</span> {venture.tickerOrTag}
                    </span>
                    <span className="font-medium text-slate-600">{venture.status}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#0b1528]">
                    {venture.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-blue-700">
                    {venture.role} <span aria-hidden="true">·</span> {venture.category}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {venture.summary}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-blue-50 pt-4 text-xs leading-relaxed">
                    <div>
                      <span className="font-semibold text-[#0b1528]">Problem Solved: </span>
                      <span className="text-slate-600">{venture.problemSolved}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#0b1528]">Architecture & Model: </span>
                      <span className="text-slate-600">{venture.architectureAndModel}</span>
                    </div>
                  </div>
                </div>

                {/* Footer row: unboxed stack list + actions */}
                <div className="mt-6 border-t border-blue-100 pt-4">
                  <p className="text-xs text-slate-500">
                    {venture.stackOrVerticals.join(' · ')}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedVenture(venture)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5 text-blue-600" />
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
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-blue-200 bg-white p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-blue-100 pb-5">
              <div>
                <p className="font-mono text-xs text-blue-700 tabular-nums">
                  {selectedVenture.index} · {selectedVenture.tickerOrTag} · {selectedVenture.status}
                </p>
                <h3
                  id="venture-modal-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0b1528]"
                >
                  {selectedVenture.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-700">
                  {selectedVenture.role} · {selectedVenture.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVenture(null)}
                aria-label="Close venture dossier"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-blue-100 text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
              <p>{selectedVenture.summary}</p>

              <div className="border-t border-blue-50 pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-[#0b1528]">
                  Problem Space
                </h4>
                <p className="mt-1.5 text-slate-600">{selectedVenture.problemSolved}</p>
              </div>

              <div className="border-t border-blue-50 pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-[#0b1528]">
                  System Architecture & Operating Model
                </h4>
                <p className="mt-1.5 text-slate-600">{selectedVenture.architectureAndModel}</p>
              </div>

              <div className="border-t border-blue-50 pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-[#0b1528]">
                  Verifiable Artifacts & Proof Points
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedVenture.proofArtifacts.map((artifact) => (
                    <li
                      key={artifact}
                      className="flex items-start gap-2.5 text-slate-600"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-blue-600" aria-hidden="true" />
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-blue-50 pt-4">
                <h4 className="text-xs font-semibold tracking-wide text-[#0b1528]">
                  Core Verticals & Technologies
                </h4>
                <p className="mt-1.5 font-mono text-xs text-slate-600">
                  {selectedVenture.stackOrVerticals.join(' / ')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100 pt-5">
              <button
                type="button"
                onClick={() => {
                  const name = selectedVenture.name;
                  setSelectedVenture(null);
                  onInquireAboutVenture(name);
                }}
                className="inline-flex items-center justify-center rounded-md bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
              >
                Inquire About {selectedVenture.name}
              </button>

              <a
                href={selectedVenture.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-700 hover:text-blue-700"
              >
                {selectedVenture.externalLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
