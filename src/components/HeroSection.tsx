import { useState } from 'react';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onLaunchSandbox: () => void;
  onReadDocs: () => void;
}

type TraceKey = 'gm_gam_id' | 'gm_kyb_gra' | 'expansion_adapter';

interface TraceSpec {
  id: TraceKey;
  label: string;
  endpoint: string;
  targetNode: string;
  latencyMs: number;
  residency: string;
  decision: string;
  receipt: string;
  activeY: number;
}

const TRACE_SPECS: TraceSpec[] = [
  {
    id: 'gm_gam_id',
    label: 'GM GAM ID',
    endpoint: 'POST /v1/verifications',
    targetNode: 'GAM ID / GID · GM',
    latencyMs: 328,
    residency: 'gm-banjul-edge-1',
    decision: 'VERIFIED_FIXTURE',
    receipt: 'sha256:4a9c2f1e…01a2',
    activeY: 74,
  },
  {
    id: 'gm_kyb_gra',
    label: 'GM KYB + GRA',
    endpoint: 'POST /v1/entities/verify',
    targetNode: 'Registrar & GRA TIN · GM',
    latencyMs: 418,
    residency: 'gm-banjul-edge-1',
    decision: 'VERIFIED_FIXTURE',
    receipt: 'sha256:7d3b9a1f…e42c',
    activeY: 144,
  },
  {
    id: 'expansion_adapter',
    label: 'SN / LR Drill',
    endpoint: 'POST /v1/verifications',
    targetNode: 'SN / LR Planned Adapters',
    latencyMs: 642,
    residency: 'sn-dakar-edge-planned',
    decision: 'ADAPTER_FALLBACK_FIXTURE',
    receipt: 'sha256:9c1e5b2a…88f4',
    activeY: 214,
  },
];

