import { motion } from 'motion/react';
import { useState } from 'react';
import { MILESTONES, type Milestone } from '../data/portfolioData';

type TrackFilter = 'All' | Milestone['track'];

const TRACKS: TrackFilter[] = ['All', 'Engineering', 'Ventures', 'Accelerators & Research'];

export function MilestonesSection() {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');

  const visibleMilestones =
    selectedTrack === 'All'
      ? MILESTONES
      : MILESTONES.filter((m) => m.track === selectedTrack);

  return (
    <section id="milestones" className="border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 border-b border-blue-100 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
              05. Timeline & Milestones
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              From Orakzai & Karachi Foundations to Multi-Vertical Operations
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Chronological progression spanning academic grounding at Ziauddin University,
              enterprise software engineering, accelerator cohorts, Web3 protocol architecture,
              and ecosystem governance.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter milestones by track"
            className="flex flex-wrap items-center gap-1 rounded-md border border-blue-100 bg-blue-50/50 p-1 self-start md:self-auto"
          >
            {TRACKS.map((track) => {
              const isActive = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedTrack(track)}
                  className={`relative rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-blue-700'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="milestoneTrackTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded bg-blue-700"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{track}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Editorial Ledger Rows */}
        <div className="mt-8 divide-y divide-blue-100 border-b border-blue-100">
          {visibleMilestones.map((milestone, idx) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                  {milestone.period}
                </p>
                <p className="mt-1 text-xs text-slate-500">{milestone.track}</p>
              </div>

              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#0b1528]">
                    {milestone.title}
                  </h3>
                  <span className="text-xs font-medium text-slate-500">
                    {milestone.location}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-blue-800">
                  {milestone.organization}
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
