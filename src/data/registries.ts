import type {
  CheckCapability,
  DocSection,
  FailoverNode,
  FunnelMetric,
  LatencyPoint,
  PricingAddOn,
  RegistrySource,
  SandboxScenario,
} from '../types/kyc';

export const CAPABILITY_LABELS: Record<CheckCapability, string> = {
  national_id: 'National ID / GAM ID',
  biometric_id: 'Biometric Match',
  corporate_registry: 'Corporate Registry',
  tax_tin: 'GRA TIN Check',
  sanctions_pep: 'AML & PEP Screening',
};

export const CORRIDOR_OPTIONS = [
  { id: 'all', label: 'All West Africa Corridors' },
  { id: 'phase_1_gm', label: 'Phase 1: The Gambia (GM)' },
  { id: 'phase_2_expansion', label: 'Phase 2: Senegal & Liberia' },
] as const;

export const REGISTRIES: RegistrySource[] = [
  {
    id: 'gm-gid',
    country: 'The Gambia',
    isoCode: 'GM',
    corridor: 'phase_1_gm',
    corridorLabel: 'Primary Launch Corridor (Active Partnership Track)',
    phaseBadge: 'Phase 1: GM',
    readinessLabel: 'Integration / Sandbox Fixture',
    authorityName: 'Gambia Immigration Dept (GAM ID), Registrar of Companies & GRA',
    shortAuthority: 'GID / Registrar / GRA',
    capabilities: [
      'national_id',
      'biometric_id',
      'corporate_registry',
      'tax_tin',
      'sanctions_pep',
    ],
    routingMode: 'integration_fixture',
    primaryRail: 'GID / GAM ID & National ID Workflows (Sandbox Fixture)',
    fallbackRail: 'Signed Verification Cache + Manual Review Queue',
    targetSlaLabel: 'Partnership track (MoU pending)',
    targetLatencyLabel: '320–480 ms target',
    dataResidency: 'gm-banjul-edge-1 (sovereign target)',
    coordinates: { x: 168, y: 175 },
    notes:
      'Flagship launch wedge corridor covering GAM ID & national ID workflows, Registrar of Companies incorporation checks, and GRA TIN verification. Exposed as deterministic sandbox fixtures until formal bilateral MoUs are executed.',
  },
  {
    id: 'sn-cni',
    country: 'Senegal',
    isoCode: 'SN',
    corridor: 'phase_2_expansion',
    corridorLabel: 'Planned Expansion Corridor',
    phaseBadge: 'Phase 2: SN',
    readinessLabel: 'Planned Corridor Adapter',
    authorityName: 'CNI National ID · Biometric & AML Screening Adapter',
    shortAuthority: 'CNI / Biometric / AML',
    capabilities: ['national_id', 'biometric_id', 'corporate_registry', 'sanctions_pep'],
    routingMode: 'planned_adapter',
    primaryRail: 'CNI Identity & Biometric Verification Adapter (Planned)',
    fallbackRail: 'Secondary Document Verification + Watchlist Screen',
    targetSlaLabel: 'Pre-launch scoping',
    targetLatencyLabel: '450–680 ms target',
    dataResidency: 'sn-dakar-edge-planned',
    coordinates: { x: 158, y: 132 },
    notes:
      'First neighboring expansion corridor sharing the same normalized API schema as The Gambia. Focused on CNI national ID matching, biometric liveness hooks, and regional AML/PEP screening.',
  },
  {
    id: 'lr-nir',
    country: 'Liberia',
    isoCode: 'LR',
    corridor: 'phase_2_expansion',
    corridorLabel: 'Planned Expansion Corridor',
    phaseBadge: 'Phase 2: LR',
    readinessLabel: 'Planned Corridor Adapter',
    authorityName: 'NIR National ID · Biometric & AML Screening Adapter',
    shortAuthority: 'NIR / Biometric / AML',
    capabilities: ['national_id', 'biometric_id', 'corporate_registry', 'sanctions_pep'],
    routingMode: 'planned_adapter',
    primaryRail: 'NIR Identity & Biometric Verification Adapter (Planned)',
    fallbackRail: 'Manual Escalation Queue + Watchlist Screen',
    targetSlaLabel: 'Pre-launch scoping',
    targetLatencyLabel: '480–720 ms target',
    dataResidency: 'lr-monrovia-edge-planned',
    coordinates: { x: 258, y: 296 },
    notes:
      'Second planned expansion adapter targeting Liberia NIR citizen identification, biometric matching readiness, and AML/sanctions screening through the unified VeriGrid verification schema.',
  },
];

