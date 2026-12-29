import type { AppRoute, QaCategory, QaItem, UserGuideStep } from '../types/kyc';

export const USER_GUIDE_TRACKS: Array<{
  id: 'compliance' | 'engineering';
  label: string;
  summary: string;
  links: Array<{ title: string; detail: string; route: AppRoute }>;
}> = [
  {
    id: 'compliance',
    label: 'For Compliance & Operations',
    summary:
      'Evaluate corridor readiness, understand fixture labels honestly, and estimate monthly spend before committing to a pilot.',
    links: [
      {
        title: '1. Inspect The Gambia Corridor',
        detail: 'Confirm modeled GAM ID, Registrar of Companies, and GRA TIN coverage.',
        route: 'coverage',
      },
      {
        title: '2. Review Decision Signals',
        detail: 'See how Instant Match, Review Required, and Fallback drills work.',
        route: 'sandbox',
      },
      {
        title: '3. Model Costs & Controls',
        detail: 'Expand the 25k/mo pricing estimator and inspect Target Readiness controls.',
        route: 'pricing',
      },
    ],
  },
  {
    id: 'engineering',
    label: 'For Engineering & Security',
    summary:
      'Test request payloads across four languages, verify HMAC-signed webhooks, and inspect how new West African adapters plug into one schema.',
    links: [
      {
        title: '1. Run Sandbox Scenarios',
        detail: 'Switch between cURL, TypeScript, Python, and Node request snippets.',
        route: 'sandbox',
      },
      {
        title: '2. Read API Specification',
        detail: 'Check idempotency headers, retry guidance, and webhook signature rules.',
        route: 'docs',
      },
      {
        title: '3. Audit Security Architecture',
        detail: 'Inspect ECDSA P-256 receipt signing, key custody, and residency targets.',
        route: 'security',
      },
    ],
  },
];

