import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { CAPABILITIES } from '../data/portfolioData';

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = CAPABILITIES.length;
  const activePillar = CAPABILITIES[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <section id="capabilities" className="border-b border-blue-100 bg-[#f6f9ff]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Header + Carousel Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 border-b border-blue-100 pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 tabular-nums">
              02. Technical Capabilities & Engineering Discipline
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              Architecture, Smart-Contract Security & Product Execution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Browse the four core engineering disciplines powering OkzByte Technology, OKBOND,
              and Orakzai Group operations.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-4 shrink-0 self-start md:self-auto">
            <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              {activePillar.index} / 0{total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous capability slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white text-[#0b1528] transition-all duration-150 hover:border-blue-600 hover:bg-blue-600 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next capability slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-600 bg-blue-600 text-white transition-all duration-150 hover:bg-blue-700 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Interactive Carousel Stage */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-blue-200/80 bg-white shadow-sm shadow-blue-950/5">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activePillar.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Highlight Column */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#0b1528] via-[#10244a] to-blue-800 p-8 text-white lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-blue-300 tabular-nums">
                      Pillar {activePillar.index}
                    </span>
                    <Layers className="h-5 w-5 text-blue-300" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl [text-wrap:balance]">
                    {activePillar.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-blue-200">
                    {activePillar.subtitle}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-slate-200">
                    {activePillar.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="text-[11px] font-medium tracking-wider text-blue-300 uppercase">
                    Core Stack & Methods
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-white/90">
                    {activePillar.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Right Engineering Verification & Artifact Column */}
              <div className="flex flex-col justify-between p-8 lg:col-span-7 lg:p-10">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                      Engineering & Security Standard
                    </p>
                    <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                      {activePillar.practiceStandard}
                    </p>
                  </div>

                  <div className="border-t border-blue-100 pt-6">
                    <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                      Concrete Ecosystem Artifact
                    </p>
                    <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                      {activePillar.artifactExample}
                    </p>
                  </div>
                </div>

                {/* Progress Indicator Bar */}
                <div className="mt-8 border-t border-slate-100 pt-6">
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span>Discipline {activePillar.index} of 0{total}</span>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                    >
                      Next Pillar
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {CAPABILITIES.map((pillar, idx) => (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => handleSelect(idx)}
                        aria-label={`Jump to ${pillar.title}`}
                        className={`h-1.5 rounded-full transition-colors duration-200 cursor-pointer ${
                          idx === activeIndex
                            ? 'bg-blue-600'
                            : 'bg-blue-100 hover:bg-blue-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 4-Step Quick-Jump Selector Strip Below Carousel */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`rounded-lg border p-4 text-left transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'border-blue-600 bg-white shadow-xs'
                    : 'border-blue-100 bg-white/60 hover:border-blue-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  {isActive && (
                    <span className="text-[11px] font-semibold text-blue-600">Active</span>
                  )}
                </div>
                <p
                  className={`mt-1.5 font-display text-sm font-semibold ${
                    isActive ? 'text-[#0b1528]' : 'text-slate-700'
                  }`}
                >
                  {pillar.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