export const LATENCY_SERIES: LatencyPoint[] = [
  { window: '00:00', registryP50: 310, registryP95: 760, ocrP50: 4280, ocrP95: 9600, passRate: 90.4, reviewRate: 7.0, failRate: 2.6 },
  { window: '02:00', registryP50: 298, registryP95: 730, ocrP50: 4120, ocrP95: 9250, passRate: 91.1, reviewRate: 6.5, failRate: 2.4 },
  { window: '04:00', registryP50: 292, registryP95: 705, ocrP50: 4050, ocrP95: 9000, passRate: 91.5, reviewRate: 6.2, failRate: 2.3 },
  { window: '06:00', registryP50: 308, registryP95: 775, ocrP50: 4390, ocrP95: 9900, passRate: 90.8, reviewRate: 6.7, failRate: 2.5 },
  { window: '08:00', registryP50: 344, registryP95: 890, ocrP50: 4980, ocrP95: 11400, passRate: 89.2, reviewRate: 7.9, failRate: 2.9 },
  { window: '10:00', registryP50: 368, registryP95: 950, ocrP50: 5420, ocrP95: 12600, passRate: 88.6, reviewRate: 8.4, failRate: 3.0 },
  { window: '12:00', registryP50: 356, registryP95: 910, ocrP50: 5210, ocrP95: 12100, passRate: 89.5, reviewRate: 7.7, failRate: 2.8 },
  { window: '14:00', registryP50: 372, registryP95: 980, ocrP50: 5580, ocrP95: 13100, passRate: 88.4, reviewRate: 8.5, failRate: 3.1 },
  { window: '16:00', registryP50: 342, registryP95: 865, ocrP50: 5010, ocrP95: 11500, passRate: 90.1, reviewRate: 7.3, failRate: 2.6 },
  { window: '18:00', registryP50: 326, registryP95: 815, ocrP50: 4680, ocrP95: 10500, passRate: 90.8, reviewRate: 6.8, failRate: 2.4 },
  { window: '20:00', registryP50: 315, registryP95: 780, ocrP50: 4410, ocrP95: 9850, passRate: 91.2, reviewRate: 6.4, failRate: 2.4 },
  { window: '22:00', registryP50: 304, registryP95: 745, ocrP50: 4250, ocrP95: 9450, passRate: 91.6, reviewRate: 6.1, failRate: 2.3 },
];

export const FUNNEL_METRICS: FunnelMetric[] = [
  { stage: 'Applicant Completion', beforeUnified: 64, afterUnified: 89, deltaLabel: '+25 pts' },
  { stage: 'First-Pass Auto Approve', beforeUnified: 49, afterUnified: 84, deltaLabel: '+35 pts' },
  { stage: 'Manual Review Queue', beforeUnified: 34, afterUnified: 9, deltaLabel: '-74%' },
  { stage: 'Synthetic ID Escape', beforeUnified: 19, afterUnified: 3, deltaLabel: '-84%' },
];

export const FAILOVER_NODES: FailoverNode[] = [
  {
    id: 'rail-gm-id',
    corridor: 'The Gambia (GM) · ID',
    railName: 'GID / GAM ID Fixture → Signed Cache',
    status: 'fixture',
    latencyMs: 328,
    circuitState: 'closed',
    readinessLabel: 'Phase 1 Fixture',
    timeline: [
      { offsetLabel: '0–190ms', startPct: 0, widthPct: 40, phase: 'healthy', note: 'Tokenized GAM ID & National ID schema validation' },
      { offsetLabel: '190–328ms', startPct: 40, widthPct: 26, phase: 'healthy', note: 'Fixture response normalized & ECDSA receipt signed' },
    ],
  },
  {
    id: 'rail-gm-kyb',
    corridor: 'The Gambia (GM) · KYB',
    railName: 'Registrar of Companies + GRA TIN',
    status: 'fixture',
    latencyMs: 418,
    circuitState: 'closed',
    readinessLabel: 'Phase 1 Fixture',
    timeline: [
      { offsetLabel: '0–210ms', startPct: 0, widthPct: 38, phase: 'healthy', note: 'Company standing lookup against Registrar fixture' },
      { offsetLabel: '210–418ms', startPct: 38, widthPct: 32, phase: 'healthy', note: 'GRA TIN match & beneficial officer screening' },
    ],
  },
  {
    id: 'rail-sn-adapter',
    corridor: 'Senegal (SN) · Adapter',
    railName: 'CNI Biometric → Fallback Drill',
    status: 'rerouted',
    latencyMs: 642,
    circuitState: 'half_open',
    readinessLabel: 'Phase 2 Planned',
    timeline: [
      { offsetLabel: '0–250ms', startPct: 0, widthPct: 30, phase: 'spike', note: 'Simulated upstream latency crossed 850ms budget' },
      { offsetLabel: '250–330ms', startPct: 30, widthPct: 12, phase: 'breaker', note: 'Circuit breaker tripped to avoid retry storm' },
      { offsetLabel: '330–642ms', startPct: 42, widthPct: 42, phase: 'fallback', note: 'Secondary verification queue & AML screen completed' },
    ],
  },
  {
    id: 'rail-lr-adapter',
    corridor: 'Liberia (LR) · Adapter',
    railName: 'NIR ID + Biometric / AML Adapter',
    status: 'planned',
    latencyMs: 496,
    circuitState: 'closed',
    readinessLabel: 'Phase 2 Planned',
    timeline: [
      { offsetLabel: '0–240ms', startPct: 0, widthPct: 36, phase: 'healthy', note: 'Normalized NIR contract & biometric hook check' },
      { offsetLabel: '240–496ms', startPct: 36, widthPct: 36, phase: 'healthy', note: 'Sanctions & PEP screening envelope sealed' },
    ],
  },
];

