export type VisitorLens = 'overview' | 'architect' | 'founder' | 'researcher';

export interface LensConfig {
  id: VisitorLens;
  label: string;
  headline: string;
  subheadline: string;
  focusNote: string;
  highlightedVentureIds: string[];
  highlightedCapabilityIds: string[];
}

export interface Venture {
  id: string;
  index: string;
  name: string;
  tickerOrTag: string;
  category: string;
  role: string;
  status: string;
  summary: string;
  problemSolved: string;
  architectureAndModel: string;
  proofArtifacts: string[];
  stackOrVerticals: string[];
  externalUrl: string;
  externalLabel: string;
  imageUrl: string;
  lenses: VisitorLens[];
}

export interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  practiceStandard: string;
  artifactExample: string;
  lenses: VisitorLens[];
}

export interface Publication {
  id: string;
  accessionId: string;
  year: string;
  category:
    | 'Distributed Systems'
    | 'Zero-Knowledge & Interop'
    | 'Verifiable Credentials'
    | 'Blockchain Fundamentals';
  venue: string;
  readTime: string;
  title: string;
  abstract: string;
  keyTakeaways: string[];
  keywords: string[];
  externalUrl: string;
  externalPlatform: string;
}

export interface Milestone {
  id: string;
  period: string;
  track: 'Engineering' | 'Ventures' | 'Accelerators & Research';
  title: string;
  organization: string;
  location: string;
  description: string;
}

export interface SpeakingTopic {
  id: string;
  index: string;
  title: string;
  audience: string;
  summary: string;
}

export interface MediaFeature {
  id: string;
  source: string;
  type: string;
  year: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  url: string;
}

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/faisalorakzai',
    url: 'https://www.linkedin.com/in/faisalorakzai/',
  },
  {
    name: 'GitHub',
    handle: 'github.com/faisalorakzai',
    url: 'https://github.com/faisalorakzai',
  },
  {
    name: 'ResearchGate',
    handle: 'researchgate.net',
    url: 'https://www.researchgate.net/',
  },
  {
    name: 'ORCID',
    handle: 'orcid.org',
    url: 'https://orcid.org/',
  },
];

export const LENS_CONFIGS: Record<VisitorLens, LensConfig> = {
  overview: {
    id: 'overview',
    label: 'Overview',
    headline: 'Architecting distributed systems, DeFi protocols, and multi-vertical ventures.',
    subheadline:
      'Technology entrepreneur, software architect, and independent researcher based in Karachi, Pakistan — originally from Orakzai, Khyber Pakhtunkhwa. Building across enterprise software, real-world asset tokenization, luxury commerce, and civic impact.',
    focusNote:
      'Unified index across Orakzai Group operations, Web3 protocol design, enterprise engineering, and distributed-systems research.',
    highlightedVentureIds: ['orakzai-group', 'okbond', 'okzbyte', 'shamim-forever', 'orakzai-org'],
    highlightedCapabilityIds: ['fullstack', 'blockchain', 'ai-automation', 'product-governance'],
  },
  architect: {
    id: 'architect',
    label: 'Technical Architect',
    headline: 'Deterministic smart contracts, zero-knowledge interop, and full-stack cloud systems.',
    subheadline:
      'Designing production TypeScript/React/Next.js platforms, Express and MongoDB backends, automated AI workflows, and security-hardened DeFi contracts with verifiable invariants.',
    focusNote:
      'Focused on engineering execution: OkzByte Technology enterprise delivery, OKBOND smart-contract architecture, and applied systems security.',
    highlightedVentureIds: ['okzbyte', 'okbond', 'orakzai-group'],
    highlightedCapabilityIds: ['blockchain', 'fullstack', 'ai-automation'],
  },
  founder: {
    id: 'founder',
    label: 'Founder & Operator',
    headline: 'Operating five complementary ventures across fintech, enterprise tech, commerce, and civic impact.',
    subheadline:
      'Trained through Ziauddin University, Founder Institute (Karachi / South Asia), and Y Combinator Startup School — turning technical systems into durable commercial and social institutions under Orakzai Group.',
    focusNote:
      'Focused on venture execution, multi-vertical capital allocation, product management, and commercial partnerships.',
    highlightedVentureIds: ['orakzai-group', 'okbond', 'okzbyte', 'shamim-forever', 'orakzai-org'],
    highlightedCapabilityIds: ['product-governance', 'fullstack', 'blockchain'],
  },
  researcher: {
    id: 'researcher',
    label: 'Researcher & Speaker',
    headline: 'Investigating verifiable credentials, zero-knowledge interoperability, and protocol resilience.',
    subheadline:
      'Publishing preprints, architectural primers, and technical essays indexed via ResearchGate and ORCID — bridging formal distributed-systems theory with emerging-market infrastructure.',
    focusNote:
      'Focused on preprints, technical monographs, academic citations, and conference or advisory keynotes.',
    highlightedVentureIds: ['okbond', 'orakzai-org'],
    highlightedCapabilityIds: ['blockchain', 'ai-automation'],
  },
};

