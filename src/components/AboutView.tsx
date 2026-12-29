import { ArrowRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  ABOUT_AUDIENCES,
  ABOUT_IMPORTANCE,
  ABOUT_PRINCIPLES,
} from '../data/siteContent';
import type { AppRoute } from '../types/kyc';

interface AboutViewProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDrawer: (mode: 'api_key' | 'sign_in', useCase?: string) => void;
}

const ROADMAP_PHASES = [
  {
    phase: 'Phase 1 · Active Partnership Track',
    title: 'The Gambia (GM)',
    summary:
      'Focused wedge launch covering GAM ID & national ID workflows (Gambia Immigration Department), Registrar of Companies standing checks, and GRA TIN verification. Currently exposed as deterministic sandbox fixtures pending formal bilateral MoUs.',
    primary: true,
  },
  {
    phase: 'Phase 2 · Planned Expansion',
    title: 'Senegal (SN) & Liberia (LR)',
    summary:
      'Replicating the identical API contract for Senegal CNI and Liberia NIR identification, biometric matching readiness, and regional AML/PEP watchlist screening.',
    primary: false,
  },
  {
    phase: 'Horizon · Modular Adapters',
    title: 'Wider West Africa',
    summary:
      'Additional West African corridors attach as modular adapters behind the same endpoint, decision schema, and ECDSA-signed receipt format — without forcing clients to re-integrate.',
    primary: false,
  },
];

