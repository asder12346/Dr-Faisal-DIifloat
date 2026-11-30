import { ArrowUpRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { PUBLICATIONS } from '../data/portfolioData';

type CategoryFilter =
  | 'All'
  | 'Distributed Systems'
  | 'Zero-Knowledge & Interop'
  | 'Verifiable Credentials'
  | 'Blockchain Fundamentals';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Distributed Systems',
  'Zero-Knowledge & Interop',
  'Verifiable Credentials',
  'Blockchain Fundamentals',
];

export function ResearchSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesCat =
        selectedCategory === 'All' || pub.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        pub.title.toLowerCase().includes(query) ||
        pub.abstract.toLowerCase().includes(query) ||
        pub.keywords.some((k) => k.toLowerCase().includes(query)) ||
        pub.accessionId.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="research" className="border-b border-blue-100 bg-[#f6f9ff]">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 border-b border-blue-100 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
              04. Research & Publications Hub
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0b1528] sm:text-4xl [text-wrap:balance]">
              Preprints, Architectural Primers & Technical Essays
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Independent systems research indexed via ResearchGate and ORCID, examining
              distributed consensus, zero-knowledge interoperability, verifiable credentials,
              and tokenized asset protocols.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://www.researchgate.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1528] transition-colors hover:border-blue-700 hover:text-blue-700 whitespace-nowrap shrink-0"
            >
              ResearchGate Index
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-600" />
            </a>
            <a
              href="https://orcid.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1528] transition-colors hover:border-blue-700 hover:text-blue-700 whitespace-nowrap shrink-0"
            >
              ORCID Record
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-600" />
            </a>
          </div>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter publications by domain"
            className="flex flex-wrap items-center gap-1 rounded-md border border-blue-100 bg-white p-1 shadow-xs"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-blue-700'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="researchCategoryTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded bg-blue-700"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles, topics, or IDs..."
              aria-label="Search publications"
              className="w-full rounded-md border border-blue-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Publications List */}
        {filteredPublications.length === 0 ? (
          <div className="mt-8 rounded-lg border border-blue-100 bg-white p-10 text-center">
            <p className="font-display text-base font-semibold text-[#0b1528]">
              No matching publications found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search term or switching back to all research categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center rounded-md border border-blue-200 px-3.5 py-1.5 text-xs font-semibold text-blue-700 hover:border-blue-700 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-blue-100 rounded-lg border border-blue-100 bg-white shadow-xs">
            {filteredPublications.map((pub, idx) => (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-6 sm:p-7 transition-colors hover:bg-blue-50/40"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    {/* Clean unboxed metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-blue-700 tabular-nums">
                        {pub.accessionId}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{pub.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.venue}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#0b1528]">
                      {pub.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pub.abstract}
                    </p>

                    {/* Key Takeaways inline */}
                    <ul className="mt-4 space-y-1.5 border-t border-blue-50 pt-3 text-xs text-slate-600">
                      {pub.keyTakeaways.map((takeaway) => (
                        <li key={takeaway} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 bg-blue-600"
                            aria-hidden="true"
                          />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">Keywords:</span>
                      <span>{pub.keywords.join(' · ')}</span>
                    </div>
                  </div>

                  {/* Direct Archive Action */}
                  <div className="flex items-center shrink-0">
                    <a
                      href={pub.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                    >
                      Open on {pub.externalPlatform}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