export const SANDBOX_SCENARIOS: SandboxScenario[] = [
  {
    id: 'gm-instant-match',
    title: 'The Gambia — GAM ID & National ID Match',
    shortLabel: 'GM: GAM ID Match',
    category: 'KYC',
    countryCode: 'GM',
    fixtureBadge: 'Integration / Sandbox Fixture',
    endpoint: '/v1/verifications',
    httpStatus: 200,
    decision: 'VERIFIED_FIXTURE',
    confidenceScore: 98.8,
    latencyMs: 328,
    primarySource: 'GID / GAM ID Workflow (Sandbox Fixture)',
    fallbackUsed: false,
    receiptHash: 'sha256:4a9c2f1e8b7d6035a2c4f8e1b9d7a3c5f0e2d4b6a8c1e3f5a7b9d2c4e6f801a2',
    requestPayload: {
      type: 'individual_kyc',
      country: 'GM',
      document_type: 'gam_id',
      id_number: 'GM-1992-0482917',
      first_name: 'Fatou',
      last_name: 'Jallow',
      date_of_birth: '1992-04-18',
      policy_profile: 'gambia_fintech_tier_2',
      screening: ['aml', 'sanctions', 'pep'],
    },
    responsePayload: {
      verification_id: 'ver_01JMGAM001K8T2',
      mode: 'sandbox_fixture',
      mou_status: 'active_partnership_track',
      status: 'verified_fixture',
      confidence_score: 0.988,
      latency_ms: 328,
      routing: {
        corridor: 'gm_gid_national_id',
        adapter_phase: 'phase_1',
        residency_target: 'gm-banjul-edge-1',
      },
      attributes: {
        full_name_match: 1.0,
        dob_match: true,
        id_format_valid: true,
        sanctions_hit: false,
        pep_hit: false,
      },
      receipt: {
        algorithm: 'SHA-256-ECDSA',
        hash: 'sha256:4a9c2f1e8b7d6035a2c4f8e1b9d7a3c5f0e2d4b6a8c1e3f5a7b9d2c4e6f801a2',
        issued_at: '2026-12-29T14:23:00Z',
      },
    },
    webhookPayload: {
      event_id: 'evt_01JMGAM001H8N2',
      type: 'verification.fixture_completed',
      signature_header: 't=1798554180,v1=6e2a9c4b8f0d1a3e5c7b9d0f2a4c6e8b',
      data: {
        verification_id: 'ver_01JMGAM001K8T2',
        country: 'GM',
        decision: 'VERIFIED_FIXTURE',
        receipt_hash: 'sha256:4a9c2f1e...01a2',
      },
    },
    provenanceSteps: [
      { step: '1. Payload tokenization', rail: 'VeriGrid Edge (Banjul Target)', durationMs: 28, outcome: 'ok', detail: 'Schema validated; sensitive identifiers encrypted under envelope key.' },
      { step: '2. GAM ID workflow check', rail: 'GID Fixture Adapter', durationMs: 244, outcome: 'ok', detail: 'Deterministic fixture matched name, DOB, and active GAM ID status.' },
      { step: '3. AML & PEP screen', rail: 'UN / OFAC / Regional Lists', durationMs: 42, outcome: 'ok', detail: '0 exact or fuzzy watchlist hits returned.' },
      { step: '4. Policy receipt signing', rail: 'HSM Key Ring', durationMs: 14, outcome: 'ok', detail: 'Tamper-evident ECDSA P-256 provenance receipt generated.' },
    ],
    signals: [
      { label: 'Name similarity', value: '100.0%', status: 'pass' },
      { label: 'Date of birth', value: 'Exact match', status: 'pass' },
      { label: 'Watchlists', value: 'Clear (0 hits)', status: 'pass' },
      { label: 'Corridor status', value: 'Sandbox fixture', status: 'info' },
    ],
  },
  {
    id: 'gm-company-gra',
    title: 'The Gambia — Registrar of Companies & GRA TIN',
    shortLabel: 'GM: Company & TIN',
    category: 'KYB',
    countryCode: 'GM',
    fixtureBadge: 'Integration / Sandbox Fixture',
    endpoint: '/v1/entities/verify',
    httpStatus: 200,
    decision: 'VERIFIED_FIXTURE',
    confidenceScore: 97.6,
    latencyMs: 418,
    primarySource: 'Registrar of Companies & GRA TIN (Fixture)',
    fallbackUsed: false,
    receiptHash: 'sha256:7c3d9a8b1e2f405c9f4b2c8e1d7a6503b8c9f012a4e67d31c8b2a19044e5f612',
    requestPayload: {
      type: 'business_kyb',
      country: 'GM',
      registration_number: '2021/C8412',
      gra_tin: 'TIN-19-0048219',
      legal_name: 'Senegambia Payments & Clearing Ltd',
      include_ubos: true,
      ubo_threshold_percent: 25,
      screening: ['aml', 'sanctions', 'pep'],
    },
    responsePayload: {
      verification_id: 'ver_01JMGAM002B3Z1',
      mode: 'sandbox_fixture',
      mou_status: 'active_partnership_track',
      status: 'verified_fixture',
      confidence_score: 0.976,
      latency_ms: 418,
      entity: {
        legal_name: 'SENEGAMBIA PAYMENTS & CLEARING LTD',
        registrar_status: 'active_fixture',
        gra_tin_match: true,
        incorporation_year: 2021,
      },
      officers: [
        { name: 'Lamin Ceesay', role: 'Managing Director', ownership_pct: 55.0, pep_hit: false },
        { name: 'Mariama Touray', role: 'Director', ownership_pct: 30.0, pep_hit: false },
      ],
      receipt: {
        algorithm: 'SHA-256-ECDSA',
        hash: 'sha256:7c3d9a8b1e2f405c9f4b2c8e1d7a6503b8c9f012a4e67d31c8b2a19044e5f612',
        issued_at: '2026-12-29T14:23:05Z',
      },
    },
    webhookPayload: {
      event_id: 'evt_01JMGAM002T4Y2',
      type: 'entity.fixture_verified',
      signature_header: 't=1798554185,v1=1f3e5d7c9b0a2f4e6d8c0b1a3f5e7d9c',
      data: {
        verification_id: 'ver_01JMGAM002B3Z1',
        country: 'GM',
        gra_tin_match: true,
        officers_screened: 2,
      },
    },
    provenanceSteps: [
      { step: '1. Entity lookup', rail: 'Registrar of Companies (Fixture)', durationMs: 184, outcome: 'ok', detail: 'Active incorporation record and director roster matched.' },
      { step: '2. Tax ID cross-check', rail: 'GRA TIN Adapter (Fixture)', durationMs: 146, outcome: 'ok', detail: 'Registered TIN matched legal entity name and tax status.' },
      { step: '3. Director AML screening', rail: 'UN / OFAC / Regional Lists', durationMs: 72, outcome: 'ok', detail: '2 controlling officers screened with zero hits.' },
      { step: '4. Audit bundle signing', rail: 'HSM Key Ring', durationMs: 16, outcome: 'ok', detail: 'Signed corporate compliance snapshot issued.' },
    ],
    signals: [
      { label: 'Registrar standing', value: 'Active (fixture)', status: 'pass' },
      { label: 'GRA TIN check', value: 'Exact match', status: 'pass' },
      { label: 'Directors screened', value: '2 clear', status: 'pass' },
      { label: 'Adapter phase', value: 'Phase 1: GM', status: 'info' },
    ],
  },
  {
    id: 'gm-name-mismatch',
    title: 'The Gambia — Name Mismatch Review Flag',
    shortLabel: 'GM: Review Flag',
    category: 'KYC',
    countryCode: 'GM',
    fixtureBadge: 'Integration / Sandbox Fixture',
    endpoint: '/v1/verifications',
    httpStatus: 200,
    decision: 'REVIEW_REQUIRED',
    confidenceScore: 67.4,
    latencyMs: 356,
    primarySource: 'GID National ID Workflow (Fixture)',
    fallbackUsed: false,
    receiptHash: 'sha256:3c7e1a9d40b8f2654c19a7e2b3d4f6091a8c2e5b7d9f0a3c4e6b8d1f2a3c5e7b',
    requestPayload: {
      type: 'individual_kyc',
      country: 'GM',
      document_type: 'national_id',
      id_number: 'GM-1988-0923410',
      first_name: 'Modou',
      last_name: 'Njie',
      date_of_birth: '1988-11-02',
      policy_profile: 'gambia_fintech_tier_2',
      screening: ['aml', 'sanctions', 'pep'],
    },
    responsePayload: {
      verification_id: 'ver_01JMGAM003R2L4',
      mode: 'sandbox_fixture',
      status: 'review_required',
      confidence_score: 0.674,
      latency_ms: 356,
      reason_codes: ['SURNAME_DIVERGENCE', 'MIDDLE_NAME_OMITTED'],
      routing: {
        corridor: 'gm_gid_national_id',
        adapter_phase: 'phase_1',
        residency_target: 'gm-banjul-edge-1',
      },
      attributes: {
        full_name_match: 0.67,
        dob_match: true,
        sanctions_hit: false,
        pep_hit: false,
      },
      receipt: {
        algorithm: 'SHA-256-ECDSA',
        hash: 'sha256:3c7e1a9d40b8f2654c19a7e2b3d4f6091a8c2e5b7d9f0a3c4e6b8d1f2a3c5e7b',
        issued_at: '2026-12-29T14:23:12Z',
      },
    },
    webhookPayload: {
      event_id: 'evt_01JMGAM003C8W3',
      type: 'verification.review_required',
      signature_header: 't=1798554192,v1=7a2f9c0e1b3d5a7c9e0f2b4d6a8c0e2f',
      data: {
        verification_id: 'ver_01JMGAM003R2L4',
        country: 'GM',
        decision: 'REVIEW_REQUIRED',
        reason_codes: ['SURNAME_DIVERGENCE'],
        recommended_action: 'request_supporting_document',
      },
    },
    provenanceSteps: [
      { step: '1. Payload tokenization', rail: 'VeriGrid Edge (Banjul Target)', durationMs: 22, outcome: 'ok', detail: 'Schema validated and matched to GM policy profile.' },
      { step: '2. National ID workflow', rail: 'GID Fixture Adapter', durationMs: 274, outcome: 'flagged', detail: 'DOB matched; surname distance below 0.82 policy threshold.' },
      { step: '3. AML & PEP screen', rail: 'UN / OFAC / Regional Lists', durationMs: 44, outcome: 'ok', detail: 'No watchlist hits on submitted or fixture name variants.' },
      { step: '4. Policy engine decision', rail: 'Tier 2 Ruleset', durationMs: 16, outcome: 'flagged', detail: 'Escalated to manual review with structured reason codes.' },
    ],
    signals: [
      { label: 'Name similarity', value: '67.0% (Flag)', status: 'review' },
      { label: 'Date of birth', value: 'Exact match', status: 'pass' },
      { label: 'Policy trigger', value: 'SURNAME_DIVERGENCE', status: 'review' },
      { label: 'Next step', value: 'Manual review', status: 'info' },
    ],
  },
  {
    id: 'sn-lr-expansion-fallback',
    title: 'Senegal & Liberia — Expansion Adapter Fallback',
    shortLabel: 'SN/LR: Adapter Preview',
    category: 'KYC',
    countryCode: 'SN',
    fixtureBadge: 'Phase 2 Planned Adapter',
    endpoint: '/v1/verifications',
    httpStatus: 200,
    decision: 'ADAPTER_FALLBACK_FIXTURE',
    confidenceScore: 92.4,
    latencyMs: 642,
    primarySource: 'SN CNI Adapter → Secondary Fallback Drill',
    fallbackUsed: true,
    failoverNote:
      'Demonstrates how Phase 2 West African adapters (Senegal CNI / Liberia NIR) plug into the exact same schema and trigger automatic failover under latency spikes.',
    receiptHash: 'sha256:8d1f3a5c7e9b0d2f4a6c8e0b2d4f6a8c1e3b5d7f9a0c2e4b6d8f1a3c5e7b9d2f',
    requestPayload: {
      type: 'individual_kyc',
      country: 'SN',
      document_type: 'cni_biometric',
      id_number: '1-754-1990-00842',
      first_name: 'Awa',
      last_name: 'Diop',
      date_of_birth: '1990-09-11',
      allow_fallback_rail: true,
      timeout_budget_ms: 900,
    },
    responsePayload: {
      verification_id: 'ver_01JMSEN004V9K1',
      mode: 'planned_adapter_preview',
      adapter_phase: 'phase_2',
      status: 'adapter_fallback_fixture',
      confidence_score: 0.924,
      latency_ms: 642,
      routing: {
        primary_adapter: 'sn_cni_biometric',
        primary_outcome: 'simulated_timeout_340ms',
        served_by: 'secondary_review_cache',
        fallback_invoked: true,
      },
      attributes: {
        full_name_match: 0.95,
        dob_match: true,
        biometric_ready: true,
        aml_screen_clear: true,
      },
      receipt: {
        algorithm: 'SHA-256-ECDSA',
        hash: 'sha256:8d1f3a5c7e9b0d2f4a6c8e0b2d4f6a8c1e3b5d7f9a0c2e4b6d8f1a3c5e7b9d2f',
        issued_at: '2026-12-29T14:23:20Z',
      },
    },
    webhookPayload: {
      event_id: 'evt_01JMSEN004D3L6',
      type: 'verification.fallback_succeeded',
      signature_header: 't=1798554200,v1=9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b',
      data: {
        verification_id: 'ver_01JMSEN004V9K1',
        country: 'SN',
        primary_adapter: 'sn_cni_biometric',
        decision: 'ADAPTER_FALLBACK_FIXTURE',
      },
    },
    provenanceSteps: [
      { step: '1. Primary adapter call', rail: 'Senegal CNI Adapter (Planned)', durationMs: 340, outcome: 'flagged', detail: 'Simulated latency exceeded 340ms per-hop budget.' },
      { step: '2. Automatic failover', rail: 'Circuit Breaker Router', durationMs: 18, outcome: 'fallback', detail: 'Shifted to secondary review queue without breaking API schema.' },
      { step: '3. Biometric & AML hook', rail: 'Modular Adapter Layer', durationMs: 268, outcome: 'fallback', detail: 'Confirmed CNI attribute alignment and watchlist clearance.' },
      { step: '4. Audit receipt signed', rail: 'HSM Key Ring', durationMs: 16, outcome: 'ok', detail: 'Failover trace recorded inside signed provenance receipt.' },
    ],
    signals: [
      { label: 'Adapter phase', value: 'Phase 2: SN / LR', status: 'info' },
      { label: 'Total latency', value: '642 ms (<900ms)', status: 'pass' },
      { label: 'Biometric hook', value: 'Schema ready', status: 'pass' },
      { label: 'AML screening', value: 'Clear (0 hits)', status: 'pass' },
    ],
  },
];