export const USER_GUIDE_STEPS: UserGuideStep[] = [
  {
    id: 'choose-corridor',
    number: '01',
    title: 'Explore the West Africa Corridor Map',
    audience: 'Compliance · Product',
    summary:
      'Start on the Coverage page, where The Gambia (GM) is selected by default as the primary launch corridor. Use the phase tabs, readiness dropdown, and check-type filters to compare Phase 1 workflows against planned Phase 2 expansion adapters.',
    checklist: [
      'Select The Gambia (GM) to review GAM ID / national ID, Registrar of Companies, and GRA TIN scope.',
      'Switch to Phase 2 to inspect Senegal (SN) CNI and Liberia (LR) NIR expansion readiness.',
      'Note the modular adapter callout explaining how additional West African countries plug into the same schema.',
    ],
    tip: 'Click any table row or map node to update the detail drawer, then jump directly to its matching fixture in the Sandbox.',
    ctaLabel: 'Open Coverage Map',
    route: 'coverage',
  },
  {
    id: 'run-sandbox',
    number: '02',
    title: 'Run Scenarios in the Interactive Sandbox',
    audience: 'Engineering · Compliance',
    summary:
      'The Sandbox lets you test realistic identity and business verification payloads without live credentials or personal customer data. All fixtures are deterministic so teams can inspect repeatable outcomes before any MoU cutover.',
    checklist: [
      'Pick a preset scenario: GM GAM ID Match, GM Company & TIN, GM Review Flag, or SN/LR Adapter Preview.',
      'Choose your language tab (cURL, TypeScript, Python, or Node) and copy the request snippet.',
      'Click Run Check to refresh the execution counter and toggle between JSON Response and Signed Webhook tabs.',
    ],
    tip: 'Both code panes scroll independently so long JSON payloads and webhook events never clip or push the layout off screen.',
    ctaLabel: 'Launch Sandbox',
    route: 'sandbox',
  },
  {
    id: 'read-decisions',
    number: '03',
    title: 'Interpret Decisions & Cryptographic Receipts',
    audience: 'Risk · Audit',
    summary:
      'Below the Sandbox code panes, the Decision Breakdown panel translates raw JSON into plain-language audit steps: confidence score, provenance trace timing, individual policy signals, and a copyable SHA-256 receipt hash.',
    checklist: [
      'VERIFIED_FIXTURE indicates the modeled checks passed all baseline identity or business rules.',
      'REVIEW_REQUIRED flags partial mismatches (such as middle-name variance) for analyst review instead of automatic rejection.',
      'ADAPTER_FALLBACK_FIXTURE demonstrates graceful secondary handling when an upstream adapter times out.',
    ],
    tip: 'Store the receipt hash alongside your internal case ID so auditors can verify screening provenance without archiving raw ID images.',
    ctaLabel: 'Inspect Decisions',
    route: 'sandbox',
  },
  {
    id: 'review-benchmarks',
    number: '04',
    title: 'Review Target Latency & Failover Drills',
    audience: 'Engineering · Architecture',
    summary:
      'Use the Benchmarks page to compare modeled adapter response profiles against slow document-only OCR workflows. Switch chart tabs to view p50/p95 response targets or pass/review/fail distributions over a 24-hour cycle.',
    checklist: [
      'Compare modeled sub-400 ms adapter targets against 4.5 s manual OCR medians.',
      'Inspect the Funnel & Fraud Impact chart to understand expected manual-review reduction.',
      'Click rows in the Failover Waterfall to trace circuit-breaker thresholds on simulated spikes.',
    ],
    tip: 'All benchmark figures represent modeled sandbox projections until bilateral MoUs move traffic into live production.',
    ctaLabel: 'View Benchmarks',
    route: 'benchmarks',
  },
  {
    id: 'estimate-pricing',
    number: '05',
    title: 'Compare Plans & Expand the Volume Estimator',
    audience: 'Finance · Procurement',
    summary:
      'The Pricing page leads with four straightforward tiers: Sandbox, Corridor Starter, Regional Growth, and Sovereign Enterprise. For detailed budgeting, expand the accordions below the cards.',
    checklist: [
      'Toggle between Monthly Billing and Annual (-15%) at the top right of the page.',
      'Expand Interactive Volume Cost Estimator (pre-set to 25,000 checks/month) to slide volume and inspect blended rates.',
      'Open Compliance & Infrastructure Add-Ons or the Full SLA & Tier Comparison Matrix only when you need granular terms.',
    ],
    tip: 'Use the Request API Key / Custom Quote button inside the estimator to pre-fill your drawer with your selected tier and volume.',
    ctaLabel: 'Open Pricing',
    route: 'pricing',
  },
  {
    id: 'prepare-onboarding',
    number: '06',
    title: 'Prepare for Security Review & Phase 1 Access',
    audience: 'Security · Leadership',
    summary:
      'Before moving from evaluation fixtures to a pilot program, review our encryption posture, residency targets, and API security specs, then submit an access request detailing your priority corridor.',
    checklist: [
      'Check Security & Controls to see which governance frameworks are marked Target Readiness prior to third-party audit.',
      'Share the API Specification with developers so idempotency and webhook signature validation are planned upfront.',
      'Submit the Request API Key drawer selecting The Gambia (Phase 1) or expansion corridors for partnership follow-up.',
    ],
    tip: 'No API keys are required to explore the site — every interactive tool runs safely on deterministic local fixtures.',
    ctaLabel: 'Review Security',
    route: 'security',
  },
];

export const STATUS_GLOSSARY = [
  {
    term: 'Integration / Sandbox Fixture',
    meaning:
      'A deterministic test payload modeled on real authority workflows (such as GAM ID, Registrar of Companies, and GRA TIN) used for evaluation before formal MoUs are signed.',
  },
  {
    term: 'Planned Corridor Adapter',
    meaning:
      'A pre-scoped neighboring market (Senegal CNI or Liberia NIR) mapped onto the same VeriGrid API contract so expansion does not require rebuilding your integration.',
  },
  {
    term: 'Target Readiness',
    meaning:
      'Security and compliance controls aligned with industry standards in our architecture design, awaiting formal independent third-party attestation.',
  },
];

export const QA_CATEGORIES: Array<{ id: QaCategory; label: string }> = [
  { id: 'all', label: 'All Questions' },
  { id: 'Overview', label: 'Overview' },
  { id: 'Corridors & MoUs', label: 'Corridors & MoUs' },
  { id: 'Pricing & Access', label: 'Pricing & Access' },
  { id: 'Security & Technical', label: 'Security & Technical' },
];

