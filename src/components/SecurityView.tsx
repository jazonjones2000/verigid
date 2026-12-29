import { useState } from 'react';
import { ArrowRight, Check, Copy, Lock, ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_TABS, SECURITY_CONTROLS } from '../data/registries';

interface SecurityViewProps {
  onRequestKey: (useCase?: string) => void;
  onOpenDocs: () => void;
}

export function SecurityView({ onRequestKey, onOpenDocs }: SecurityViewProps) {
  const [activeTabId, setActiveTabId] = useState<string>(ARCHITECTURE_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeTab =
    ARCHITECTURE_TABS.find((tab) => tab.id === activeTabId) ?? ARCHITECTURE_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="bg-[#FAF9F6] border-b border-[#DEDCD3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DEDCD3] mb-12">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#8A5E08] mb-2 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
              <span>Security &amp; Governance</span>
            </p>
            <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
              Engineered for regulated bank and fintech security reviews.
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
              Inspect our encryption custody, regional residency pinning, immutable audit receipt format, and configurable compliance controls. Frameworks labeled <strong className="text-[#1A1A1A] font-semibold">Target Readiness</strong> represent design alignment prior to independent third-party attestation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDocs}
              className="px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1A] bg-white border border-[#C9C6BA] hover:bg-[#F0EFEA] rounded-md transition-colors cursor-pointer"
            >
              Read API Spec
            </button>
            <button
              type="button"
              onClick={() => onRequestKey('Security review & compliance documentation packet')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold text-white bg-[#FF5E2B] hover:bg-[#E14B1C] rounded-md transition-colors cursor-pointer"
            >
              <span>Request Security Packet</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#DEDCD3] bg-[#F0EFEA] min-h-[280px]">
            <img
              src="/src/assets/images/sovereign_enclave_architecture_1798550315941.jpg"
              alt="Minimalist limestone and anodized charcoal sovereign server enclave corridor with brass trims"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SECURITY_CONTROLS.map((control) => (
              <div
                key={control.title}
                className="bg-white border border-[#DEDCD3] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h2 className="font-display font-semibold text-[16.5px] leading-snug text-[#1A1A1A]">
                      {control.title}
                    </h2>
                    <span
                      className={`font-mono text-[11.5px] font-medium whitespace-nowrap shrink-0 ${
                        control.status === 'Target Readiness'
                          ? 'text-[#B43B14]'
                          : 'text-[#8A5E08]'
                      }`}
                    >
                      {control.status}
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-[1.6] text-[#4B4B46]">
                    {control.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 min-w-0 flex flex-col">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F0EFEA] border border-[#DEDCD3] rounded-lg mb-5 w-fit"
              role="tablist"
              aria-label="Compliance workflow specifications"
            >
              {ARCHITECTURE_TABS.map((tab) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setCopied(false);
                    }}
                    className={`px-3 py-2 text-[13px] font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                        : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-[#DEDCD3] rounded-xl p-6 sm:p-7 flex-1 flex flex-col justify-between min-w-0">
              <div>
                <h2 className="font-display font-semibold text-[21px] tracking-[-0.015em] text-[#1A1A1A] mb-2">
                  {activeTab.title}
                </h2>
                <p className="text-[14.5px] leading-[1.6] text-[#4B4B46] mb-5 max-w-[60ch]">
                  {activeTab.description}
                </p>

                <dl className="divide-y divide-[#DEDCD3] mb-6">
                  {activeTab.items.map((item) => (
                    <div
                      key={item.code}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-5 font-mono text-[12.5px] font-medium text-[#1A1A1A]">
                        {item.code}
                      </dt>
                      <dd className="sm:col-span-7 text-[13.5px] leading-[1.55] text-[#4B4B46]">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-lg bg-[#1A1A1A] border border-[#2E2E2A] overflow-hidden min-w-0">
                <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[#2F2F2B]">
                  <span className="font-mono text-[12px] text-[#BDBBB2] truncate">
                    {activeTab.snippetTitle}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D5D3CB] hover:text-white transition-colors shrink-0 cursor-pointer"
                    aria-label={`Copy ${activeTab.snippetTitle} snippet`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D99B26]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-[12.5px] leading-[1.6] font-mono text-[#ECEAE3] overflow-auto max-h-[260px] console-scroll">
                  <code>{activeTab.snippet}</code>
                </pre>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-xl overflow-hidden border border-[#DEDCD3] bg-[#F0EFEA] flex-1 flex flex-col">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 bg-[#E5E3DC] overflow-hidden">
                <img
                  src="/src/assets/images/cryptographic_hardware_module_1798550316137.jpg"
                  alt="Anodized charcoal hardware security module with brass verification dial on pale stone"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 border-t border-[#DEDCD3] bg-[#F0EFEA]">
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#8A5E08] mb-2">
                  <Lock className="w-3.5 h-3.5 text-[#D99B26]" aria-hidden="true" />
                  <span>Hardware-Backed Signing Layer</span>
                </div>
                <h3 className="font-display font-semibold text-[18px] text-[#1A1A1A] mb-2">
                  Verifiable receipts without storing raw identity documents.
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#4B4B46]">
                  Every completed registry check is hashed with ECDSA P-256 so compliance teams can prove when and how an applicant was screened long after transient PII expires.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