export function HeroSection({ onLaunchSandbox, onReadDocs }: HeroSectionProps) {
  const [selectedTrace, setSelectedTrace] = useState<TraceKey>('gm_gam_id');
  const active = TRACE_SPECS.find((t) => t.id === selectedTrace) ?? TRACE_SPECS[0];

  return (
    <section className="border-b border-[#DEDCD3] bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#8A5E08] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D99B26] shrink-0" aria-hidden="true" />
              <span>Independent compliance infrastructure · West Africa</span>
            </p>

            <h1 className="font-display font-bold text-[#1A1A1A] text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.05] tracking-[-0.032em] mb-5">
              One unified KYC &amp; KYB API.
            </h1>

            <p className="text-[16.5px] leading-[1.68] text-[#4B4B46] max-w-[54ch] mb-8">
              Independent compliance infrastructure unifying banks, fintechs, and PSPs across West Africa—spanning The Gambia, Senegal, Liberia, and neighboring corridors—with identity, corporate registry, and tax checks through a single normalized API.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={onLaunchSandbox}
                className="inline-flex items-center gap-2 bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[14px] font-semibold px-5 py-3 rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
              >
                <span>Launch Interactive Sandbox</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onReadDocs}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F0EFEA] text-[#1A1A1A] border border-[#C9C6BA] text-[14px] font-semibold px-5 py-3 rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E2B]"
              >
                <BookOpen className="w-4 h-4 text-[#4B4B46]" aria-hidden="true" />
                <span>Read API Spec</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[13px] text-[#66665F] border-t border-[#DEDCD3] pt-5">
              <span className="whitespace-nowrap">Phase 1: The Gambia (GM)</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Phase 2: SN &amp; LR adapters</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">HMAC-signed receipts</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl bg-[#1A1A1A] border border-[#2F2F2B] text-[#FAF9F6] p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#32322E]">
                <div className="text-[12.5px] font-mono text-[#D2D0C8] tracking-[0.01em] truncate">
                  {active.endpoint}
                </div>

                <div
                  className="inline-flex items-center gap-1 p-1 rounded-md bg-[#262623] border border-[#353531]"
                  role="tablist"
                  aria-label="Inspect routing trace"
                >
                  {TRACE_SPECS.map((trace) => {
                    const isSelected = trace.id === selectedTrace;
                    return (
                      <button
                        key={trace.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedTrace(trace.id)}
                        className={`px-2.5 py-1 text-[12px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FAF9F6] text-[#1A1A1A]'
                            : 'text-[#BDBBB2] hover:text-white'
                        }`}
                      >
                        {trace.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="my-5 relative">
                <svg
                  viewBox="0 0 600 284"
                  className="w-full h-auto block"
                  role="img"
                  aria-label={`Routing topology showing ${active.endpoint} routing through VeriGrid Normalization Layer to ${active.targetNode}`}
                >
                  <defs>
                    <pattern id="gridDots" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="0.9" fill="#32322E" />
                    </pattern>
                  </defs>
                  <rect width="600" height="284" rx="8" fill="#151513" />
                  <rect width="600" height="284" rx="8" fill="url(#gridDots)" />

                  <path
                    d="M138 144 C 178 144, 188 144, 224 144"
                    stroke="#FF5E2B"
                    strokeWidth="2"
                    fill="none"
                    className="animate-route-dash"
                  />

                  <path
                    d="M356 144 C 392 144, 396 74, 428 74"
                    stroke={selectedTrace === 'gm_gam_id' ? '#D99B26' : '#3E3E39'}
                    strokeWidth={selectedTrace === 'gm_gam_id' ? '2.2' : '1.4'}
                    fill="none"
                    className={selectedTrace === 'gm_gam_id' ? 'animate-route-dash' : ''}
                  />
                  <path
                    d="M356 144 C 392 144, 396 144, 428 144"
                    stroke={selectedTrace === 'gm_kyb_gra' ? '#D99B26' : '#3E3E39'}
                    strokeWidth={selectedTrace === 'gm_kyb_gra' ? '2.2' : '1.4'}
                    fill="none"
                    className={selectedTrace === 'gm_kyb_gra' ? 'animate-route-dash' : ''}
                  />
                  <path
                    d="M356 144 C 392 144, 396 214, 428 214"
                    stroke={selectedTrace === 'expansion_adapter' ? '#FF5E2B' : '#3E3E39'}
                    strokeWidth={selectedTrace === 'expansion_adapter' ? '2.2' : '1.4'}
                    fill="none"
                    className={selectedTrace === 'expansion_adapter' ? 'animate-route-dash' : ''}
                  />

                  <g>
                    <rect x="16" y="106" width="122" height="76" rx="6" fill="#232321" stroke="#454540" />
                    <text x="28" y="131" fill="#A9A79F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                      CLIENT APP
                    </text>
                    <text x="28" y="150" fill="#FAF9F6" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Signed Request
                    </text>
                    <text x="28" y="167" fill="#FF5E2B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      TLS 1.3 · HMAC
                    </text>
                    <circle cx="138" cy="144" r="4" fill="#FF5E2B" />
                  </g>

                  <g>
                    <rect x="224" y="88" width="132" height="112" rx="6" fill="#232321" stroke="#FF5E2B" strokeWidth="1.25" />
                    <text x="238" y="114" fill="#FF5E2B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                      VERIGRID CORE
                    </text>
                    <text x="238" y="135" fill="#FAF9F6" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Normalization &amp;
                    </text>
                    <text x="238" y="152" fill="#FAF9F6" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Policy Router
                    </text>
                    <text x="238" y="176" fill="#C7C5BC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      {active.residency}
                    </text>
                    <circle cx="224" cy="144" r="4" fill="#FAF9F6" />
                    <circle cx="356" cy="144" r="4" fill="#D99B26" />
                  </g>

                  <g>
                    <rect
                      x="428"
                      y="46"
                      width="156"
                      height="56"
                      rx="6"
                      fill={selectedTrace === 'gm_gam_id' ? '#26231B' : '#1E1E1C'}
                      stroke={selectedTrace === 'gm_gam_id' ? '#D99B26' : '#353531'}
                      strokeWidth={selectedTrace === 'gm_gam_id' ? '1.5' : '1'}
                    />
                    <text x="441" y="70" fill="#FAF9F6" fontSize="11.2" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      GAM ID / GID · GM
                    </text>
                    <text x="441" y="88" fill="#D99B26" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      Fixture · 328 ms target
                    </text>
                    {selectedTrace === 'gm_gam_id' && (
                      <>
                        <circle cx="428" cy="74" r="6" fill="none" stroke="#D99B26" className="animate-pulse-ring" />
                        <circle cx="428" cy="74" r="3.5" fill="#D99B26" />
                      </>
                    )}
                  </g>

                  <g>
                    <rect
                      x="428"
                      y="116"
                      width="156"
                      height="56"
                      rx="6"
                      fill={selectedTrace === 'gm_kyb_gra' ? '#26231B' : '#1E1E1C'}
                      stroke={selectedTrace === 'gm_kyb_gra' ? '#D99B26' : '#353531'}
                      strokeWidth={selectedTrace === 'gm_kyb_gra' ? '1.5' : '1'}
                    />
                    <text x="441" y="140" fill="#FAF9F6" fontSize="11.2" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      Registrar &amp; GRA TIN
                    </text>
                    <text x="441" y="158" fill="#D99B26" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      KYB Fixture · 418 ms
                    </text>
                    {selectedTrace === 'gm_kyb_gra' && (
                      <>
                        <circle cx="428" cy="144" r="6" fill="none" stroke="#D99B26" className="animate-pulse-ring" />
                        <circle cx="428" cy="144" r="3.5" fill="#D99B26" />
                      </>
                    )}
                  </g>

                  <g>
                    <rect
                      x="428"
                      y="186"
                      width="156"
                      height="56"
                      rx="6"
                      fill={selectedTrace === 'expansion_adapter' ? '#291D1A' : '#1E1E1C'}
                      stroke={selectedTrace === 'expansion_adapter' ? '#FF5E2B' : '#353531'}
                      strokeWidth={selectedTrace === 'expansion_adapter' ? '1.5' : '1'}
                    />
                    <text x="441" y="210" fill="#FAF9F6" fontSize="11.2" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                      SN / LR Adapters
                    </text>
                    <text x="441" y="228" fill="#FF5E2B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      Phase 2 · 642 ms drill
                    </text>
                    {selectedTrace === 'expansion_adapter' && (
                      <>
                        <circle cx="428" cy="214" r="6" fill="none" stroke="#FF5E2B" className="animate-pulse-ring" />
                        <circle cx="428" cy="214" r="3.5" fill="#FF5E2B" />
                      </>
                    )}
                  </g>
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#32322E] text-[12.5px]">
                <div>
                  <div className="text-[#A8A69E] mb-0.5">Fixture Status</div>
                  <div className="font-mono font-medium text-[#D99B26] truncate">
                    {active.decision}
                  </div>
                </div>
                <div>
                  <div className="text-[#A8A69E] mb-0.5">Target Latency</div>
                  <div className="font-mono font-medium text-[#FAF9F6] tabular-nums">
                    {active.latencyMs} ms
                  </div>
                </div>
                <div>
                  <div className="text-[#A8A69E] mb-0.5">Receipt Token</div>
                  <div className="font-mono font-medium text-[#D5D3CB] truncate">
                    {active.receipt}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#DEDCD3] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <div className="font-mono text-[24px] sm:text-[28px] font-semibold text-[#1A1A1A] tracking-[-0.02em]">
              Phase 1: GM
            </div>
            <div className="text-[13.5px] text-[#4B4B46] mt-1">
              Primary launch corridor with GAM ID, Registrar &amp; GRA TIN fixtures
            </div>
          </div>
          <div>
            <div className="font-mono text-[24px] sm:text-[28px] font-semibold text-[#1A1A1A] tracking-[-0.02em]">
              Phase 2: SN &amp; LR
            </div>
            <div className="text-[13.5px] text-[#4B4B46] mt-1">
              Planned neighboring expansion adapters for CNI &amp; NIR workflows
            </div>
          </div>
          <div>
            <div className="font-mono text-[24px] sm:text-[28px] font-semibold text-[#1A1A1A] tracking-[-0.02em]">
              1 Schema
            </div>
            <div className="text-[13.5px] text-[#4B4B46] mt-1">
              Plug in future West African corridors without changing API contracts
            </div>
          </div>
          <div>
            <div className="font-mono text-[24px] sm:text-[28px] font-semibold text-[#1A1A1A] tracking-[-0.02em]">
              ECDSA
            </div>
            <div className="text-[13.5px] text-[#4B4B46] mt-1">
              Signed SHA-256 provenance receipt per verification fixture
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
