import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { PRICING_ADDONS } from '../data/registries';
import {
  calculatePricingEstimate,
  formatCurrencyUsd,
  formatPerCheckUsd,
} from '../utils/calculations';

interface PricingSectionProps {
  onRequestQuote: (summary: string) => void;
  onOpenSandbox?: () => void;
}

const VOLUME_STOPS = [10000, 25000, 50000, 100000, 250000, 500000];

const TIER_CARDS = [
  {
    id: 'Sandbox',
    matchTier: 'Sandbox',
    name: 'Sandbox',
    audience: 'For developer evaluation',
    startingRate: '$0',
    rateUnit: 'Free test fixtures',
    included: '1,000 fixture checks / mo',
    sla: 'Best-effort sandbox uptime',
    features: [
      'The Gambia GAM ID, Registrar & GRA TIN fixtures',
      'Signed webhook & receipt inspector',
      'Rate-limited multi-language keys',
    ],
    ctaLabel: 'Launch Sandbox',
    highlight: false,
  },
  {
    id: 'Corridor Starter',
    matchTier: 'Corridor Starter',
    name: 'Corridor Starter',
    audience: 'For Phase 1 Gambia launches',
    startingRate: '$0.490',
    rateUnit: 'starting / check',
    included: '5k–39k / mo · 25 RPS',
    sla: 'Partnership track target',
    features: [
      'Single-corridor GM adapter access',
      'Shared Slack & developer support',
      'HMAC webhooks & receipt hashing',
    ],
    ctaLabel: 'Request API Key',
    highlight: false,
  },
  {
    id: 'Regional Growth',
    matchTier: 'Regional Growth',
    name: 'Regional Growth',
    audience: 'For scaling West Africa teams',
    startingRate: '$0.380',
    rateUnit: 'starting / check',
    included: '40k–199k / mo · 75 RPS',
    sla: '99.9% target (adapter SLA)',
    features: [
      'GM Phase 1 + priority SN & LR adapters',
      'Priority Slack & compliance review',
      'Policy routing & fallback rules',
    ],
    ctaLabel: 'Request API Key',
    highlight: true,
  },
  {
    id: 'Sovereign Enterprise',
    matchTier: 'Sovereign Enterprise',
    name: 'Sovereign Enterprise',
    audience: 'For banks & regulated PSPs',
    startingRate: '$0.240',
    rateUnit: 'starting / check',
    included: '200k+ / mo · Custom RPS',
    sla: 'Custom SLA (post-MoU)',
    features: [
      'Single-tenant sovereign enclave option',
      'Customer-managed KMS keys',
      'Dedicated engineer & 24/7 escalation',
    ],
    ctaLabel: 'Contact Sales',
    highlight: false,
  },
];

const TIER_MATRIX = [
  {
    name: 'Sandbox',
    volumeRange: 'Up to 1,000 fixtures/mo',
    baseRate: '$0.000',
    throughput: '10 RPS',
    sla: 'Best-effort',
    residency: 'Shared test sandbox',
  },
  {
    name: 'Corridor Starter',
    volumeRange: '5k – 39k checks/mo',
    baseRate: '$0.490',
    throughput: '25 RPS',
    sla: 'Partnership target',
    residency: 'Banjul edge target',
  },
  {
    name: 'Regional Growth',
    volumeRange: '40k – 199k checks/mo',
    baseRate: '$0.380',
    throughput: '75 RPS',
    sla: '99.9% target',
    residency: 'Multi-corridor pin',
  },
  {
    name: 'Sovereign Enterprise',
    volumeRange: '200k+ checks/mo',
    baseRate: '$0.240',
    throughput: '250+ RPS',
    sla: 'Custom (post-MoU)',
    residency: 'Single-tenant enclave',
  },
];

