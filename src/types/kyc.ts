export type AppRoute =
  | 'home'
  | 'coverage'
  | 'sandbox'
  | 'benchmarks'
  | 'pricing'
  | 'security'
  | 'docs'
  | 'guide'
  | 'qa'
  | 'about';

export type QaCategory = 'all' | 'Overview' | 'Corridors & MoUs' | 'Pricing & Access' | 'Security & Technical';

export interface QaItem {
  id: string;
  category: Exclude<QaCategory, 'all'>;
  question: string;
  answer: string;
}

export interface UserGuideStep {
  id: string;
  number: string;
  title: string;
  audience: string;
  summary: string;
  checklist: string[];
  tip: string;
  ctaLabel: string;
  route: AppRoute;
}

export type CorridorId = 'all' | 'phase_1_gm' | 'phase_2_expansion';

export type CheckCapability =
  | 'national_id'
  | 'biometric_id'
  | 'corporate_registry'
  | 'tax_tin'
  | 'sanctions_pep';

export type RoutingMode = 'integration_fixture' | 'planned_adapter';

export interface RegistrySource {
  id: string;
  country: string;
  isoCode: string;
  corridor: Exclude<CorridorId, 'all'>;
  corridorLabel: string;
  phaseBadge: string;
  readinessLabel: string;
  authorityName: string;
  shortAuthority: string;
  capabilities: CheckCapability[];
  routingMode: RoutingMode;
  primaryRail: string;
  fallbackRail: string;
  targetSlaLabel: string;
  targetLatencyLabel: string;
  dataResidency: string;
  coordinates: { x: number; y: number };
  notes: string;
}

export type CodeLanguage = 'curl' | 'typescript' | 'python' | 'node';

export interface SandboxScenario {
  id: string;
  title: string;
  shortLabel: string;
  category: 'KYC' | 'KYB';
  countryCode: string;
  fixtureBadge: string;
  endpoint: string;
  httpStatus: number;
  decision: 'VERIFIED_FIXTURE' | 'REVIEW_REQUIRED' | 'ADAPTER_FALLBACK_FIXTURE';
  confidenceScore: number;
  latencyMs: number;
  primarySource: string;
  fallbackUsed: boolean;
  failoverNote?: string;
  receiptHash: string;
  requestPayload: Record<string, unknown>;
  responsePayload: Record<string, unknown>;
  webhookPayload: Record<string, unknown>;
  provenanceSteps: {
    step: string;
    rail: string;
    durationMs: number;
    outcome: 'ok' | 'flagged' | 'fallback';
    detail: string;
  }[];
  signals: {
    label: string;
    value: string;
    status: 'pass' | 'review' | 'info';
  }[];
}

export interface LatencyPoint {
  window: string;
  registryP50: number;
  registryP95: number;
  ocrP50: number;
  ocrP95: number;
  passRate: number;
  reviewRate: number;
  failRate: number;
}

export interface FunnelMetric {
  stage: string;
  beforeUnified: number;
  afterUnified: number;
  deltaLabel: string;
}

export interface FailoverNode {
  id: string;
  corridor: string;
  railName: string;
  status: 'fixture' | 'rerouted' | 'planned';
  latencyMs: number;
  circuitState: 'closed' | 'half_open' | 'open';
  readinessLabel: string;
  timeline: {
    offsetLabel: string;
    startPct: number;
    widthPct: number;
    phase: 'healthy' | 'spike' | 'breaker' | 'fallback';
    note: string;
  }[];
}

export interface PricingAddOn {
  id: string;
  label: string;
  description: string;
  perCheckUsd: number;
  flatMonthlyUsd: number;
}

export interface PricingEstimate {
  monthlyVolume: number;
  annualBilling: boolean;
  tierName: 'Sandbox' | 'Corridor Starter' | 'Regional Growth' | 'Sovereign Enterprise';
  basePerCheckUsd: number;
  addOnPerCheckUsd: number;
  blendedPerCheckUsd: number;
  flatAddOnMonthlyUsd: number;
  estimatedMonthlyTotalUsd: number;
  estimatedAnnualTotalUsd: number;
  annualSavingsUsd: number;
  dedicatedThroughputRps: number;
  uptimeTarget: string;
  supportTier: string;
}

export interface DocSection {
  id: string;
  category: 'Quickstart' | 'Verification' | 'Webhooks' | 'Governance';
  title: string;
  summary: string;
  endpoint?: { method: 'POST' | 'GET'; path: string };
  bullets: string[];
  codeTitle: string;
  code: string;
}

export interface ApiKeyFormState {
  fullName: string;
  workEmail: string;
  companyName: string;
  monthlyVolume: string;
  corridors: string[];
  useCase: string;
}

export interface ApiKeyFormErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
  corridors?: string;
}
