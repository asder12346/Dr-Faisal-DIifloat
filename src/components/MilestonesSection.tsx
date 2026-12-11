import { motion, useScroll, useSpring } from 'motion/react';
import { useRef, useState } from 'react';
import { MILESTONES, type Milestone } from '../data/portfolioData';

type TrackFilter = 'All' | Milestone['track'];

const TRACKS: TrackFilter[] = ['All', 'Engineering', 'Ventures', 'Accelerators & Research'];

export function MilestonesSection() {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');
  const [activeId, setActiveId] = useState<string>(MILESTONES[0].id);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 72%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const visibleMilestones =
    selectedTrack === 'All'
      ? MILESTONES
      : MILESTONES.filter((m) => m.track === selectedTrack);

  return (
    <section id="milestones" className="border-b border-blue-100 bg-white">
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
            <p className="font-mono text-xs font-medium text-blue-600 tabular-nums">
              04. Timeline & Milestones
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              From Orakzai & Karachi Foundations to Multi-Vertical Operations
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Follow the chronological progression from academic grounding at Ziauddin University
              to enterprise engineering, Web3 protocols, and multi-vertical governance.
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
                      className="absolute inset-0 rounded bg-blue-600"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{track}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
          {/* Static background vertical track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-[2px] bg-blue-100 sm:left-[15px]"
          />

          {/* Scroll-driven animated blue vertical line connecting 2018 -> Present */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-3 bottom-3 left-[11px] w-[2px] origin-top bg-gradient-to-b from-blue-600 via-blue-500 to-blue-700 sm:left-[15px]"
          />

          <div className="space-y-8">
            {visibleMilestones.map((milestone, idx) => {
              const isSelected = activeId === milestone.id;
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveId(milestone.id)}
                  onClick={() => setActiveId(milestone.id)}
                  className="relative group"
                >
                  {/* Node Marker on Vertical Spine */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute top-6 -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-200 sm:-left-12 sm:h-8 sm:w-8 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'border-blue-300 bg-white text-blue-700 group-hover:border-blue-600'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold tabular-nums sm:text-[11px]">
                      0{idx + 1}
                    </span>
                  </motion.div>

                  {/* Horizontal Connector Arm */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-9 -left-2 hidden h-[2px] w-2 transition-colors sm:block sm:-left-4 sm:top-10 sm:w-4 ${
                      isSelected ? 'bg-blue-600' : 'bg-blue-200 group-hover:bg-blue-400'
                    }`}
                  />

                  {/* Milestone Content Card */}
                  <div
                    className={`rounded-xl border p-6 transition-all duration-200 sm:p-7 ${
                      isSelected
                        ? 'border-blue-400 bg-[#f6f9ff] shadow-sm shadow-blue-950/5'
                        : 'border-blue-100 bg-white hover:border-blue-300 hover:bg-[#f9fbff]'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-sm font-bold text-blue-600 tabular-nums">
                          {milestone.period}
                        </span>
                        <span className="text-xs text-slate-400" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          {milestone.track}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-slate-500">
                        {milestone.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0b1528]">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {milestone.organization}
                    </p>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