export const ARCHITECTURE_TABS = [
  {
    id: 'webhooks',
    label: 'Webhook Events',
    title: 'Deterministic, signed webhook delivery',
    description:
      'Every state transition emits an HMAC-SHA256 signed event with exponential backoff retries and replay protection timestamps.',
    items: [
      { code: 'verification.fixture_completed', detail: 'Emitted during sandbox testing when a GM, SN, or LR fixture resolves above your threshold.' },
      { code: 'verification.review_required', detail: 'Emitted when name divergence, incomplete TIN data, or watchlist overlap needs human sign-off.' },
      { code: 'verification.fallback_succeeded', detail: 'Audit-tagged notice when circuit breaking automatically completes a check via a secondary rail.' },
      { code: 'entity.fixture_verified', detail: 'Contains Registrar of Companies standing, GRA TIN match status, and officer AML screening.' },
    ],
    snippetTitle: 'Signature Verification (Node.js)',
    snippet: `import crypto from 'node:crypto';

export function verifySignature(rawBody: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=')));
  const payload = \`\${parts.t}.\${rawBody}\`;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
}`,
  },
  {
    id: 'idempotency',
    label: 'Idempotency & Rate Limits',
    title: 'Safe retries without duplicate verification billing',
    description:
      'Pass an Idempotency-Key header on every POST check. Duplicate network retries return the original signed receipt for 24 hours.',
    items: [
      { code: 'Idempotency-Key', detail: 'UUIDv4 scoped per workspace; identical payloads replay with X-Idempotent-Replay: true.' },
      { code: 'Token-Bucket Quotas', detail: 'Burst up to 3x committed RPS with standard X-RateLimit-Remaining headers.' },
      { code: 'Per-Hop Timeout Budgets', detail: 'Declare timeout_budget_ms to force deterministic failover before client onboarding stalls.' },
      { code: 'Modular Adapters', detail: 'Plug future West African country adapters behind the exact same retry and timeout contract.' },
    ],
    snippetTitle: 'Idempotent Request Headers',
    snippet: `POST /v1/verifications HTTP/1.1
Host: api.verigrid.id
Authorization: Bearer vg_test_94k2...
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000
X-VeriGrid-Timeout-Budget: 900`,
  },
  {
    id: 'residency',
    label: 'Data Residency Controls',
    title: 'Pin sensitive lookups to West African sovereign targets',
    description:
      'Enforce country-level routing policies so identity payloads remain inside designated regional processing boundaries as formal MoUs come online.',
    items: [
      { code: 'gm-banjul-edge-1', detail: 'Target sovereign enclave design for The Gambia GAM ID, Registrar, and GRA TIN checks.' },
      { code: 'sn-dakar-edge-planned', detail: 'Planned regional adapter zone for Senegal CNI biometric and AML verification flows.' },
      { code: 'lr-monrovia-edge-planned', detail: 'Planned regional adapter zone for Liberia NIR identity and compliance screening.' },
      { code: 'Zero-Retention Mode', detail: 'Option to keep only salted cryptographic receipt hashes after webhook delivery.' },
    ],
    snippetTitle: 'Workspace Residency Policy',
    snippet: `{
  "workspace_id": "ws_gambia_launch",
  "enforce_region_pinning": true,
  "rules": [
    { "country": "GM", "zone": "gm-banjul-edge-1", "retain_pii_hours": 0 },
    { "country": "SN", "zone": "sn-dakar-edge-planned", "retain_pii_hours": 0 },
    { "country": "LR", "zone": "lr-monrovia-edge-planned", "retain_pii_hours": 0 }
  ]
}`,
  },
  {
    id: 'audit',
    label: 'Data Protection & Audit Trails',
    title: 'Inspector-ready compliance provenance',
    description:
      'Export tamper-evident evidence bundles combining policy version, corridor adapter source, match scores, and timestamped consent logs.',
    items: [
      { code: 'ECDSA Receipts', detail: 'Every response includes a verifiable receipt hash tied to the exact policy profile.' },
      { code: 'Data Subject Erasure', detail: 'API-driven erasure removes transient payloads while retaining legal proof of check.' },
      { code: 'Role-Based Access', detail: 'Separate API credentials for sandbox developers, compliance reviewers, and auditors.' },
      { code: 'Retention Windows', detail: 'Configurable per jurisdiction from 0 hours (hash-only) up to 7-year regulatory archive.' },
    ],
    snippetTitle: 'Evidence Export Endpoint',
    snippet: `GET /v1/verifications/ver_01JMGAM001K8T2/audit-bundle HTTP/1.1
Authorization: Bearer vg_audit_readonly_...

# Returns signed JSON + PDF-ready summary containing:
# consent_timestamp, adapter_source, policy_version, receipt_hash`,
  },
] as const;