export const PROOF_METRICS = [
  {
    index: '01',
    value: '05+',
    label: 'Ventures Founded & Led',
    detail: 'Holding, DeFi, Enterprise IT, Luxury & Civic',
  },
  {
    index: '02',
    value: 'Ziauddin',
    label: 'Academic Foundation · Karachi',
    detail: 'Computing & systems engineering roots',
  },
  {
    index: '03',
    value: 'Founder Inst.',
    label: 'Karachi / South Asia Chapter',
    detail: 'Venture validation & operator execution',
  },
  {
    index: '04',
    value: 'YC School',
    label: 'Accelerator & Product Track',
    detail: 'Product management & iterative shipping',
  },
];

export const VENTURES: Venture[] = [
  {
    id: 'orakzai-group',
    index: '01',
    name: 'Orakzai Group',
    tickerOrTag: 'Holding & Governance',
    category: 'Multi-Vertical Holding Entity',
    role: 'Founder & Managing Principal',
    status: 'Active Umbrella',
    summary:
      'Parent holding entity coordinating capital, shared technical infrastructure, and strategic governance across enterprise software, DeFi, luxury commerce, and social impact.',
    problemSolved:
      'Eliminates fragmented operational overhead when launching specialized ventures across unrelated regulatory and market domains.',
    architectureAndModel:
      'Centralized shared-services backbone (engineering, compliance, brand systems, and treasury governance) supporting autonomous operating subsidiaries with unified reporting.',
    proofArtifacts: [
      'Cross-vertical governance charter & brand consistency framework',
      'Shared engineering and cloud deployment pipeline via OkzByte',
      'Unified capital allocation between commercial and civic arms',
    ],
    stackOrVerticals: [
      'Enterprise Software',
      'Web3 / RWA Protocols',
      'Digital Luxury Retail',
      'Civic Philanthropy',
    ],
    externalUrl: 'https://www.linkedin.com/in/faisalorakzai/',
    externalLabel: 'Explore Group Overview',
    imageUrl: '/src/assets/images/venture_orakzai_group_1797019570070.jpg',
    lenses: ['overview', 'founder', 'architect'],
  },
  {
    id: 'okbond',
    index: '02',
    name: 'Orakzai Bond (OKBOND)',
    tickerOrTag: 'OKBOND · RWA & DeFi',
    category: 'Blockchain & Real-World Asset Protocol',
    role: 'Protocol Architect & Founder',
    status: 'Protocol & Smart Contracts',
    summary:
      'Blockchain and decentralized finance initiative centered on real-world asset (RWA) tokenization, fixed-income primitives, and auditable on-chain settlement.',
    problemSolved:
      'Addresses illiquidity, opaque custody records, and cross-border settlement friction in traditional asset-backed debt and bond instruments.',
    architectureAndModel:
      'Modular smart-contract architecture pairing deterministic token issuance rules with off-chain attestation hooks, verifiable reserve proofs, and role-gated compliance controls.',
    proofArtifacts: [
      'RWA tokenization lifecycle & settlement specification',
      'Invariant checks for minting, redemption, and coupon accrual',
      'Technical whitepaper & interoperability architecture notes',
    ],
    stackOrVerticals: [
      'Solidity / EVM',
      'RWA Tokenization',
      'DeFi Settlement',
      'Cryptographic Attestation',
    ],
    externalUrl: 'https://github.com/faisalorakzai',
    externalLabel: 'View Protocol Notes',
    imageUrl: '/src/assets/images/venture_okbond_protocol_1797019570778.jpg',
    lenses: ['overview', 'architect', 'founder', 'researcher'],
  },
  {
    id: 'okzbyte',
    index: '03',
    name: 'OkzByte Technology',
    tickerOrTag: 'Enterprise Software & Cloud',
    category: 'Engineering & Automation Studio',
    role: 'Principal Systems Architect',
    status: 'Enterprise Delivery',
    summary:
      'Full-stack software engineering, cloud integration, and AI workflow automation practice serving commercial clients and internal group platforms.',
    problemSolved:
      'Replaces brittle manual spreadsheets and disconnected legacy tools with resilient, API-first web applications and automated operational pipelines.',
    architectureAndModel:
      'B2B technical delivery and retainer engineering built on TypeScript, React, Next.js, Express, MongoDB, and Tailwind CSS with CI/CD observability.',
    proofArtifacts: [
      'Full-stack TypeScript & Next.js production architectures',
      'MongoDB schema design & Express REST/webhook middleware',
      'Automated document & CRM workflow integrations',
    ],
    stackOrVerticals: [
      'TypeScript / JS',
      'React & Next.js',
      'Express & MongoDB',
      'Tailwind & Cloud',
    ],
    externalUrl: 'https://github.com/faisalorakzai',
    externalLabel: 'Inspect Engineering Stack',
    imageUrl: '/src/assets/images/venture_okzbyte_tech_1797019571074.jpg',
    lenses: ['overview', 'architect', 'founder'],
  },
  {
    id: 'shamim-forever',
    index: '04',
    name: 'Shamim Forever',
    tickerOrTag: 'Digital Luxury Commerce',
    category: 'Consumer & Luxury Brand Venture',
    role: 'Founder & Product Strategist',
    status: 'Consumer Brand',
    summary:
      'Digital-first luxury commerce venture pairing curated heritage craftsmanship with modern direct-to-consumer storefront architecture and provenance storytelling.',
    problemSolved:
      'Bridges high-touch artisanal and luxury retail with frictionless digital discovery, transparent provenance, and resilient global fulfillment.',
    architectureAndModel:
      'Direct-to-consumer commerce engine backed by high-contrast editorial merchandising, automated inventory sync, and customer retention workflows.',
    proofArtifacts: [
      'Editorial e-commerce UX & conversion funnel design',
      'Automated order lifecycle & fulfillment telemetry',
      'Brand positioning & heritage merchandising system',
    ],
    stackOrVerticals: [
      'Direct-to-Consumer',
      'Luxury Positioning',
      'Headless Storefront',
      'Order Automation',
    ],
    externalUrl: 'https://www.linkedin.com/in/faisalorakzai/',
    externalLabel: 'Review Brand Dossier',
    imageUrl: '/src/assets/images/venture_shamim_forever_1797019571578.jpg',
    lenses: ['overview', 'founder'],
  },
  {
    id: 'orakzai-org',
    index: '05',
    name: 'Orakzai.org',
    tickerOrTag: 'Civic & Social Impact',
    category: 'Non-Profit & Community Infrastructure',
    role: 'Founder & Trustee',
    status: 'Social Initiative',
    summary:
      'Non-profit and community support organization dedicated to expanding access to education, healthcare coordination, and digital literacy across underserved communities.',
    problemSolved:
      'Counters fragmented grassroots aid by applying structured logistics, transparent resource tracking, and community-led outreach between Karachi and Orakzai.',
    architectureAndModel:
      'Non-profit operational model funded through group philanthropy and partner grants, emphasizing verifiable distribution and measurable student/patient outcomes.',
    proofArtifacts: [
      'Education scholarship & digital literacy outreach framework',
      'Healthcare camp coordination & aid ledger transparency',
      'Community partnership network across KP and Sindh',
    ],
    stackOrVerticals: [
      'Education Access',
      'Healthcare Support',
      'Community Aid',
      'Transparent Ledgers',
    ],
    externalUrl: 'https://www.linkedin.com/in/faisalorakzai/',
    externalLabel: 'Explore Impact Programs',
    imageUrl: '/src/assets/images/venture_orakzai_org_1797019570024.jpg',
    lenses: ['overview', 'founder', 'researcher'],
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Full-Stack & Cloud Systems',
    subtitle: 'TypeScript · React · Next.js · Node/Express · MongoDB',
    description:
      'End-to-end architecture of high-throughput web applications, multi-tenant dashboards, RESTful APIs, and resilient cloud deployments built for maintainability.',
    technologies: [
      'JavaScript / TypeScript',
      'React 19 & Next.js',
      'Express.js & Node.js',
      'MongoDB & Schema Indexing',
      'Tailwind CSS Design Systems',
      'Cloud Integration & CI/CD',
    ],
    practiceStandard:
      'Strict type contracts shared across client and server boundaries, normalized schema validation, and zero-downtime deployment pipelines.',
    artifactExample:
      'OkzByte multi-vertical web platform architecture with modular Express APIs and automated validation layers.',
    lenses: ['overview', 'architect', 'founder'],
  },
  {
    id: 'blockchain',
    index: '02',
    title: 'Blockchain, DeFi & Protocol Security',
    subtitle: 'Smart Contracts · RWA Tokenization · ZK & Interop',
    description:
      'Design of asset-backed token standards, decentralized settlement mechanics, and cryptographic verification schemes grounded in defensive smart-contract engineering.',
    technologies: [
      'EVM / Solidity Architecture',
      'RWA Tokenization Standards',
      'Reentrancy & Access Guards',
      'Zero-Knowledge Verification',
      'Cross-Chain Interoperability',
      'Verifiable Credentials (W3C)',
    ],
    practiceStandard:
      'Checks-Effects-Interactions pattern, explicit role-based access control, deterministic state transitions, and invariant test suites before mainnet staging.',
    artifactExample:
      'OKBOND issuance & redemption state machine specification with off-chain reserve attestation.',
    lenses: ['overview', 'architect', 'researcher'],
  },
  {
    id: 'ai-automation',
    index: '03',
    title: 'AI & Enterprise Workflow Automation',
    subtitle: 'Process Orchestration · Decision Pipelines · Data Sync',
    description:
      'Connecting LLM-assisted extraction, rule-based routing, and webhook orchestration to eliminate repetitive manual operations across commerce and enterprise teams.',
    technologies: [
      'Workflow & Webhook Orchestration',
      'Structured Document Parsing',
      'Event-Driven Task Queues',
      'CRM & ERP Synchronization',
      'Human-in-the-Loop Guardrails',
      'Audit Logging & Telemetry',
    ],
    practiceStandard:
      'Deterministic fallback paths, idempotent webhook handlers, and strict human review gates for high-stakes financial or legal records.',
    artifactExample:
      'Automated client intake, order routing, and compliance triage workflows deployed across OkzByte & Shamim Forever.',
    lenses: ['overview', 'architect', 'researcher'],
  },
  {
    id: 'product-governance',
    index: '04',
    title: 'Product Management & Venture Execution',
    subtitle: '0-to-1 Roadmaps · Multi-Vertical Ops · Founder Discipline',
    description:
      'Translating complex technical architectures into viable commercial products—aligning customer discovery, unit economics, and cross-functional delivery.',
    technologies: [
      '0-to-1 Product Discovery',
      'YC Startup School Frameworks',
      'Founder Institute Validation',
      'Single-Source-of-Truth Specs',
      'Capital & Milestone Pacing',
      'Regulatory & Stakeholder Alignment',
    ],
    practiceStandard:
      'Hypothesis-driven shipping cadence: define the problem invariant, ship a minimal verifiable artifact, measure retention, and avoid premature complexity.',
    artifactExample:
      'Orakzai Group cross-venture roadmap unifying technical specs, public positioning, and compliance documentation.',
    lenses: ['overview', 'founder'],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-zk-interop',
    accessionId: 'FO-RP-2026-01',
    year: '2026',
    category: 'Zero-Knowledge & Interop',
    venue: 'ResearchGate Preprint · ORCID Indexed',
    readTime: '14 min read',
    title: 'Zero-Knowledge State Proofs for Cross-Chain Real-World Asset Settlement',
    abstract:
      'Examines how succinct non-interactive zero-knowledge proofs (zk-SNARKs) can verify custody compliance and collateral reserves across heterogeneous settlement chains without exposing sensitive investor or institutional balance-sheet records.',
    keyTakeaways: [
      'Separates public solvency invariants from private counterparty metadata via commitment trees.',
      'Reduces cross-bridge trust assumptions by replacing multi-sig relays with verifiable state transitions.',
      'Establishes latency and gas-cost benchmarks for periodic RWA reserve attestations.',
    ],
    keywords: ['zk-SNARKs', 'Cross-Chain Interoperability', 'RWA Settlement', 'Privacy-Preserving Audit'],
    externalUrl: 'https://www.researchgate.net/',
    externalPlatform: 'ResearchGate',
  },
  {
    id: 'pub-verifiable-credentials',
    accessionId: 'FO-RP-2025-04',
    year: '2025',
    category: 'Verifiable Credentials',
    venue: 'ORCID Technical Monograph',
    readTime: '11 min read',
    title: 'Decentralized Identity and Verifiable Credentials in Emerging-Market Financial Rails',
    abstract:
      'Proposes a modular credential issuance architecture enabling KYC/KYB portability across enterprise SaaS and DeFi liquidity pools while preserving user sovereignty and selective disclosure.',
    keyTakeaways: [
      'Maps W3C Verifiable Credentials onto revocable on-chain status registries.',
      'Demonstrates selective disclosure workflows for cross-border B2B onboarding.',
      'Outlines pragmatic adoption paths for South Asian fintech and software ecosystems.',
    ],
    keywords: ['DID', 'Verifiable Credentials', 'Selective Disclosure', 'Compliance Rails'],
    externalUrl: 'https://orcid.org/',
    externalPlatform: 'ORCID',
  },
  {
    id: 'pub-rwa-bond-primer',
    accessionId: 'FO-RP-2025-02',
    year: '2025',
    category: 'Blockchain Fundamentals',
    venue: 'Technical Primer · OKBOND Architecture Series',
    readTime: '16 min read',
    title: 'Architectural Foundations of Tokenized Debt: Custody, Coupon Logic, and Redemption Invariants',
    abstract:
      'A systems-level primer analyzing the legal-technical interface required for tokenized bond instruments, detailing deterministic accrual math, whitelist enforcement, and oracle failure modes.',
    keyTakeaways: [
      'Defines strict mathematical invariants preventing rounding drift in fixed-income accrual.',
      'Details circuit-breaker governance for off-chain custodian synchronization delays.',
      'Provides a reference checklist for pre-audit smart-contract verification.',
    ],
    keywords: ['RWA Tokenization', 'DeFi Primitives', 'Smart Contract Security', 'Fixed Income'],
    externalUrl: 'https://www.researchgate.net/',
    externalPlatform: 'ResearchGate',
  },
  {
    id: 'pub-distributed-consensus',
    accessionId: 'FO-RP-2024-03',
    year: '2024',
    category: 'Distributed Systems',
    venue: 'Systems Essay · ResearchGate',
    readTime: '12 min read',
    title: 'Byzantine Fault Tolerance vs. Operational Pragmatism in Hybrid Enterprise Ledgers',
    abstract:
      'Compares pure permissionless BFT networks against hybrid event-sourced enterprise architectures, evaluating finality guarantees, partition recovery, and auditability trade-offs.',
    keyTakeaways: [
      'Quantifies throughput and latency penalties of multi-region BFT consensus under packet loss.',
      'Introduces Merkle-anchored audit logs for traditional MongoDB/Express enterprise backends.',
      'Guides CTOs on when cryptographic anchoring outperforms full on-chain execution.',
    ],
    keywords: ['Distributed Systems', 'BFT Consensus', 'Merkle Anchoring', 'Enterprise Architecture'],
    externalUrl: 'https://www.researchgate.net/',
    externalPlatform: 'ResearchGate',
  },
  {
    id: 'pub-ai-workflow-determinism',
    accessionId: 'FO-RP-2025-05',
    year: '2025',
    category: 'Distributed Systems',
    venue: 'Engineering Note · OkzByte Research',
    readTime: '9 min read',
    title: 'Bounded Autonomy: Enforcing Deterministic Guardrails in Automated Enterprise Pipelines',
    abstract:
      'Explores architectural patterns for wrapping probabilistic AI extraction inside idempotent state machines, schema validators, and cryptographic audit trails for enterprise operations.',
    keyTakeaways: [
      'Establishes strict JSON schema contracts between LLM parsers and transactional databases.',
      'Implements confidence-threshold routing to human review queues.',
      'Prevents duplicate side effects via idempotency keys in webhook orchestration.',
    ],
    keywords: ['Workflow Automation', 'Idempotency', 'Enterprise AI', 'State Machines'],
    externalUrl: 'https://orcid.org/',
    externalPlatform: 'ORCID',
  },
  {
    id: 'pub-blockchain-primer',
    accessionId: 'FO-RP-2024-01',
    year: '2024',
    category: 'Blockchain Fundamentals',
    venue: 'Foundational Essay · ORCID',
    readTime: '10 min read',
    title: 'From Hash Pointers to Programmable Settlement: A First-Principles Blockchain Primer',
    abstract:
      'Distills cryptographic hash chains, state-transition functions, gas economics, and account abstraction into a clear systems reference for software engineers entering Web3.',
    keyTakeaways: [
      'Frames blockchains as replicated deterministic state machines rather than mere databases.',
      'Clarifies UTXO versus account-based execution models and concurrency implications.',
      'Highlights common mental-model errors made by Web2 developers transitioning to Solidity.',
    ],
    keywords: ['Blockchain Fundamentals', 'State Machines', 'Account Abstraction', 'Systems Design'],
    externalUrl: 'https://orcid.org/',
    externalPlatform: 'ORCID',
  },
];

