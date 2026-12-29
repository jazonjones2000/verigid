import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import {
  STATUS_GLOSSARY,
  USER_GUIDE_STEPS,
  USER_GUIDE_TRACKS,
} from '../data/siteContent';
import type { AppRoute } from '../types/kyc';

interface UserGuideViewProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDrawer: (mode: 'api_key' | 'sign_in', useCase?: string) => void;
}

export function UserGuideView({ onNavigate, onOpenDrawer }: UserGuideViewProps) {
  const [selectedTrack, setSelectedTrack] = useState<'compliance' | 'engineering'>('compliance');
  const [activeStepId, setActiveStepId] = useState<string>(USER_GUIDE_STEPS[0].id);

  const activeTrack =
    USER_GUIDE_TRACKS.find((t) => t.id === selectedTrack) ?? USER_GUIDE_TRACKS[0];

  const scrollToStep = (id: string) => {
    setActiveStepId(id);
    const el = document.getElementById(`guide-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-[#FAF9F6] border-b border-[#DEDCD3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DEDCD3] mb-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              Platform User Guide
            </p>
            <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
              How to navigate, test, and evaluate VeriGrid ID.
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
              A practical walkthrough for compliance officers, product leads, and developers exploring The Gambia Phase 1 launch corridor, sandbox fixtures, modeled benchmarks, and pricing tiers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('qa')}
              className="px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1A] bg-white border border-[#C9C6BA] hover:bg-[#F0EFEA] rounded-md transition-colors cursor-pointer"
            >
              Read Q&amp;A
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sandbox')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-white bg-[#FF5E2B] hover:bg-[#E14B1C] rounded-md transition-colors cursor-pointer"
            >
              <span>Open Sandbox</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Role-based Quick Start Paths */}
        <div className="bg-white border border-[#DEDCD3] rounded-xl p-6 sm:p-7 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#DEDCD3] mb-5">
            <div>
              <h2 className="font-display font-semibold text-[19px] text-[#1A1A1A]">
                Pick a starting path
              </h2>
              <p className="text-[13.5px] text-[#66665F] mt-0.5">
                Jump straight to the three screens most relevant to your role.
              </p>
            </div>
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F0EFEA] border border-[#DEDCD3] rounded-lg w-fit shrink-0"
              role="tablist"
              aria-label="Choose user guide role track"
            >
              {USER_GUIDE_TRACKS.map((track) => {
                const active = track.id === selectedTrack;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTrack(track.id)}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                        : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[14.5px] text-[#4B4B46] mb-5 max-w-[68ch]">
            {activeTrack.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeTrack.links.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="text-left bg-[#FAF9F6] hover:bg-[#F0EFEA] border border-[#DEDCD3] hover:border-[#1A1A1A] rounded-lg p-5 transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <h3 className="font-display font-semibold text-[15.5px] text-[#1A1A1A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-[#4B4B46]">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#1A1A1A]">
                  <span>Go there</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Step-by-Step Walkthrough */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <aside className="lg:col-span-3">
            <nav
              aria-label="User guide steps"
              className="lg:sticky lg:top-24 space-y-1"
            >
              <div className="text-[12px] font-semibold text-[#66665F] uppercase tracking-[0.06em] px-3 pb-2">
                Walkthrough
              </div>
              {USER_GUIDE_STEPS.map((step) => {
                const active = step.id === activeStepId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => scrollToStep(step.id)}
                    className={`w-full text-left px-3 py-2 rounded-md text-[13.5px] transition-colors cursor-pointer flex items-baseline gap-2.5 ${
                      active
                        ? 'bg-[#F0EFEA] text-[#1A1A1A] font-semibold'
                        : 'text-[#4B4B46] hover:bg-[#F0EFEA]/60 hover:text-[#1A1A1A]'
                    }`}
                  >
                    <span className="font-mono text-[11.5px] text-[#FF5E2B] shrink-0 tabular-nums">
                      {step.number}
                    </span>
                    <span>{step.title}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            {USER_GUIDE_STEPS.map((step) => (
              <article
                key={step.id}
                id={`guide-${step.id}`}
                className="bg-white border border-[#DEDCD3] rounded-xl p-6 sm:p-8 scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[12.5px] font-semibold text-[#FF5E2B] tabular-nums">
                    Step {step.number}
                  </span>
                  <span className="text-[12.5px] text-[#66665F]">
                    {step.audience}
                  </span>
                </div>

                <h2 className="font-display font-bold text-[21px] tracking-[-0.015em] text-[#1A1A1A] mb-2.5">
                  {step.title}
                </h2>

                <p className="text-[15px] leading-[1.65] text-[#4B4B46] max-w-[68ch] mb-5">
                  {step.summary}
                </p>

                <ul className="space-y-2.5 mb-5">
                  {step.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#1A1A1A]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#D99B26] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#DEDCD3]">
                  <p className="text-[13px] leading-[1.55] text-[#4B4B46] flex items-start gap-2 max-w-[56ch]">
                    <Info
                      className="w-4 h-4 text-[#66665F] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{step.tip}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(step.route)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1A1A1A] hover:text-[#FF5E2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{step.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Plain-Language Status Glossary */}
        <div className="bg-[#F0EFEA]/70 border border-[#DEDCD3] rounded-xl p-6 sm:p-8 mb-10">
          <h2 className="font-display font-bold text-[20px] text-[#1A1A1A] mb-1">
            Understanding Status Labels
          </h2>
          <p className="text-[14px] text-[#4B4B46] mb-6">
            Key terms used across the site to keep readiness and verification status transparent.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STATUS_GLOSSARY.map((item) => (
              <div
                key={item.term}
                className="bg-white border border-[#DEDCD3] rounded-lg p-5"
              >
                <div className="font-mono text-[12.5px] font-semibold text-[#8A5E08] mb-2">
                  {item.term}
                </div>
                <p className="text-[13.5px] leading-[1.6] text-[#4B4B46]">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Help Callout */}
        <div className="bg-[#1A1A1A] border border-[#2F2F2B] rounded-xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[58ch]">
            <h2 className="font-display font-bold text-[22px] text-white mb-2">
              Still have a question or ready to discuss a pilot?
            </h2>
            <p className="text-[14.5px] leading-[1.6] text-[#BDBBB2]">
              Browse plain-language answers in our Q&amp;A section or reach out through the API key drawer to share your Phase 1 Gambia workflow.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('qa')}
              className="px-4 py-2.5 bg-[#2C2C28] hover:bg-[#3A3A35] border border-[#454540] text-white text-[13.5px] font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer"
            >
              Browse Q&amp;A
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('api_key', 'User Guide follow-up — Phase 1 The Gambia')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[13.5px] font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer"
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