export const PRICING_ADDONS: PricingAddOn[] = [
  {
    id: 'continuous_pep',
    label: 'Continuous AML, PEP & Sanctions Monitoring',
    description: 'Ongoing delta screening against UN, OFAC, and regional West African watchlists.',
    perCheckUsd: 0.04,
    flatMonthlyUsd: 0,
  },
  {
    id: 'ubo_graph',
    label: 'Corporate Ownership & GRA TIN Cross-Check',
    description: 'Automated director roster and tax-ID verification across business registries.',
    perCheckUsd: 0.14,
    flatMonthlyUsd: 0,
  },
  {
    id: 'sovereign_enclave',
    label: 'Dedicated Sovereign Enclave',
    description: 'Isolated single-tenant regional cluster with private peering and custom key ring.',
    perCheckUsd: 0,
    flatMonthlyUsd: 1500,
  },
];

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'quickstart-auth',
    category: 'Quickstart',
    title: 'Authentication & Environments',
    summary:
      'Use separate bearer keys for sandbox (vg_test_*) and production (vg_live_*) traffic. All Phase 1 Gambia (GM) and Phase 2 expansion adapters (SN, LR) share one unified authentication header.',
    bullets: [
      'Rotate keys independently via the workspace console or API without downtime.',
      'Restrict credentials by CIDR allowlist and specific West African corridors.',
      'All endpoints require TLS 1.3; plaintext HTTP requests are rejected at the edge.',
    ],
    codeTitle: 'Quickstart Request (The Gambia — GM)',
    code: `curl https://api.verigrid.id/v1/verifications \\
  -H "Authorization: Bearer vg_test_82f0a19c..." \\
  -H "Idempotency-Key: $(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "individual_kyc",
    "country": "GM",
    "document_type": "gam_id",
    "id_number": "GM-1992-0482917",
    "first_name": "Fatou",
    "last_name": "Jallow",
    "date_of_birth": "1992-04-18"
  }'`,
  },
  {
    id: 'verify-individual',
    category: 'Verification',
    title: 'Run Individual KYC Check',
    summary:
      'Submit normalized identity attributes for The Gambia (GAM ID / National ID), Senegal (CNI adapter), or Liberia (NIR adapter) and receive a signed compliance receipt.',
    endpoint: { method: 'POST', path: '/v1/verifications' },
    bullets: [
      'Modular country adapters keep request and response schemas identical across expansion corridors.',
      'Optional policy_profile controls auto-approve thresholds and required biometric hooks.',
      'Returns reason_codes whenever manual review or secondary documentation is recommended.',
    ],
    codeTitle: 'TypeScript SDK Pattern',
    code: `const result = await fetch('https://api.verigrid.id/v1/verifications', {
  method: 'POST',
  headers: {
    Authorization: \`Bearer \${process.env.VERIGRID_API_KEY}\`,
    'Idempotency-Key': crypto.randomUUID(),
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    type: 'individual_kyc',
    country: 'GM',
    document_type: 'gam_id',
    id_number: 'GM-1992-0482917',
    first_name: 'Fatou',
    last_name: 'Jallow',
    date_of_birth: '1992-04-18',
  }),
}).then((res) => res.json());`,
  },
  {
    id: 'verify-entity',
    category: 'Verification',
    title: 'Verify Business & GRA TIN',
    summary:
      'Query Registrar of Companies incorporation details, validate GRA TIN matching, and screen directors in a single orchestrated request.',
    endpoint: { method: 'POST', path: '/v1/entities/verify' },
    bullets: [
      'Designed initially for The Gambia Registrar of Companies & GRA TIN workflows (sandbox fixture pending MoU).',
      'Returns incorporation standing, tax-ID match indicator, and officer AML status.',
      'Supports future West African corporate registry adapters without breaking client payloads.',
    ],
    codeTitle: 'Corporate KYB Payload (The Gambia)',
    code: `{
  "type": "business_kyb",
  "country": "GM",
  "registration_number": "2021/C8412",
  "gra_tin": "TIN-19-0048219",
  "legal_name": "Senegambia Payments & Clearing Ltd",
  "include_ubos": true,
  "screening": ["aml", "sanctions", "pep"]
}`,
  },
  {
    id: 'webhook-security',
    category: 'Webhooks',
    title: 'Webhook Signature Verification',
    summary:
      'Verify every incoming webhook using the VeriGrid-Signature header before updating onboarding state in your ledger.',
    endpoint: { method: 'POST', path: '/webhooks/your-endpoint' },
    bullets: [
      'Reject timestamps older than 5 minutes to prevent replay attacks.',
      'Respond with HTTP 2xx within 10 seconds; heavier jobs should process asynchronously.',
      'Failed deliveries retry exponentially over 72 hours with full delivery logs.',
    ],
    codeTitle: 'Python HMAC Check',
    code: `import hmac, hashlib

def verify_webhook(raw_body: bytes, header: str, secret: str) -> bool:
    parts = dict(item.split("=", 1) for item in header.split(","))
    signed = f"{parts['t']}.".encode() + raw_body
    digest = hmac.new(secret.encode(), signed, hashlib.sha256).hexdigest()
    return hmac.compare_digest(digest, parts["v1"])`,
  },
  {
    id: 'audit-residency',
    category: 'Governance',
    title: 'Audit Bundles & Residency Targets',
    summary:
      'Retrieve regulator-ready evidence packets or configure zero-retention hashing per corridor to meet strict data protection expectations.',
    endpoint: { method: 'GET', path: '/v1/verifications/:id/audit-bundle' },
    bullets: [
      'Includes exact timestamp, policy snapshot, corridor adapter trace, and receipt signature.',
      'Configurable retention windows support hash-only compliance proofs.',
      'Target residency zones align with Banjul (GM), Dakar (SN), and Monrovia (LR) deployments.',
    ],
    codeTitle: 'Example Audit Receipt Response',
    code: `{
  "verification_id": "ver_01JMGAM001K8T2",
  "receipt_algorithm": "SHA-256-ECDSA",
  "receipt_hash": "sha256:4a9c2f1e8b7d6035a2c4f8e1b9d7a3c5...",
  "residency_target": "gm-banjul-edge-1",
  "pii_retained": false,
  "corridor_mode": "sandbox_fixture"
}`,
  },
];

export const SECURITY_CONTROLS = [
  {
    title: 'Encryption & Key Custody',
    status: 'Standard',
    detail:
      'TLS 1.3 in transit, AES-256-GCM envelope encryption at rest, and optional customer-managed KMS keys on Sovereign Enterprise plans.',
  },
  {
    title: 'Role-Based Access Control',
    status: 'Configurable',
    detail:
      'Granular scopes separating sandbox developers, compliance reviewers, audit exporters, and billing administrators with SSO/SAML.',
  },
  {
    title: 'Immutable Audit Logs',
    status: 'Standard',
    detail:
      'Append-only verification provenance with signed ECDSA receipt hashes, rail failover traces, and timestamped consent records.',
  },
  {
    title: 'SOC 2 Type II & ISO 27001',
    status: 'Target Readiness',
    detail:
      'Control matrix and architecture designed around SOC 2 Type II and ISO/IEC 27001 trust criteria; independent audit documentation planned alongside commercial launch.',
  },
];