export const MILESTONES: Milestone[] = [
  {
    id: 'm1',
    period: '2018 — 2020',
    track: 'Accelerators & Research',
    title: 'Foundations in Computing, Systems & Early Commerce',
    organization: 'Ziauddin University · Karachi',
    location: 'Karachi, Pakistan (Roots in Orakzai, KP)',
    description:
      'Built foundational grounding in software systems, structured problem solving, and early commercial exploration while bridging perspectives from Orakzai, Khyber Pakhtunkhwa to Karachi’s technology ecosystem.',
  },
  {
    id: 'm2',
    period: '2020 — 2022',
    track: 'Engineering',
    title: 'Full-Stack Web Engineering & OkzByte Technology Launch',
    organization: 'OkzByte Technology',
    location: 'Karachi, Pakistan',
    description:
      'Established OkzByte Technology to architect production full-stack applications using JavaScript, TypeScript, React, Next.js, Express, MongoDB, and Tailwind CSS alongside cloud integration and workflow automation.',
  },
  {
    id: 'm3',
    period: '2022 — 2023',
    track: 'Accelerators & Research',
    title: 'Venture Validation & Startup Acceleration Programs',
    organization: 'Founder Institute (Karachi / South Asia) & YC Startup School',
    location: 'Karachi / Global Remote',
    description:
      'Completed structured founder acceleration curricula focused on customer discovery, product-market fit discipline, repeatable revenue modeling, and scalable technical governance.',
  },
  {
    id: 'm4',
    period: '2023 — 2024',
    track: 'Ventures',
    title: 'Protocol Architecture for Orakzai Bond (OKBOND)',
    organization: 'Orakzai Bond (OKBOND)',
    location: 'Web3 / Decentralized Finance',
    description:
      'Initiated blockchain and DeFi protocol engineering focused on real-world asset (RWA) tokenization, smart-contract security invariants, and transparent on-chain settlement.',
  },
  {
    id: 'm5',
    period: '2024 — 2025',
    track: 'Accelerators & Research',
    title: 'Published Preprints on ZK Interop & Verifiable Credentials',
    organization: 'ResearchGate & ORCID Research Profiles',
    location: 'Independent Systems Research',
    description:
      'Published technical primers and distributed-systems preprints addressing zero-knowledge proofs, cross-chain interoperability, verifiable credentials, and hybrid enterprise ledgers.',
  },
  {
    id: 'm6',
    period: '2025 — Present',
    track: 'Ventures',
    title: 'Multi-Vertical Consolidation: Orakzai Group, Shamim Forever & Orakzai.org',
    organization: 'Orakzai Group Ecosystem',
    location: 'Karachi & Khyber Pakhtunkhwa',
    description:
      'Unified commercial technology, luxury digital retail (Shamim Forever), DeFi RWA research (OKBOND), and civic education/healthcare philanthropy (Orakzai.org) under a single-source-of-truth holding architecture.',
  },
];