export const QA_ITEMS: QaItem[] = [
  {
    id: 'what-is-verigrid',
    category: 'Overview',
    question: 'What is VeriGrid ID in plain language?',
    answer:
      'VeriGrid ID is a unified digital identity (KYC) and business verification (KYB) API layer designed for regulated institutions in West Africa. Instead of building separate, fragile integrations for each government agency or relying on slow manual document checks, banks and fintechs integrate once with a single consistent format and receive auditable, signed verification receipts.',
  },
  {
    id: 'why-gambia-first',
    category: 'Corridors & MoUs',
    question: 'Why is The Gambia the primary launch market?',
    answer:
      'The Gambia provides a focused, high-impact starting corridor where institutions face real onboarding friction across national ID checks, business registration, and tax verification. Starting with one disciplined launch wedge lets us validate adapter reliability, compliance workflows, and local partnerships thoroughly before replicating the exact same architecture into neighboring markets.',
  },
  {
    id: 'live-vs-fixtures',
    category: 'Corridors & MoUs',
    question: 'Are government registry connections live in production today?',
    answer:
      'No — we are transparent about integration readiness. The Gambia corridor is currently on an Active Partnership Track, and all workflows shown in this application run on deterministic Integration / Sandbox Fixtures until formal bilateral Memoranda of Understanding (MoUs) and production cutovers are executed. We do not publish unverified live-uptime claims.',
  },
  {
    id: 'gambian-authorities',
    category: 'Corridors & MoUs',
    question: 'Which Gambian identity and business workflows are supported in the roadmap?',
    answer:
      'Phase 1 focuses on Gambia Immigration Department (GAM ID) and national ID verification workflows for individuals, paired with Registrar of Companies standing checks, Gambia Revenue Authority (GRA) TIN validation for businesses, and AML/PEP watchlist screening.',
  },
  {
    id: 'senegal-liberia',
    category: 'Corridors & MoUs',
    question: 'How do Senegal (SN) and Liberia (LR) fit into the roadmap?',
    answer:
      'Senegal and Liberia are scoped as Phase 2 Planned Expansion Corridors. Senegal targets CNI national ID with biometric and AML screening readiness, while Liberia targets NIR national ID with biometric and AML screening readiness. Both plug directly into the same core request and webhook schema established in The Gambia.',
  },
  {
    id: 'future-west-africa',
    category: 'Corridors & MoUs',
    question: 'Can additional West African countries be added without changing our code?',
    answer:
      'Yes. VeriGrid ID separates the stable client API contract from country-specific registry adapters. When new West African corridors are onboarded in the future, they attach as modular adapters behind the same endpoint, decision format, and webhook signature envelope.',
  },
  {
    id: 'decision-states',
    category: 'Security & Technical',
    question: 'What is the difference between VERIFIED_FIXTURE, REVIEW_REQUIRED, and ADAPTER_FALLBACK_FIXTURE?',
    answer:
      'VERIFIED_FIXTURE means the modeled record matched policy thresholds cleanly. REVIEW_REQUIRED means a nuance such as a name spelling variation or partial match occurred, so the check is routed for human compliance review rather than rejected outright. ADAPTER_FALLBACK_FIXTURE demonstrates how circuit breakers route around a slow upstream source to secondary verification steps.',
  },
  {
    id: 'raw-pii-storage',
    category: 'Security & Technical',
    question: 'Does VeriGrid ID store raw ID photos or permanent copies of identity documents?',
    answer:
      'No. The architecture is built around data minimization: requests are tokenized in transit over TLS 1.3 and evaluated without logging raw PII. Instead of hoarding document scans, each completed check generates an ECDSA P-256 signed SHA-256 receipt hash that proves when and how screening occurred.',
  },
  {
    id: 'target-readiness',
    category: 'Security & Technical',
    question: 'What does "Target Readiness" mean on the Security page?',
    answer:
      'Frameworks labeled Target Readiness indicate that VeriGrid ID’s engineering architecture and controls are designed to align with those governance expectations prior to completing independent third-party audits or formal certification. We keep those labels explicit so security teams can evaluate accurately.',
  },
  {
    id: 'pricing-tiers',
    category: 'Pricing & Access',
    question: 'How does pricing work, and can teams test for free?',
    answer:
      'Yes. The Sandbox tier is free and includes 1,000 fixture checks per month so developers and compliance teams can evaluate workflows with zero commitment. Production-tier projections scale across Corridor Starter (5k–39k/mo), Regional Growth (40k–199k/mo), and Sovereign Enterprise (200k+/mo), with an interactive 25,000/mo cost estimator available in an expandable panel on the Pricing page.',
  },
  {
    id: 'annual-discount',
    category: 'Pricing & Access',
    question: 'How does the annual billing toggle affect estimates?',
    answer:
      'Switching the Pricing page to Annual (-15%) applies a 15% discount to the base per-check adapter rate while keeping flat infrastructure add-ons unchanged. The estimator displays both the blended monthly cost per verification and projected annual savings.',
  },
  {
    id: 'how-to-start',
    category: 'Pricing & Access',
    question: 'How do we request sandbox access or start a Phase 1 partnership conversation?',
    answer:
      'Click Request API Key in the top navigation bar or footer to open the intake drawer. Enter your name, work email, organization, expected monthly volume, and priority corridors (such as The Gambia Phase 1). In this preview environment, submissions are validated locally and summarized on screen.',
  },
];