export function AboutView({ onNavigate, onOpenDrawer }: AboutViewProps) {
  return (
    <section className="bg-[#FAF9F6] border-b border-[#DEDCD3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        {/* Hero Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DEDCD3] mb-14 items-end">
          <div className="lg:col-span-8">
            <div className="mb-5">
              <BrandLogo surface="light" size="lg" />
            </div>
            <p className="text-[13px] font-medium text-[#8A5E08] mb-3 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
              <span>About VeriGrid ID</span>
            </p>
            <h1 className="font-display font-bold text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.03em] text-[#1A1A1A] mb-5">
              Building trusted identity infrastructure for West Africa, starting in The Gambia.
            </h1>
            <p className="text-[16.5px] leading-[1.68] text-[#4B4B46] max-w-[64ch]">
              VeriGrid ID exists to replace slow, fragmented identity checks with one clear, auditable verification layer. We connect the compliance workflows of banks, fintechs, and payment providers to official government registry processes — beginning with The Gambia as our primary launch corridor and expanding across West Africa through modular adapters.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1A] bg-white border border-[#C9C6BA] hover:bg-[#F0EFEA] rounded-md transition-colors cursor-pointer"
            >
              Read User Guide
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('api_key', 'About Us — partnership & pilot inquiry')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-white bg-[#FF5E2B] hover:bg-[#E14B1C] rounded-md transition-colors cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* What This Is & What It Is For */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#DEDCD3] rounded-xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[12px] font-semibold text-[#FF5E2B] uppercase tracking-[0.06em] mb-2">
                What This Is For
              </p>
              <h2 className="font-display font-bold text-[24px] tracking-[-0.02em] text-[#1A1A1A] mb-4">
                One reliable layer between regulated institutions and official records.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#4B4B46] mb-4 max-w-[64ch]">
                Every time a bank opens an account, a fintech onboards a merchant, or a payment provider processes higher-value transfers, regulations require proving who the person or company really is (KYC and KYB). Today, teams often fall back on slow PDF uploads, manual phone calls, blurry ID photos, and one-off spreadsheets.
              </p>
              <p className="text-[15px] leading-[1.7] text-[#4B4B46] max-w-[64ch]">
                VeriGrid ID gives those teams a single API and decision workflow to verify national IDs, business registrations, tax numbers, and watchlist screening — returning structured results alongside a tamper-evident SHA-256 receipt hash so compliance teams can always prove what was checked and when.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#DEDCD3] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
              <div>
                <div className="font-mono font-semibold text-[#1A1A1A]">KYC</div>
                <div className="text-[#66665F] mt-0.5">Individual identity &amp; GAM ID workflows</div>
              </div>
              <div>
                <div className="font-mono font-semibold text-[#1A1A1A]">KYB + Tax</div>
                <div className="text-[#66665F] mt-0.5">Registrar of Companies &amp; GRA TIN checks</div>
              </div>
              <div>
                <div className="font-mono font-semibold text-[#1A1A1A]">Audit Proof</div>
                <div className="text-[#66665F] mt-0.5">Signed receipts without raw PII hoarding</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#DEDCD3] bg-[#F0EFEA] min-h-[280px] flex flex-col">
            <img
              src="/src/assets/images/sovereign_enclave_architecture_1798550315941.jpg"
              alt="Minimalist sovereign data enclave architecture representing high-trust identity infrastructure"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[260px]"
            />
          </div>
        </div>

        {/* Why It Matters */}
        <div className="mb-14">
          <div className="max-w-[64ch] mb-8">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              Why This Matters
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-[#1A1A1A]">
              Trustworthy verification unlocks safer, faster digital economies.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#DEDCD3] border border-[#DEDCD3] rounded-xl overflow-hidden">
            {ABOUT_IMPORTANCE.map((item) => (
              <div key={item.index} className="bg-white p-7">
                <div className="font-mono text-[13px] font-semibold text-[#FF5E2B] tabular-nums mb-2.5">
                  {item.index}
                </div>
                <h3 className="font-display font-semibold text-[18.5px] text-[#1A1A1A] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#4B4B46]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Phased Expansion Approach */}
        <div className="mb-14">
          <div className="max-w-[64ch] mb-8">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              Our Phased Approach
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-[#1A1A1A]">
              Win one corridor well before scaling across the region.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ROADMAP_PHASES.map((step) => (
              <div
                key={step.title}
                className={`rounded-xl p-6 border ${
                  step.primary
                    ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#FAF9F6]'
                    : 'bg-white border-[#DEDCD3] text-[#1A1A1A]'
                }`}
              >
                <div
                  className={`font-mono text-[12px] font-medium mb-2 ${
                    step.primary ? 'text-[#D99B26]' : 'text-[#8A5E08]'
                  }`}
                >
                  {step.phase}
                </div>
                <h3 className="font-display font-bold text-[20px] mb-2.5">
                  {step.title}
                </h3>
                <p
                  className={`text-[14px] leading-[1.62] ${
                    step.primary ? 'text-[#D2D0C8]' : 'text-[#4B4B46]'
                  }`}
                >
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Principles & Who We Serve */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          <div className="lg:col-span-6 bg-white border border-[#DEDCD3] rounded-xl p-7">
            <h2 className="font-display font-bold text-[21px] text-[#1A1A1A] mb-5">
              Operating Principles
            </h2>
            <dl className="divide-y divide-[#DEDCD3]">
              {ABOUT_PRINCIPLES.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <dt className="font-display font-semibold text-[15.5px] text-[#1A1A1A] mb-1">
                    {item.title}
                  </dt>
                  <dd className="text-[14px] leading-[1.6] text-[#4B4B46]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 bg-[#F0EFEA]/70 border border-[#DEDCD3] rounded-xl p-7">
            <h2 className="font-display font-bold text-[21px] text-[#1A1A1A] mb-5">
              Who VeriGrid ID Serves
            </h2>
            <dl className="divide-y divide-[#DEDCD3]">
              {ABOUT_AUDIENCES.map((item) => (
                <div key={item.group} className="py-4 first:pt-0 last:pb-0">
                  <dt className="font-display font-semibold text-[15.5px] text-[#1A1A1A] mb-1">
                    {item.group}
                  </dt>
                  <dd className="text-[14px] leading-[1.6] text-[#4B4B46]">
                    {item.useCase}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#1A1A1A] border border-[#2F2F2B] rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[58ch]">
            <h2 className="font-display font-bold text-[clamp(1.55rem,2.4vw,2rem)] text-white mb-2">
              See the infrastructure in action.
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#BDBBB2]">
              Explore The Gambia sandbox fixtures, read the step-by-step User Guide, or browse answers to common questions in our Q&amp;A.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('sandbox')}
              className="px-5 py-3 bg-[#2C2C28] hover:bg-[#3A3A35] border border-[#454540] text-white text-[14px] font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer"
            >
              Open Sandbox
            </button>
            <button
              type="button"
              onClick={() => onNavigate('qa')}
              className="px-5 py-3 bg-[#2C2C28] hover:bg-[#3A3A35] border border-[#454540] text-white text-[14px] font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer"
            >
              Read Q&amp;A
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('api_key', 'About Us — partnership follow-up')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[14px] font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>Request API Key</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
