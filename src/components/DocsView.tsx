import { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { DOC_SECTIONS } from '../data/registries';
import { filterDocSections } from '../utils/calculations';

interface DocsViewProps {
  onOpenSandbox: () => void;
  onRequestKey: () => void;
}

export function DocsView({ onOpenSandbox, onRequestKey }: DocsViewProps) {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(DOC_SECTIONS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleSections = useMemo(() => filterDocSections(DOC_SECTIONS, query), [query]);

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const scrollToDoc = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(`doc-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-[#FAF9F6] min-h-[75vh] border-b border-[#DEDCD3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DEDCD3] mb-10">
          <div className="max-w-[62ch]">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              Developer Specification
            </p>
            <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
              VeriGrid ID API Documentation
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
              Base URL <span className="font-mono text-[14px] text-[#1A1A1A]">https://api.verigrid.id/v1</span> · Versioned JSON over TLS 1.3 with HMAC-SHA256 webhooks and idempotent retry semantics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSandbox}
              className="px-4 py-2 text-[13.5px] font-medium text-[#1A1A1A] bg-white border border-[#C9C6BA] hover:bg-[#F0EFEA] rounded-md transition-colors cursor-pointer"
            >
              Open Sandbox
            </button>
            <button
              type="button"
              onClick={onRequestKey}
              className="px-4 py-2 text-[13.5px] font-semibold text-white bg-[#FF5E2B] hover:bg-[#E14B1C] rounded-md transition-colors cursor-pointer"
            >
              Request API Key
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 space-y-5">
              <label className="relative flex items-center">
                <span className="sr-only">Search documentation</span>
                <Search
                  className="w-4 h-4 text-[#66665F] absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter endpoints & guides"
                  className="w-full bg-white border border-[#DEDCD3] rounded-md pl-9 pr-3 py-2 text-[13.5px] text-[#1A1A1A] placeholder:text-[#787870] focus-visible:outline-2 focus-visible:outline-[#FF5E2B]"
                />
              </label>

              <nav aria-label="Documentation sections" className="space-y-1">
                {visibleSections.map((doc) => {
                  const active = activeId === doc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => scrollToDoc(doc.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-[13.5px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F0EFEA] text-[#1A1A1A] font-semibold'
                          : 'text-[#4B4B46] hover:bg-[#F0EFEA]/60 hover:text-[#1A1A1A]'
                      }`}
                    >
                      <span className="block text-[11px] font-mono text-[#66665F] mb-0.5">
                        {doc.category}
                      </span>
                      {doc.title}
                    </button>
                  );
                })}
                {visibleSections.length === 0 && (
                  <p className="px-3 py-2 text-[13px] text-[#66665F]">
                    No sections matched &ldquo;{query}&rdquo;.
                  </p>
                )}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-10">
            {visibleSections.length === 0 ? (
              <div className="bg-white border border-[#DEDCD3] rounded-xl p-10 text-center">
                <p className="font-display font-semibold text-[18px] text-[#1A1A1A] mb-2">
                  No documentation matches your search
                </p>
                <p className="text-[14px] text-[#4B4B46] mb-5">
                  Try keywords such as HMAC, UBO, idempotency, residency, or National ID.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="bg-[#1A1A1A] text-white text-[13.5px] font-medium px-4 py-2 rounded-md cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              visibleSections.map((doc) => (
                <article
                  key={doc.id}
                  id={`doc-${doc.id}`}
                  className="bg-white border border-[#DEDCD3] rounded-xl p-6 sm:p-8 scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[12.5px] font-medium text-[#8A5E08]">
                      {doc.category}
                    </span>
                    {doc.endpoint && (
                      <span className="font-mono text-[12.5px] text-[#1A1A1A] bg-[#F0EFEA] border border-[#DEDCD3] px-2.5 py-1 rounded-sm">
                        <strong className="text-[#B43B14] mr-1.5">
                          {doc.endpoint.method}
                        </strong>
                        {doc.endpoint.path}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display font-bold text-[22px] tracking-[-0.015em] text-[#1A1A1A] mb-3">
                    {doc.title}
                  </h2>

                  <p className="text-[15px] leading-[1.65] text-[#4B4B46] max-w-[68ch] mb-5">
                    {doc.summary}
                  </p>

                  <ul className="space-y-2 mb-6 text-[14px] text-[#4B4B46]">
                    {doc.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-lg bg-[#1A1A1A] border border-[#2F2F2B] overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#2F2F2B]">
                      <span className="font-mono text-[12px] text-[#BDBBB2]">
                        {doc.codeTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(doc.id, doc.code)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D5D3CB] hover:text-white transition-colors cursor-pointer"
                        aria-label={`Copy ${doc.codeTitle}`}
                      >
                        {copiedId === doc.id ? (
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
                    <pre className="p-4 text-[12.5px] leading-[1.6] font-mono text-[#ECEAE3] overflow-x-auto">
                      <code>{doc.code}</code>
                    </pre>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
