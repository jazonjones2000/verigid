import { ArrowRight, ArrowUpRight, Shield } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LATENCY_SERIES, REGISTRIES } from '../data/registries';
import type { AppRoute } from '../types/kyc';

interface OverviewSectionsProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDrawer: (mode: 'api_key' | 'sign_in', useCase?: string) => void;
}

const ARCH_STEPS = [
  {
    index: '01',
    title: 'Tokenized Capture',
    summary:
      'Normalize GAM ID, national ID, or corporate fields over TLS 1.3 with idempotency keys and envelope encryption before any adapter call.',
    footer: 'Zero raw PII logged',
  },
  {
    index: '02',
    title: 'Modular Corridor Adapter',
    summary:
      'Route requests through The Gambia Phase 1 fixture adapters (GID, Registrar, GRA TIN) with drop-in slots ready for Senegal, Liberia, and future West African markets.',
    footer: 'Stable core schema',
  },
  {
    index: '03',
    title: 'Policy Engine & Audit Webhook',
    summary:
      'Return deterministic pass, review, or fallback verdicts with an ECDSA-signed receipt hash and HMAC-verified webhook payload.',
    footer: 'SHA-256 provenance',
  },
];

const CORRIDOR_PREVIEWS = [
  {
    id: 'gm',
    phase: 'Phase 1 · Launch Wedge',
    title: 'The Gambia (GM)',
    subtitle: 'Active Partnership Track',
    summary:
      'GAM ID & national ID workflows, Registrar of Companies standing checks, and GRA TIN verification. Exposed as Integration / Sandbox Fixtures pending formal MoUs.',
    meta: 'GID · Registrar · GRA',
    primary: true,
  },
  {
    id: 'sn',
    phase: 'Phase 2 · Planned Expansion',
    title: 'Senegal (SN)',
    subtitle: 'Planned Corridor Adapter',
    summary:
      'Pre-scoped CNI national ID adapter with biometric liveness hooks and regional AML/PEP screening sharing the identical VeriGrid request contract.',
    meta: 'CNI · Biometric · AML',
    primary: false,
  },
  {
    id: 'lr',
    phase: 'Phase 2 · Planned Expansion',
    title: 'Liberia (LR)',
    subtitle: 'Planned Corridor Adapter',
    summary:
      'Pre-scoped NIR identity verification, biometric matching readiness, and sanctions screening adapter without altering client integration code.',
    meta: 'NIR · Biometric · AML',
    primary: false,
  },
];