export const MEDIA_FEATURES: MediaFeature[] = [
  {
    id: 'med-1',
    source: 'Founder Profile Index',
    type: 'Executive Interview',
    year: '2025',
    title: 'Building Multi-Vertical Systems from Karachi: Bridging Enterprise Software and RWA Protocols',
    excerpt:
      'An in-depth conversation on balancing pragmatic full-stack client engineering at OkzByte with long-horizon protocol architecture at OKBOND and civic initiatives through Orakzai.org.',
    imageUrl: '/src/assets/images/media_executive_interview_1797024053413.jpg',
    url: 'https://www.linkedin.com/in/faisalorakzai/',
  },
  {
    id: 'med-2',
    source: 'Founder Institute South Asia',
    type: 'Accelerator Spotlight',
    year: '2024',
    title: 'From Orakzai to Karachi: Operator Discipline Across Technology, Commerce, and Community',
    excerpt:
      'Highlights the operational governance behind Orakzai Group and how structured accelerator frameworks shape cross-domain execution.',
    imageUrl: '/src/assets/images/media_founder_spotlight_1797024052545.jpg',
    url: 'https://fi.co/',
  },
  {
    id: 'med-3',
    source: 'ResearchGate & ORCID Archive',
    type: 'Technical Dossier',
    year: '2025',
    title: 'Preprint Collection: Verifiable Credentials & Zero-Knowledge Interoperability',
    excerpt:
      'Compiled technical essays and architectural primers examining trust minimization, deterministic state transitions, and emerging-market digital rails.',
    imageUrl: '/src/assets/images/media_research_archive_1797024052814.jpg',
    url: 'https://www.researchgate.net/',
  },
];