export const ABOUT_IMPORTANCE = [
  {
    index: '01',
    title: 'Faster Access to Financial Services',
    description:
      'Slow manual ID reviews and blurry document uploads force legitimate customers and small businesses to abandon account opening. Reliable registry-backed verification helps banks and fintechs onboard honest users in seconds instead of days.',
  },
  {
    index: '02',
    title: 'Stronger Defense Against Fraud',
    description:
      'Paper scans and disconnected spreadsheets are easy to forge and hard to cross-check. Direct, normalized verification against official authority workflows closes synthetic identity gaps and reduces costly manual review backlogs.',
  },
  {
    index: '03',
    title: 'Auditability Without Hoarding Data',
    description:
      'Regulated teams need proof that every check happened properly — without creating massive honeypots of scanned passports and ID cards. Signed SHA-256 provenance receipts give auditors verifiable evidence while minimizing retained personal data.',
  },
  {
    index: '04',
    title: 'Built to Grow Across Borders',
    description:
      'West African institutions rarely stop at one market. By establishing a clean, modular adapter architecture in The Gambia first, businesses can prepare once and expand into Senegal, Liberia, and future regional corridors without rewriting compliance software.',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    title: 'Honest Readiness Over Hype',
    detail:
      'We clearly separate sandbox fixtures, active partnership tracks, planned expansion adapters, and target compliance frameworks — never inflating uptime or claiming unsigned MoUs as live rails.',
  },
  {
    title: 'One Stable Schema',
    detail:
      'Country-specific registry quirks stay inside modular adapters. Client applications keep one predictable request contract, decision structure, and HMAC-signed webhook format.',
  },
  {
    title: 'Review-Friendly Risk Nuance',
    detail:
      'Real names and local records contain legitimate variations. Rather than bluntly rejecting borderline matches, structured review flags keep compliance officers in control.',
  },
  {
    title: 'Sovereign-Minded Infrastructure',
    detail:
      'Designed around TLS 1.3 transport, envelope encryption, regional residency pinning targets, and optional single-tenant enclave deployment for regulated institutions.',
  },
];

export const ABOUT_AUDIENCES = [
  {
    group: 'Banks & Microfinance Institutions',
    useCase: 'Accelerate retail KYC, business account KYB, and audit-ready regulatory reporting with lower manual overhead.',
  },
  {
    group: 'Fintechs & Payment Providers',
    useCase: 'Verify customers and merchants consistently via API so onboarding keeps pace with mobile and digital growth.',
  },
  {
    group: 'Remittance & Telecom Operators',
    useCase: 'Screen senders and agents across neighboring West African corridors using one unified compliance layer.',
  },
  {
    group: 'Compliance & Security Teams',
    useCase: 'Inspect transparent provenance traces, signed receipts, and clearly documented security readiness before rollout.',
  },
];
