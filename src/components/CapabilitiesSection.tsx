import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CAPABILITIES,
  LENS_CONFIGS,
  type VisitorLens,
} from '../data/portfolioData';

interface CapabilitiesSectionProps {
  activeLens: VisitorLens;
}

export function CapabilitiesSection({ activeLens }: CapabilitiesSectionProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(CAPABILITIES[0].id);
  const lensConfig = LENS_CONFIGS[activeLens];
  const selectedPillar =
    CAPABILITIES.find((c) => c.id === selectedPillarId) ?? CAPABILITIES[0];

  return (
    <section id="capabilities" className="border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
            03. Technical Capabilities & Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
            Engineering Discipline, Smart-Contract Security & Product Execution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Architecture claims are paired with deterministic specifications, security invariants,
            and production web stacks. Select any pillar to inspect engineering standards and concrete artifacts.
          </p>
        </motion.div>

        {/* 2x2 Architectural Hairline Grid */}
        <div className="mt-10 grid grid-cols-1 border-t border-l border-blue-100 md:grid-cols-2">
          {CAPABILITIES.map((pillar, idx) => {
            const isSelected = selectedPillar.id === pillar.id;
            const isLensRelevant =
              activeLens === 'overview' ||
              lensConfig.highlightedCapabilityIds.includes(pillar.id);

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`border-r border-b border-blue-100 p-6 sm:p-8 transition-colors duration-150 ${
                  isSelected
                    ? 'bg-blue-50/55'
                    : isLensRelevant
                    ? 'bg-white hover:bg-blue-50/30'
                    : 'bg-white opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                    {pillar.index}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPillarId(pillar.id)}
                    className={`text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'text-blue-700 underline underline-offset-4'
                        : 'text-slate-500 hover:text-blue-700'
                    }`}
                  >
                    {isSelected ? 'Selected Standard' : 'Inspect Standard'}
                  </button>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#0b1528]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-blue-800">{pillar.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>

                <div className="mt-6 border-t border-blue-100/80 pt-4">
                  <p className="font-mono text-xs leading-relaxed text-slate-700">
                    {pillar.technologies.join(' · ')}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Proof & Practice Standards Inspector */}
        <motion.div
          key={selectedPillar.id}
          initial={{ opacity: 0.7, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-lg border border-blue-200 bg-[#f6f9ff] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-blue-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-blue-700 tabular-nums">
                Practice Verification · Pillar {selectedPillar.index}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#0b1528]">
                {selectedPillar.title} — Verification & Delivery Standard
              </h3>
            </div>
            <div className="flex flex-wrap gap-1 rounded-md border border-blue-100 bg-white p-1">
              {CAPABILITIES.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedPillar.id === pillar.id
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:text-blue-700'
                  }`}
                >
                  {pillar.index}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold text-[#0b1528]">
                Engineering & Security Standard
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedPillar.practiceStandard}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#0b1528]">
                Concrete Ecosystem Artifact
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedPillar.artifactExample}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
