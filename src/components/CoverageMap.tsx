import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, Search, Shield } from 'lucide-react';
import {
  CAPABILITY_LABELS,
  CORRIDOR_OPTIONS,
  REGISTRIES,
} from '../data/registries';
import type {
  CheckCapability,
  CorridorId,
  RegistrySource,
  RoutingMode,
} from '../types/kyc';
import { filterRegistries } from '../utils/calculations';

interface CoverageMapProps {
  mode?: 'preview' | 'full';
  onOpenFullCoverage?: () => void;
  onTestInSandbox?: (countryCode: string) => void;
}

const CAPABILITY_KEYS: Array<CheckCapability | 'all'> = [
  'all',
  'national_id',
  'biometric_id',
  'corporate_registry',
  'tax_tin',
  'sanctions_pep',
];

const CORRIDOR_LINKS: Array<[string, string]> = [
  ['sn-cni', 'gm-gid'],
  ['gm-gid', 'lr-nir'],
];

const FUTURE_ADAPTER_SLOTS = [
  { id: 'slot-gw', label: 'GW / SL', x: 205, y: 242, caption: 'Modular Slot' },
  { id: 'slot-ecowas', label: 'ECOWAS +', x: 356, y: 238, caption: 'Drop-in Adapter' },
];

export function CoverageMap({
  mode = 'preview',
  onOpenFullCoverage,
  onTestInSandbox,
}: CoverageMapProps) {
  const [corridor, setCorridor] = useState<CorridorId>('all');
  const [capability, setCapability] = useState<CheckCapability | 'all'>('all');
  const [routingMode, setRoutingMode] = useState<RoutingMode | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('gm-gid');

  const filtered = useMemo(
    () =>
      filterRegistries(REGISTRIES, {
        corridor,
        capability,
        routingMode,
        query,
      }),
    [corridor, capability, routingMode, query]
  );

  const selectedRegistry: RegistrySource | undefined =
    filtered.find((item) => item.id === selectedId) ??
    filtered[0] ??
    REGISTRIES.find((item) => item.id === selectedId);

  const visibleIds = new Set(filtered.map((item) => item.id));

  return (
    <section
      id="coverage"
      className="border-b border-[#DEDCD3] bg-[#F0EFEA]/55 scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              West Africa Registry Mesh &amp; Expansion Roadmap
            </p>
            <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
              Launching in The Gambia, engineered for West Africa.
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
              Inspect our Phase 1 wedge corridor in The Gambia (integration sandbox fixtures pending formal MoUs) alongside planned Phase 2 expansion adapters for Senegal and Liberia.
            </p>
          </div>

          {mode === 'preview' && onOpenFullCoverage && (
            <button
              type="button"
              onClick={onOpenFullCoverage}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1A1A1A] hover:text-[#FF5E2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Full Coverage Explorer</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF9F6] border border-[#DEDCD3] rounded-lg w-fit"
            role="tablist"
            aria-label="Filter by corridor phase"
          >
            {CORRIDOR_OPTIONS.map((opt) => {
              const active = corridor === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCorridor(opt.id)}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                      : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center">
              <span className="sr-only">Search corridors</span>
              <Search
                className="w-4 h-4 text-[#66665F] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or authority"
                className="w-60 bg-white border border-[#DEDCD3] rounded-md pl-9 pr-3 py-2 text-[13.5px] text-[#1A1A1A] placeholder:text-[#787870] focus-visible:outline-2 focus-visible:outline-[#FF5E2B]"
              />
            </label>

            <label className="inline-flex items-center gap-2 text-[13px] text-[#4B4B46]">
              <span className="whitespace-nowrap">Readiness</span>
              <select
                value={routingMode}
                onChange={(e) => setRoutingMode(e.target.value as RoutingMode | 'all')}
                className="bg-white border border-[#DEDCD3] rounded-md px-3 py-2 text-[13.5px] text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-[#FF5E2B]"
              >
                <option value="all">All Readiness</option>
                <option value="integration_fixture">Integration / Sandbox Fixture</option>
                <option value="planned_adapter">Planned Corridor Adapter</option>
              </select>
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-[13px]">
          <span className="text-[#66665F]">Check type:</span>
          {CAPABILITY_KEYS.map((key) => {
            const active = capability === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCapability(key)}
                className={`pb-0.5 border-b transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#FF5E2B] text-[#1A1A1A] font-semibold'
                    : 'border-transparent text-[#4B4B46] hover:text-[#1A1A1A]'
                }`}
              >
                {key === 'all' ? 'All Capabilities' : CAPABILITY_LABELS[key]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          <div className="lg:col-span-7 bg-[#1A1A1A] border border-[#2F2F2B] rounded-xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#2F2F2B] text-[12.5px]">
              <span className="text-[#D2D0C8] font-medium">
                West Africa Coastal Corridor Mesh ({filtered.length} shown)
              </span>
              <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#A8A69E]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF5E2B]" aria-hidden="true" />
                  Phase 1: GM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#D99B26]" aria-hidden="true" />
                  Phase 2: SN &amp; LR
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full border border-[#6E6C64]" aria-hidden="true" />
                  Modular slot
                </span>
              </div>
            </div>

            <div className="py-2 flex-1 flex items-center justify-center">
              <svg
                viewBox="48 48 416 322"
                className="w-full h-auto max-h-[420px] mx-auto block"
                role="img"
                aria-label="Abstract geometric corridor map highlighting The Gambia as primary launch corridor with Senegal and Liberia as Phase 2 expansion corridors"
              >
                <defs>
                  <pattern id="meshGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path
                      d="M 28 0 L 0 0 0 28"
                      fill="none"
                      stroke="#292925"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect x="48" y="48" width="416" height="322" rx="8" fill="#151513" />
                <rect x="48" y="48" width="416" height="322" rx="8" fill="url(#meshGrid)" />

                {/* Abstract West African Atlantic coastal silhouette */}
                <path
                  d="M150 96 L218 82 L308 88 L412 108 L434 214 L424 316 L338 308 L294 328 L254 316 L214 276 L178 228 L142 186 L128 156 L136 124 Z"
                  fill="#1F1F1C"
                  stroke="#32322D"
                  strokeWidth="1.2"
                />

                {/* Atlantic / coastal longitude reference lines */}
                <text x="64" y="80" fill="#5D5B54" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  ATLANTIC COASTAL CORRIDOR
                </text>
                <text x="64" y="346" fill="#5D5B54" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  SCHEMA v1.0 · MODULAR ADAPTER TOPOLOGY
                </text>

                {/* Primary Gambia River inset line */}
                <path
                  d="M148 175 L196 172"
                  stroke="#FF5E2B"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  opacity={visibleIds.has('gm-gid') ? 0.5 : 0.15}
                />

                {/* Links to optional modular ECOWAS slots */}
                <line
                  x1="168"
                  y1="175"
                  x2="205"
                  y2="242"
                  stroke="#3A3A34"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="258"
                  y1="296"
                  x2="356"
                  y2="238"
                  stroke="#3A3A34"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* Active & Phase 2 corridor links */}
                {CORRIDOR_LINKS.map(([fromId, toId]) => {
                  const from = REGISTRIES.find((r) => r.id === fromId);
                  const to = REGISTRIES.find((r) => r.id === toId);
                  if (!from || !to) return null;
                  const touchesSelected =
                    selectedRegistry &&
                    (fromId === selectedRegistry.id || toId === selectedRegistry.id);
                  const bothVisible = visibleIds.has(fromId) && visibleIds.has(toId);
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={from.coordinates.x}
                      y1={from.coordinates.y}
                      x2={to.coordinates.x}
                      y2={to.coordinates.y}
                      stroke={
                        touchesSelected
                          ? '#FF5E2B'
                          : bothVisible
                          ? '#5D5A50'
                          : '#282824'
                      }
                      strokeWidth={touchesSelected ? 2 : 1.2}
                      strokeDasharray="5 4"
                      className={touchesSelected ? 'animate-route-dash' : undefined}
                    />
                  );
                })}

                {/* Future modular adapter slots */}
                {FUTURE_ADAPTER_SLOTS.map((slot) => (
                  <g key={slot.id} opacity="0.62">
                    <circle
                      cx={slot.x}
                      cy={slot.y}
                      r={4.5}
                      fill="#151513"
                      stroke="#6E6C64"
                      strokeWidth="1.2"
                      strokeDasharray="2 2"
                    />
                    <text
                      x={slot.x + 10}
                      y={slot.y + 3}
                      fill="#8E8C84"
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {slot.label}
                    </text>
                  </g>
                ))}

                {/* Interactive GM / SN / LR corridor nodes */}
                {REGISTRIES.map((reg) => {
                  const isVisible = visibleIds.has(reg.id);
                  const isSelected = selectedRegistry?.id === reg.id;
                  const isPrimary = reg.corridor === 'phase_1_gm';
                  const nodeFill = isPrimary
                    ? '#FF5E2B'
                    : isSelected
                    ? '#FF5E2B'
                    : '#D99B26';

                  const labelOffsetY = reg.isoCode === 'GM' ? 4 : reg.isoCode === 'SN' ? -2 : 5;
                  const labelText =
                    reg.isoCode === 'GM'
                      ? 'GM · Banjul (Phase 1)'
                      : reg.isoCode === 'SN'
                      ? 'SN · Dakar (Phase 2)'
                      : 'LR · Monrovia (Phase 2)';

                  return (
                    <g
                      key={reg.id}
                      onClick={() => setSelectedId(reg.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(reg.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${reg.country} (${reg.phaseBadge})`}
                      className="cursor-pointer focus:outline-none"
                      opacity={isVisible ? 1 : 0.28}
                    >
                      {(isSelected || isPrimary) && (
                        <circle
                          cx={reg.coordinates.x}
                          cy={reg.coordinates.y}
                          r={isSelected ? 15 : 12}
                          fill="none"
                          stroke={isPrimary ? '#FF5E2B' : '#D99B26'}
                          strokeWidth="1.4"
                          className="animate-pulse-ring"
                        />
                      )}
                      <circle
                        cx={reg.coordinates.x}
                        cy={reg.coordinates.y}
                        r={isSelected ? 8 : isPrimary ? 7 : 5.8}
                        fill={nodeFill}
                        stroke="#151513"
                        strokeWidth="2"
                      />
                      <text
                        x={reg.coordinates.x + 14}
                        y={reg.coordinates.y + labelOffsetY}
                        fill={isSelected ? '#FAF9F6' : '#D5D3CB'}
                        fontSize={isSelected ? '11.5' : '10.5'}
                        fontWeight={isSelected || isPrimary ? '600' : '500'}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {labelText}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DEDCD3] rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            {filtered.length === 0 ? (
              <div className="my-auto py-8 text-center">
                <p className="font-display font-semibold text-[18px] text-[#1A1A1A] mb-2">
                  No corridors match those filters
                </p>
                <p className="text-[14px] text-[#4B4B46] mb-5">
                  Broaden your search or reset corridor and capability filters to inspect all West Africa adapters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCorridor('all');
                    setCapability('all');
                    setRoutingMode('all');
                    setQuery('');
                  }}
                  className="bg-[#1A1A1A] text-white text-[13.5px] font-medium px-4 py-2 rounded-md cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : selectedRegistry ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span
                      className={`text-[12.5px] font-medium inline-flex items-center gap-1.5 ${
                        selectedRegistry.corridor === 'phase_1_gm'
                          ? 'text-[#B43B14]'
                          : 'text-[#8A5E08]'
                      }`}
                    >
                      <Shield
                        className={`w-3.5 h-3.5 shrink-0 ${
                          selectedRegistry.corridor === 'phase_1_gm'
                            ? 'text-[#FF5E2B]'
                            : 'text-[#D99B26]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{selectedRegistry.phaseBadge}</span>
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#1A1A1A] tabular-nums">
                      {selectedRegistry.isoCode}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[24px] tracking-[-0.02em] text-[#1A1A1A] mb-1">
                    {selectedRegistry.country}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#8A5E08] mb-2">
                    {selectedRegistry.corridorLabel}
                  </p>
                  <p className="text-[14px] text-[#4B4B46] mb-5">
                    {selectedRegistry.authorityName}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#DEDCD3] mb-5">
                    <div>
                      <div className="text-[12px] text-[#66665F] mb-0.5">Readiness</div>
                      <div className="font-mono font-semibold text-[13.5px] text-[#1A1A1A]">
                        {selectedRegistry.readinessLabel}
                      </div>
                    </div>
                    <div>
                      <div className="text-[12px] text-[#66665F] mb-0.5">Target Latency</div>
                      <div className="font-mono font-semibold text-[13.5px] text-[#1A1A1A] tabular-nums">
                        {selectedRegistry.targetLatencyLabel}
                      </div>
                    </div>
                  </div>

                  <dl className="space-y-3 text-[13.5px] mb-5">
                    <div>
                      <dt className="text-[#66665F] text-[12px]">Primary Workflow / Rail</dt>
                      <dd className="font-medium text-[#1A1A1A]">{selectedRegistry.primaryRail}</dd>
                    </div>
                    <div>
                      <dt className="text-[#66665F] text-[12px]">Fallback / Escalation Path</dt>
                      <dd className="font-medium text-[#1A1A1A]">{selectedRegistry.fallbackRail}</dd>
                    </div>
                    <div>
                      <dt className="text-[#66665F] text-[12px]">Target Residency Edge</dt>
                      <dd className="font-mono text-[12.5px] text-[#1A1A1A]">
                        {selectedRegistry.dataResidency}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#66665F] text-[12px]">SLA Posture</dt>
                      <dd className="text-[#4B4B46]">{selectedRegistry.targetSlaLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-[#66665F] text-[12px] mb-1">Check Capabilities</dt>
                      <dd className="text-[#4B4B46]">
                        {selectedRegistry.capabilities
                          .map((c) => CAPABILITY_LABELS[c])
                          .join(' · ')}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-[13.5px] leading-[1.6] text-[#4B4B46] pt-3 border-t border-[#DEDCD3]">
                    {selectedRegistry.notes}
                  </p>
                </div>

                {onTestInSandbox && (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onTestInSandbox(selectedRegistry.isoCode)}
                      className="w-full py-2.5 px-4 bg-[#1A1A1A] hover:bg-[#30302C] text-white text-[13.5px] font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      Inspect {selectedRegistry.country} Fixture in Sandbox
                    </button>
                  </div>
                )}
              </>
            ) : null}
          </div>
        </div>

        <div className="mb-8 bg-white border border-[#DEDCD3] rounded-xl px-5 py-4 flex items-start gap-3">
          <Layers className="w-5 h-5 text-[#D99B26] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[14px] leading-[1.6] text-[#4B4B46]">
            <strong className="font-semibold text-[#1A1A1A]">Modular West Africa adapter layer:</strong>{' '}
            Additional West African corridors can be plugged in via modular adapters without changing the core VeriGrid API schema, webhook signatures, or audit receipt format.
          </p>
        </div>

        <div className="bg-white border border-[#DEDCD3] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DEDCD3] bg-[#FAF9F6] text-[12.5px] font-semibold text-[#4B4B46]">
                  <th className="py-3 px-4">Jurisdiction</th>
                  <th className="py-3 px-4">Phase</th>
                  <th className="py-3 px-4">Authorities / Workflows</th>
                  <th className="py-3 px-4">Readiness</th>
                  <th className="py-3 px-4">Capabilities</th>
                  <th className="py-3 px-4 text-right">Target Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEDCD3] text-[13.5px]">
                {filtered.map((reg) => {
                  const isSelected = selectedRegistry?.id === reg.id;
                  return (
                    <tr
                      key={reg.id}
                      onClick={() => setSelectedId(reg.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#F0EFEA]/80' : 'hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <td className="py-3 px-4 font-medium text-[#1A1A1A] whitespace-nowrap">
                        {reg.country}
                        <span className="ml-2 font-mono text-[12px] text-[#66665F]">
                          {reg.isoCode}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-mono text-[12px] font-medium text-[#8A5E08]">
                        {reg.phaseBadge}
                      </td>
                      <td className="py-3 px-4 text-[#4B4B46]">{reg.shortAuthority}</td>
                      <td className="py-3 px-4 text-[#1A1A1A] whitespace-nowrap">
                        {reg.readinessLabel}
                      </td>
                      <td className="py-3 px-4 text-[#4B4B46]">
                        {reg.capabilities.map((c) => CAPABILITY_LABELS[c]).join(' · ')}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[#1A1A1A] whitespace-nowrap">
                        {reg.targetLatencyLabel}
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 px-4 text-center text-[#66665F]">
                      No corridors match the active filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
