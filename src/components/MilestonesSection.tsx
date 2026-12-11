import { motion, useScroll, useSpring } from 'motion/react';
import { useRef, useState } from 'react';
import { MILESTONES } from '../data/portfolioData';

export function MilestonesSection() {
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

  return (
    <section id="milestones" className="border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-24">
        {/* Clean Production Header (No Filter Tabs) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-blue-100 pb-6 sm:pb-8"
        >
          <p className="font-mono text-xs font-medium text-blue-600 tabular-nums">
            04. Timeline & Milestones
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
            From Orakzai & Karachi Foundations to Multi-Vertical Operations
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Chronological progression from academic grounding at Ziauddin University
            to enterprise engineering, Web3 protocols, and multi-vertical governance.
          </p>
        </motion.div>

        {/* Animated Vertical Timeline — Clean on Mobile & Desktop */}
        <div ref={timelineRef} className="relative mt-10 pl-7 sm:mt-12 sm:pl-12">
          {/* Background vertical track */}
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

          <div className="space-y-5 sm:space-y-8">
            {MILESTONES.map((milestone, idx) => {
              const isSelected = activeId === milestone.id;
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveId(milestone.id)}
                  onClick={() => setActiveId(milestone.id)}
                  className="relative group"
                >
                  {/* Node Marker on Vertical Spine */}
                  <motion.div
                    initial={{ scale: 0.65, opacity: 0.5 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute top-5 -left-7 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-200 sm:top-6 sm:-left-12 sm:h-8 sm:w-8 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'border-blue-300 bg-white text-blue-700 group-hover:border-blue-600'
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold tabular-nums sm:text-[11px]">
                      0{idx + 1}
                    </span>
                  </motion.div>

                  {/* Desktop-only Connector Tick */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-10 -left-4 hidden h-[2px] w-4 transition-colors sm:block ${
                      isSelected ? 'bg-blue-600' : 'bg-blue-200 group-hover:bg-blue-400'
                    }`}
                  />

                  {/* Clean Milestone Card */}
                  <div
                    className={`rounded-xl border p-4 transition-all duration-200 sm:p-7 ${
                      isSelected
                        ? 'border-blue-400 bg-[#f6f9ff] shadow-sm shadow-blue-950/5'
                        : 'border-blue-100 bg-white hover:border-blue-300 hover:bg-[#f9fbff]'
                    }`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <span className="font-mono text-xs font-bold text-blue-600 tabular-nums sm:text-sm">
                        {milestone.period}
                      </span>
                      <span className="hidden text-xs font-medium text-slate-500 sm:inline">
                        {milestone.location}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0b1528] sm:mt-3 sm:text-xl">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {milestone.organization}
                    </p>
                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:mt-3">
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