export function PricingSection({ onRequestQuote, onOpenSandbox }: PricingSectionProps) {
  const [monthlyVolume, setMonthlyVolume] = useState<number>(25000);
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [calculatorOpen, setCalculatorOpen] = useState<boolean>(false);
  const [addOnsOpen, setAddOnsOpen] = useState<boolean>(false);
  const [slaTableOpen, setSlaTableOpen] = useState<boolean>(false);

  const estimate = useMemo(
    () =>
      calculatePricingEstimate(
        monthlyVolume,
        annualBilling,
        selectedAddOns,
        PRICING_ADDONS
      ),
    [monthlyVolume, annualBilling, selectedAddOns]
  );

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="pricing" className="bg-[#FAF9F6] border-b border-[#DEDCD3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DEDCD3] mb-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              Pricing &amp; Commercial Tiers
            </p>
            <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
              Clear corridor pricing from sandbox pilot to regional scale.
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
              Start free with deterministic fixtures for The Gambia, then move into volume tiers as bilateral MoUs activate across Phase 1 and planned West African expansion adapters.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#F0EFEA] border border-[#DEDCD3] rounded-lg w-fit shrink-0"
            role="tablist"
            aria-label="Billing cadence"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!annualBilling}
              onClick={() => setAnnualBilling(false)}
              className={`px-3.5 py-2 text-[13px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                !annualBilling
                  ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                  : 'text-[#4B4B46] hover:text-[#1A1A1A]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={annualBilling}
              onClick={() => setAnnualBilling(true)}
              className={`px-3.5 py-2 text-[13px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                annualBilling
                  ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                  : 'text-[#4B4B46] hover:text-[#1A1A1A]'
              }`}
            >
              Annual (-15%)
            </button>
          </div>
        </div>

        {/* 4 Clean Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-10 items-stretch">
          {TIER_CARDS.map((tier) => {
            const isActiveEstimate = tier.matchTier === estimate.tierName;
            return (
              <div
                key={tier.id}
                className={`rounded-xl p-6 flex flex-col justify-between border transition-colors ${
                  tier.highlight
                    ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#FAF9F6]'
                    : isActiveEstimate
                    ? 'bg-white border-[#1A1A1A] text-[#1A1A1A]'
                    : 'bg-white border-[#DEDCD3] text-[#1A1A1A]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h2 className="font-display font-bold text-[19px] leading-snug">
                      {tier.name}
                    </h2>
                    {tier.highlight && (
                      <span className="font-mono text-[11.5px] font-medium text-[#D99B26] shrink-0">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[13px] mb-5 ${
                      tier.highlight ? 'text-[#BDBBB2]' : 'text-[#66665F]'
                    }`}
                  >
                    {tier.audience}
                  </p>

                  <div
                    className={`pb-5 mb-5 border-b ${
                      tier.highlight ? 'border-[#32322E]' : 'border-[#DEDCD3]'
                    }`}
                  >
                    <div className="font-mono text-[30px] leading-tight font-semibold tabular-nums tracking-[-0.02em]">
                      {tier.startingRate}
                    </div>
                    <div
                      className={`text-[12.5px] mt-1 ${
                        tier.highlight ? 'text-[#BDBBB2]' : 'text-[#66665F]'
                      }`}
                    >
                      {tier.rateUnit}
                    </div>
                  </div>

                  <div className="mb-5 space-y-1">
                    <div className="font-mono text-[12.5px] font-medium tabular-nums">
                      {tier.included}
                    </div>
                    <div
                      className={`text-[12.5px] ${
                        tier.highlight ? 'text-[#D99B26]' : 'text-[#8A5E08]'
                      }`}
                    >
                      {tier.sla}
                    </div>
                  </div>

                  <ul
                    className={`space-y-2.5 text-[13.5px] mb-6 ${
                      tier.highlight ? 'text-[#E5E3DC]' : 'text-[#4B4B46]'
                    }`}
                  >
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            tier.highlight ? 'text-[#FF5E2B]' : 'text-[#1A1A1A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (tier.id === 'Sandbox' && onOpenSandbox) {
                      onOpenSandbox();
                    } else {
                      onRequestQuote(`${tier.name} plan inquiry (${tier.included})`);
                    }
                  }}
                  className={`w-full py-2.5 px-4 text-[13.5px] font-semibold rounded-md transition-colors cursor-pointer ${
                    tier.highlight
                      ? 'bg-[#FF5E2B] hover:bg-[#E14B1C] text-white'
                      : 'bg-[#F0EFEA] hover:bg-[#E6E4DC] text-[#1A1A1A] border border-[#DEDCD3]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        {/* Expandable Sections below the 4 tier cards */}
        <div className="space-y-4">
          {/* Volume Calculator Accordion (default 25,000 checks/mo) */}
          <div className="bg-white border border-[#DEDCD3] rounded-xl overflow-hidden">
            <button
              type="button"
              aria-expanded={calculatorOpen}
              onClick={() => setCalculatorOpen((open) => !open)}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              <div>
                <span className="font-display font-semibold text-[16px] text-[#1A1A1A] block">
                  Interactive Volume Cost Estimator
                </span>
                <span className="text-[13px] text-[#66665F]">
                  Model monthly spend across tiers · Currently set to{' '}
                  <span className="font-mono tabular-nums text-[#1A1A1A]">
                    {monthlyVolume.toLocaleString()}
                  </span>{' '}
                  checks/mo ({estimate.tierName})
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#4B4B46] shrink-0 transition-transform duration-150 ${
                  calculatorOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {calculatorOpen && (
              <div className="px-6 pb-6 pt-5 border-t border-[#DEDCD3] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#DEDCD3] rounded-xl p-6 flex flex-col justify-center min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <label
                      htmlFor="volume-slider"
                      className="font-display font-semibold text-[18px] leading-snug text-[#1A1A1A]"
                    >
                      Monthly Verification Volume
                    </label>
                    <span className="font-mono text-[26px] leading-tight font-semibold text-[#1A1A1A] tabular-nums">
                      {monthlyVolume.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#66665F] mb-5">
                    Slide to project your blended rate across The Gambia and West Africa corridors.{' '}
                    {selectedAddOns.length > 0
                      ? `${selectedAddOns.length} add-on${selectedAddOns.length > 1 ? 's' : ''} applied.`
                      : 'No add-ons selected.'}
                  </p>

                  <input
                    id="volume-slider"
                    type="range"
                    min={5000}
                    max={500000}
                    step={5000}
                    value={monthlyVolume}
                    onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                    className="w-full h-2 bg-[#E6E4DC] rounded-lg appearance-none cursor-pointer accent-[#FF5E2B]"
                  />

                  <div className="flex flex-wrap items-center gap-2 mt-5">
                    {VOLUME_STOPS.map((stop) => {
                      const active = monthlyVolume === stop;
                      return (
                        <button
                          key={stop}
                          type="button"
                          onClick={() => setMonthlyVolume(stop)}
                          className={`px-3 py-1.5 text-[12px] font-mono tabular-nums rounded-sm border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#4B4B46] border-[#DEDCD3] hover:border-[#1A1A1A]'
                          }`}
                        >
                          {stop / 1000}k
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#1A1A1A] border border-[#2F2F2B] text-[#FAF9F6] rounded-xl p-6 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#32322E] mb-5">
                      <span className="text-[13px] font-medium text-[#D2D0C8] leading-normal">
                        Estimated Tier
                      </span>
                      <span className="font-mono text-[13px] font-semibold text-[#D99B26] leading-normal">
                        {estimate.tierName}
                      </span>
                    </div>

                    <div className="mb-5">
                      <div className="text-[12.5px] text-[#A8A69E] mb-1.5 leading-normal">
                        Blended Cost per Verification
                      </div>
                      <div className="font-mono text-[clamp(2rem,3vw,2.4rem)] leading-[1.15] font-semibold text-white tabular-nums tracking-[-0.02em]">
                        {formatPerCheckUsd(estimate.blendedPerCheckUsd)}
                      </div>
                      <p className="text-[13px] text-[#BDBBB2] mt-2 font-mono tabular-nums leading-relaxed">
                        {formatCurrencyUsd(estimate.estimatedMonthlyTotalUsd)} / mo
                        {estimate.annualSavingsUsd > 0 && (
                          <span className="text-[#D99B26] block sm:inline">
                            {' '}
                            · Saves {formatCurrencyUsd(estimate.annualSavingsUsd)}/yr
                          </span>
                        )}
                      </p>
                    </div>

                    <dl className="divide-y divide-[#32322E] text-[13px] mb-6">
                      <div className="py-2 flex items-baseline justify-between gap-3">
                        <dt className="text-[#A8A69E]">Base adapter rate</dt>
                        <dd className="font-mono tabular-nums text-white whitespace-nowrap">
                          {formatPerCheckUsd(estimate.basePerCheckUsd)}
                        </dd>
                      </div>
                      <div className="py-2 flex items-baseline justify-between gap-3">
                        <dt className="text-[#A8A69E]">Throughput ceiling</dt>
                        <dd className="font-mono tabular-nums text-white whitespace-nowrap">
                          {estimate.dedicatedThroughputRps} RPS
                        </dd>
                      </div>
                      <div className="py-2 flex items-baseline justify-between gap-3">
                        <dt className="text-[#A8A69E]">SLA Posture</dt>
                        <dd className="font-mono text-[#D99B26] text-right">
                          {estimate.uptimeTarget}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestQuote(
                        `${estimate.tierName} · ${monthlyVolume.toLocaleString()} checks/mo (${formatPerCheckUsd(
                          estimate.blendedPerCheckUsd
                        )} blended)`
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[14px] font-semibold px-5 py-3 rounded-md transition-colors cursor-pointer"
                  >
                    <span>Request API Key / Custom Quote</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Add-Ons Accordion */}
          <div className="bg-white border border-[#DEDCD3] rounded-xl overflow-hidden">
            <button
              type="button"
              aria-expanded={addOnsOpen}
              onClick={() => setAddOnsOpen((open) => !open)}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              <div>
                <span className="font-display font-semibold text-[16px] text-[#1A1A1A] block">
                  Compliance &amp; Infrastructure Add-Ons
                </span>
                <span className="text-[13px] text-[#66665F]">
                  Optional PEP monitoring, business tax/corporate enrichment, and single-tenant enclaves
                  {selectedAddOns.length > 0 ? ` · ${selectedAddOns.length} active` : ''}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#4B4B46] shrink-0 transition-transform duration-150 ${
                  addOnsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {addOnsOpen && (
              <div className="px-6 pb-6 pt-3 border-t border-[#DEDCD3] space-y-3">
                {PRICING_ADDONS.map((addon) => {
                  const checked = selectedAddOns.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg border transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#FAF9F6] border-[#1A1A1A]'
                          : 'bg-white border-[#DEDCD3] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddOn(addon.id)}
                          className="mt-1 h-4 w-4 accent-[#FF5E2B] shrink-0"
                        />
                        <div>
                          <div className="text-[14px] font-medium text-[#1A1A1A]">
                            {addon.label}
                          </div>
                          <div className="text-[13px] text-[#66665F] mt-0.5">
                            {addon.description}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[12.5px] font-medium text-[#1A1A1A] tabular-nums whitespace-nowrap shrink-0 pl-7 sm:pl-0">
                        {addon.flatMonthlyUsd > 0
                          ? `+${formatCurrencyUsd(addon.flatMonthlyUsd)}/mo`
                          : `+${formatPerCheckUsd(addon.perCheckUsd)}/check`}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* SLA & Tier Comparison Matrix Accordion */}
          <div className="bg-white border border-[#DEDCD3] rounded-xl overflow-hidden">
            <button
              type="button"
              aria-expanded={slaTableOpen}
              onClick={() => setSlaTableOpen((open) => !open)}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              <div>
                <span className="font-display font-semibold text-[16px] text-[#1A1A1A] block">
                  Full SLA &amp; Tier Comparison Matrix
                </span>
                <span className="text-[13px] text-[#66665F]">
                  Compare volume bands, RPS limits, SLA posture, and residency targets across tiers
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#4B4B46] shrink-0 transition-transform duration-150 ${
                  slaTableOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {slaTableOpen && (
              <div className="border-t border-[#DEDCD3] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#DEDCD3] bg-[#FAF9F6] text-[12.5px] font-semibold text-[#4B4B46]">
                      <th className="py-3 px-5">Tier</th>
                      <th className="py-3 px-5">Monthly Volume</th>
                      <th className="py-3 px-5 text-right">Base Rate (Monthly)</th>
                      <th className="py-3 px-5 text-right">Throughput</th>
                      <th className="py-3 px-5 text-right">SLA Posture</th>
                      <th className="py-3 px-5">Residency Target</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DEDCD3] text-[13.5px]">
                    {TIER_MATRIX.map((row) => {
                      const isActive = row.name === estimate.tierName;
                      return (
                        <tr
                          key={row.name}
                          className={isActive ? 'bg-[#F0EFEA]/85' : undefined}
                        >
                          <td className="py-3 px-5 font-semibold text-[#1A1A1A] whitespace-nowrap">
                            {row.name}
                            {isActive && (
                              <span className="ml-2 text-[12px] font-medium text-[#B43B14]">
                                Estimated
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-5 font-mono text-[12.5px] text-[#4B4B46] tabular-nums whitespace-nowrap">
                            {row.volumeRange}
                          </td>
                          <td className="py-3 px-5 text-right font-mono tabular-nums text-[#1A1A1A]">
                            {row.baseRate}
                          </td>
                          <td className="py-3 px-5 text-right font-mono tabular-nums text-[#1A1A1A]">
                            {row.throughput}
                          </td>
                          <td className="py-3 px-5 text-right font-mono text-[12.5px] text-[#1A1A1A] whitespace-nowrap">
                            {row.sla}
                          </td>
                          <td className="py-3 px-5 text-[#4B4B46] whitespace-nowrap">
                            {row.residency}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