export function OverviewSections({ onNavigate, onOpenDrawer }: OverviewSectionsProps) {
  const phase1Count = REGISTRIES.filter((r) => r.corridor === 'phase_1_gm').length;
  const phase2Count = REGISTRIES.filter((r) => r.corridor === 'phase_2_expansion').length;

  return (
    <>
      <section className="border-b border-[#DEDCD3] bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-[60ch]">
              <p className="text-[13px] font-medium text-[#66665F] mb-2">
                Three-Step Architecture
              </p>
              <h2 className="font-display font-bold text-[clamp(1.75rem,2.8vw,2.35rem)] leading-[1.12] tracking-[-0.025em] text-[#1A1A1A]">
                One versioned contract across every West African adapter.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('security')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1A1A1A] hover:text-[#FF5E2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Security &amp; Controls</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#DEDCD3] border border-[#DEDCD3] rounded-xl overflow-hidden">
            {ARCH_STEPS.map((step) => (
              <div key={step.index} className="bg-white p-7 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[13px] font-semibold text-[#FF5E2B] tabular-nums mb-3">
                    {step.index}
                  </div>
                  <h3 className="font-display font-semibold text-[19px] text-[#1A1A1A] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#4B4B46] mb-5">
                    {step.summary}
                  </p>
                </div>
                <div className="pt-3.5 border-t border-[#DEDCD3] font-mono text-[12px] text-[#66665F]">
                  {step.footer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#DEDCD3] bg-[#F0EFEA]/55">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-[64ch]">
              <p className="text-[13px] font-medium text-[#66665F] mb-2">
                West Africa Corridor Rollout
              </p>
              <h2 className="font-display font-bold text-[clamp(1.75rem,2.8vw,2.35rem)] leading-[1.12] tracking-[-0.025em] text-[#1A1A1A]">
                {phase1Count} primary launch corridor · {phase2Count} planned expansion adapters.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('coverage')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1A1A1A] hover:text-[#FF5E2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Full Registry Mesh</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORRIDOR_PREVIEWS.map((corridor) => (
              <button
                key={corridor.id}
                type="button"
                onClick={() => onNavigate('coverage')}
                className={`text-left rounded-xl p-6 transition-colors flex flex-col justify-between cursor-pointer border ${
                  corridor.primary
                    ? 'bg-white border-[#1A1A1A] hover:border-[#FF5E2B]'
                    : 'bg-white border-[#DEDCD3] hover:border-[#1A1A1A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${
                        corridor.primary ? 'text-[#B43B14]' : 'text-[#8A5E08]'
                      }`}
                    >
                      <Shield
                        className={`w-3.5 h-3.5 ${
                          corridor.primary ? 'text-[#FF5E2B]' : 'text-[#D99B26]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{corridor.phase}</span>
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[19px] text-[#1A1A1A] mb-1">
                    {corridor.title}
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#66665F] mb-3">
                    {corridor.subtitle}
                  </p>
                  <p className="text-[14px] leading-[1.55] text-[#4B4B46]">
                    {corridor.summary}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-[#DEDCD3] flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] text-[#66665F]">
                    {corridor.meta}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1A1A1A]">
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-5 text-[13.5px] text-[#4B4B46]">
            Additional West African corridors can be plugged in via modular adapters without changing the core API schema, webhook signature format, or client SDK integration.
          </p>
        </div>
      </section>

      <section className="border-b border-[#DEDCD3] bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#66665F] mb-2">
                Target Benchmark Snapshot
              </p>
              <h2 className="font-display font-bold text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-[#1A1A1A] mb-4">
                Target sub-400 ms checks vs. slow document OCR.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#4B4B46] mb-6">
                Modeled sandbox benchmarks illustrate expected response profiles once direct bilateral registry MoUs move from fixture testing into live production traffic.
              </p>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#DEDCD3] mb-6">
                <div>
                  <div className="font-mono text-[22px] font-semibold text-[#1A1A1A] tabular-nums">
                    328 ms
                  </div>
                  <div className="text-[12.5px] text-[#66665F]">Target fixture median</div>
                </div>
                <div>
                  <div className="font-mono text-[22px] font-semibold text-[#1A1A1A] tabular-nums">
                    4.5 s
                  </div>
                  <div className="text-[12.5px] text-[#66665F]">Document OCR median</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('benchmarks')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1A1A1A] hover:text-[#FF5E2B] transition-colors cursor-pointer"
              >
                <span>View Full Benchmarks &amp; Failover Waterfall</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#DEDCD3] rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-display font-semibold text-[15.5px] text-[#1A1A1A]">
                  24-Hour Modeled Latency Comparison (ms)
                </span>
                <span className="font-mono text-[12px] text-[#66665F]">
                  Target Adapter vs. OCR
                </span>
              </div>
              <div className="h-[230px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={LATENCY_SERIES}
                    margin={{ top: 6, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E6DF" vertical={false} />
                    <XAxis
                      dataKey="window"
                      tick={{ fontSize: 11.5, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#DEDCD3' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11.5, fill: '#66665F', fontFamily: 'JetBrains Mono' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v >= 1000 ? `${(v / 1000).toFixed(1)}s` : `${v}ms`}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1A1A1A',
                        borderColor: '#353531',
                        borderRadius: '8px',
                        color: '#FAF9F6',
                        fontSize: '12px',
                        fontFamily: 'JetBrains Mono',
                      }}
                      formatter={(value: unknown, name: unknown) => [
                        `${Number(value).toLocaleString()} ms`,
                        String(name),
                      ]}
                    />
                    <Line
                      type="monotone"
                      dataKey="registryP50"
                      name="Target Adapter p50"
                      stroke="#FF5E2B"
                      strokeWidth={2.4}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="ocrP50"
                      name="Document OCR p50"
                      stroke="#66665F"
                      strokeWidth={1.8}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="bg-[#1A1A1A] border border-[#2F2F2B] rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-[58ch]">
              <h2 className="font-display font-bold text-[clamp(1.65rem,2.6vw,2.2rem)] leading-[1.15] tracking-[-0.02em] text-white mb-2.5">
                Start testing The Gambia sandbox fixtures today.
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#BDBBB2]">
                Explore deterministic GAM ID, Registrar of Companies, and GRA TIN payloads in the sandbox, or request early partnership access from our compliance engineering team.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('sandbox')}
                className="bg-[#2C2C28] hover:bg-[#3A3A35] border border-[#454540] text-white text-[14px] font-semibold px-5 py-3 rounded-md whitespace-nowrap transition-colors cursor-pointer"
              >
                Open API Sandbox
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer('api_key')}
                className="inline-flex items-center gap-2 bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[14px] font-semibold px-5 py-3 rounded-md whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Request API Key</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
