import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Play,
  RefreshCw,
} from 'lucide-react';
import { SANDBOX_SCENARIOS } from '../../data/registries';
import type { CodeLanguage } from '../../types/kyc';
import { buildSandboxSnippet } from '../../utils/calculations';

interface ApiSandboxProps {
  initialCountryCode?: string | null;
  compactHeader?: boolean;
}

const LANGUAGES: { id: CodeLanguage; label: string }[] = [
  { id: 'curl', label: 'cURL' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'python', label: 'Python' },
  { id: 'node', label: 'Node' },
];

export function ApiSandbox({ initialCountryCode, compactHeader = false }: ApiSandboxProps) {
  const [scenarioId, setScenarioId] = useState<string>(SANDBOX_SCENARIOS[0].id);
  const [language, setLanguage] = useState<CodeLanguage>('typescript');
  const [responseTab, setResponseTab] = useState<'response' | 'webhook'>('response');
  const [isRunning, setIsRunning] = useState(false);
  const [runCount, setRunCount] = useState(1);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    if (!initialCountryCode) return;
    const matched = SANDBOX_SCENARIOS.find((s) => s.countryCode === initialCountryCode);
    if (matched) {
      setScenarioId(matched.id);
    }
  }, [initialCountryCode]);

  const scenario =
    SANDBOX_SCENARIOS.find((s) => s.id === scenarioId) ?? SANDBOX_SCENARIOS[0];

  const snippet = useMemo(
    () => buildSandboxSnippet(scenario, language),
    [scenario, language]
  );

  const formattedOutput = useMemo(() => {
    const payload =
      responseTab === 'response' ? scenario.responsePayload : scenario.webhookPayload;
    return JSON.stringify(payload, null, 2);
  }, [scenario, responseTab]);

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setRunCount((c) => c + 1);
    }, 220);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  const handleCopyOutput = async () => {
    try {
      await navigator.clipboard.writeText(formattedOutput);
      setCopiedOutput(true);
      setTimeout(() => setCopiedOutput(false), 1800);
    } catch {
      setCopiedOutput(false);
    }
  };

  const handleCopyReceipt = async () => {
    try {
      await navigator.clipboard.writeText(scenario.receiptHash);
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 1800);
    } catch {
      setCopiedReceipt(false);
    }
  };

  const decisionColorClass =
    scenario.decision === 'VERIFIED_FIXTURE'
      ? 'text-[#D99B26]'
      : scenario.decision === 'REVIEW_REQUIRED'
      ? 'text-[#FF8C52]'
      : 'text-[#FF5E2B]';

  return (
    <section
      id="sandbox"
      className="border-b border-[#DEDCD3] bg-[#F0EFEA]/55 scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="max-w-[68ch] mb-10">
          <p className="text-[13px] font-medium text-[#66665F] mb-2">
            {compactHeader ? 'Interactive Sandbox' : 'API Playground & Webhook Inspector'}
          </p>
          <h1 className="font-display font-bold text-[clamp(1.95rem,3.3vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-[#1A1A1A] mb-3">
            Test The Gambia &amp; West Africa sandbox fixtures.
          </h1>
          <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
            Run deterministic integration fixtures covering GAM ID / national ID checks, Registrar of Companies &amp; GRA TIN business filings, name mismatch review flows, and Senegal / Liberia adapter fallbacks.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F6] border border-[#DEDCD3] rounded-lg"
            role="tablist"
            aria-label="Sandbox test scenarios"
          >
            {SANDBOX_SCENARIOS.map((item) => {
              const active = item.id === scenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setScenarioId(item.id);
                    setCopiedCode(false);
                    setCopiedOutput(false);
                    setCopiedReceipt(false);
                  }}
                  className={`px-3 py-2 text-[13px] font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                      : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-2 bg-[#FF5E2B] hover:bg-[#E14B1C] disabled:opacity-70 text-white text-[13.5px] font-semibold px-4 py-2.5 rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {isRunning ? (
              <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isRunning ? 'Running Check…' : 'Run Check'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 min-w-0 bg-[#1A1A1A] border border-[#2F2F2B] rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#2F2F2B] min-h-[48px]">
              <div
                className="inline-flex items-center gap-1 overflow-x-auto console-scroll"
                role="tablist"
                aria-label="Request code language"
              >
                {LANGUAGES.map((lang) => {
                  const active = language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setLanguage(lang.id);
                        setCopiedCode(false);
                      }}
                      className={`px-2.5 py-1 text-[12px] font-mono rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#30302B] text-white'
                          : 'text-[#A8A69E] hover:text-[#FAF9F6]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D2D0C8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Copy request code snippet"
              >
                {copiedCode ? (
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

            <div className="px-4 py-2 bg-[#141412] border-b border-[#2A2A26] text-[12px] font-mono text-[#A8A69E] flex items-center justify-between gap-2">
              <span className="truncate">
                POST {scenario.endpoint} · {scenario.category} · {scenario.countryCode}
              </span>
              <span className="shrink-0 text-[#D99B26] whitespace-nowrap">
                {scenario.fixtureBadge}
              </span>
            </div>

            <pre className="p-4 sm:p-5 text-[12.5px] leading-[1.6] font-mono text-[#ECEAE3] overflow-auto h-[350px] console-scroll">
              <code>{snippet}</code>
            </pre>
          </div>

          <div className="lg:col-span-6 min-w-0 bg-[#1A1A1A] border border-[#2F2F2B] rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#2F2F2B] min-h-[48px]">
              <div
                className="inline-flex items-center gap-1 overflow-x-auto console-scroll"
                role="tablist"
                aria-label="Output payload view"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={responseTab === 'response'}
                  onClick={() => {
                    setResponseTab('response');
                    setCopiedOutput(false);
                  }}
                  className={`px-2.5 py-1 text-[12px] font-mono rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    responseTab === 'response'
                      ? 'bg-[#30302B] text-white'
                      : 'text-[#A8A69E] hover:text-[#FAF9F6]'
                  }`}
                >
                  JSON Response
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={responseTab === 'webhook'}
                  onClick={() => {
                    setResponseTab('webhook');
                    setCopiedOutput(false);
                  }}
                  className={`px-2.5 py-1 text-[12px] font-mono rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    responseTab === 'webhook'
                      ? 'bg-[#30302B] text-white'
                      : 'text-[#A8A69E] hover:text-[#FAF9F6]'
                  }`}
                >
                  Signed Webhook
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyOutput}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D2D0C8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Copy response payload"
              >
                {copiedOutput ? (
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

            <div className="px-4 py-2 bg-[#141412] border-b border-[#2A2A26] flex items-center justify-between gap-2 text-[12px] font-mono">
              <span className={`${decisionColorClass} truncate`}>{scenario.decision}</span>
              <span className="flex items-center gap-2.5 shrink-0 tabular-nums text-[#BDBBB2]">
                <span className="text-[#D99B26]">HTTP {scenario.httpStatus}</span>
                <span>{scenario.latencyMs} ms</span>
                <span className="text-[#8E8C84]">#{runCount}</span>
              </span>
            </div>

            <pre className="p-4 sm:p-5 text-[12.5px] leading-[1.6] font-mono text-[#ECEAE3] overflow-auto h-[350px] console-scroll">
              <code>{formattedOutput}</code>
            </pre>
          </div>
        </div>

        <div className="mt-6 bg-white border border-[#DEDCD3] rounded-xl p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#DEDCD3]">
            <div>
              <h3 className="font-display font-semibold text-[20px] text-[#1A1A1A]">
                Decision Breakdown — {scenario.title}
              </h3>
              <p className="text-[13.5px] text-[#4B4B46] mt-1">
                {scenario.failoverNote ??
                  'Deterministic policy evaluation using integration fixtures prior to bilateral MoU cutover.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <div>
                <div className="text-[12px] text-[#66665F]">Fixture Confidence</div>
                <div className="font-mono text-[22px] font-semibold text-[#1A1A1A] tabular-nums">
                  {scenario.confidenceScore.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-[12px] text-[#66665F]">Decision</div>
                <div className="font-mono text-[14px] font-semibold text-[#1A1A1A] inline-flex items-center gap-1.5">
                  {scenario.decision === 'VERIFIED_FIXTURE' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#1A1A1A] shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-[#D99B26] shrink-0" aria-hidden="true" />
                  )}
                  <span>{scenario.decision}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-5">
            <div className="lg:col-span-7">
              <h4 className="text-[13px] font-semibold text-[#1A1A1A] mb-3">
                Source Provenance Trace
              </h4>
              <ol className="divide-y divide-[#DEDCD3]">
                {scenario.provenanceSteps.map((step) => (
                  <li
                    key={step.step}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div>
                      <div className="text-[13.5px] font-medium text-[#1A1A1A]">
                        {step.step}
                        <span className="ml-2 text-[12.5px] font-normal text-[#66665F]">
                          · {step.rail}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#4B4B46] mt-0.5">{step.detail}</p>
                    </div>
                    <span
                      className={`font-mono text-[12px] tabular-nums shrink-0 ${
                        step.outcome === 'fallback'
                          ? 'text-[#B43B14] font-semibold'
                          : step.outcome === 'flagged'
                          ? 'text-[#8A5E08] font-semibold'
                          : 'text-[#4B4B46]'
                      }`}
                    >
                      {step.durationMs} ms
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div>
                <h4 className="text-[13px] font-semibold text-[#1A1A1A] mb-3">
                  Policy Signals
                </h4>
                <dl className="grid grid-cols-2 gap-3">
                  {scenario.signals.map((sig) => (
                    <div
                      key={sig.label}
                      className="bg-[#FAF9F6] border border-[#DEDCD3] rounded-lg p-3"
                    >
                      <dt className="text-[12px] text-[#66665F]">{sig.label}</dt>
                      <dd
                        className={`font-mono text-[13px] font-semibold mt-0.5 ${
                          sig.status === 'review' ? 'text-[#8A5E08]' : 'text-[#1A1A1A]'
                        }`}
                      >
                        {sig.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-[#F0EFEA] border border-[#DEDCD3] rounded-lg p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[12px] font-medium text-[#4B4B46]">
                    Cryptographic Receipt Hash
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1A1A1A] hover:text-[#FF5E2B] transition-colors cursor-pointer"
                    aria-label="Copy receipt hash"
                  >
                    {copiedReceipt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#8A5E08]" />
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
                <p className="font-mono text-[11.5px] text-[#1A1A1A] break-all">
                  {scenario.receiptHash}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