export const SPEAKING_TOPICS: SpeakingTopic[] = [
  {
    id: 'spk-rwa',
    index: '01',
    title: 'Real-World Asset (RWA) Tokenization & Fixed-Income Protocols',
    audience: 'Fintech Founders · Institutional Builders · Web3 Summits',
    summary:
      'Designing custody-aware smart contracts, deterministic accrual math, and compliance hooks for emerging-market debt and asset liquidity.',
  },
  {
    id: 'spk-zk',
    index: '02',
    title: 'Zero-Knowledge Interoperability & Verifiable Credentials',
    audience: 'Systems Engineers · Academic Seminars · Protocol Teams',
    summary:
      'Applying selective-disclosure credentials and cryptographic state proofs to connect traditional enterprise databases with decentralized settlement.',
  },
  {
    id: 'spk-ai-ops',
    index: '03',
    title: 'Enterprise AI Automation Without Fragile Black Boxes',
    audience: 'CTOs · Engineering Leaders · Product Managers',
    summary:
      'Wrapping probabilistic AI workflows inside strict TypeScript schema contracts, idempotent queues, and auditable human-in-the-loop controls.',
  },
  {
    id: 'spk-multi-vertical',
    index: '04',
    title: 'Multi-Vertical Venture Architecture & Shared Infrastructure',
    audience: 'Accelerators · Startup Cohorts · Operators',
    summary:
      'Lessons from operating software, DeFi, luxury e-commerce, and non-profit entities under one disciplined holding and engineering core.',
  },
];
