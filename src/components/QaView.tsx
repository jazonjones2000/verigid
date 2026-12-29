import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { QA_CATEGORIES, QA_ITEMS } from '../data/siteContent';
import type { AppRoute, QaCategory } from '../types/kyc';
import { filterQaItems } from '../utils/calculations';

interface QaViewProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDrawer: (mode: 'api_key' | 'sign_in', useCase?: string) => void;
}

export function QaView({ onNavigate, onOpenDrawer }: QaViewProps) {
  const [category, setCategory] = useState<QaCategory>('all');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>([QA_ITEMS[0].id]);

  const visibleItems = useMemo(
    () => filterQaItems(QA_ITEMS, category, query),
    [category, query]
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allVisibleExpanded =
    visibleItems.length > 0 && visibleItems.every((item) => openIds.includes(item.id));

  const handleExpandToggleAll = () => {
    if (allVisibleExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(visibleItems.map((item) => item.id));
    }
  };

  return (
    <section className="bg-[#FAF9F6] border-b border-[#DEDCD3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DEDCD3] mb-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#66665F] mb-2">
              Questions &amp; Answers
            </p>
            <h1 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-[#1A1A1A] mb-3">
              Clear answers about VeriGrid ID, readiness, and corridors.
            </h1>
            <p className="text-[15.5px] leading-[1.65] text-[#4B4B46]">
              Straightforward answers covering how the platform works, why we launch in The Gambia first, how fixtures differ from live MoUs, pricing structure, and security design.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1A] bg-white border border-[#C9C6BA] hover:bg-[#F0EFEA] rounded-md transition-colors cursor-pointer"
            >
              Read User Guide
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-4 py-2.5 text-[13.5px] font-medium text-[#1A1A1A] bg-white border border-[#C9C6BA] hover:bg-[#F0EFEA] rounded-md transition-colors cursor-pointer"
            >
              About Us
            </button>
          </div>
        </div>

        {/* Category Filter & Search */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F0EFEA] border border-[#DEDCD3] rounded-lg w-fit"
            role="tablist"
            aria-label="Filter questions by topic"
          >
            {QA_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1A1A1A] text-[#FAF9F6]'
                      : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center">
              <span className="sr-only">Search Q&amp;A</span>
              <Search
                className="w-4 h-4 text-[#66665F] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-72 max-w-full bg-white border border-[#DEDCD3] rounded-md pl-9 pr-3 py-2 text-[13.5px] text-[#1A1A1A] placeholder:text-[#787870] focus-visible:outline-2 focus-visible:outline-[#FF5E2B]"
              />
            </label>

            {visibleItems.length > 0 && (
              <button
                type="button"
                onClick={handleExpandToggleAll}
                className="text-[13px] font-semibold text-[#1A1A1A] hover:text-[#FF5E2B] whitespace-nowrap transition-colors cursor-pointer"
              >
                {allVisibleExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            )}
          </div>
        </div>

        {/* Accordion List */}
        {visibleItems.length === 0 ? (
          <div className="bg-white border border-[#DEDCD3] rounded-xl p-10 text-center mb-10">
            <p className="font-display font-semibold text-[18px] text-[#1A1A1A] mb-2">
              No questions match your search
            </p>
            <p className="text-[14px] text-[#4B4B46] mb-5">
              Try a broader keyword or switch back to All Questions.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="bg-[#1A1A1A] text-white text-[13.5px] font-medium px-4 py-2 rounded-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3 mb-12">
            {visibleItems.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-white border-[#1A1A1A]'
                      : 'bg-white border-[#DEDCD3] hover:border-[#B7B4A8]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-4.5 flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="font-mono text-[11.5px] font-medium text-[#8A5E08] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-display font-semibold text-[16.5px] leading-snug text-[#1A1A1A]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4B4B46] shrink-0 mt-1 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 border-t border-[#DEDCD3]/70">
                      <p className="text-[14.5px] leading-[1.68] text-[#4B4B46] max-w-[74ch] pt-3">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Contact Callout */}
        <div className="bg-[#F0EFEA] border border-[#DEDCD3] rounded-xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[58ch]">
            <h2 className="font-display font-bold text-[21px] text-[#1A1A1A] mb-2">
              Need an answer tailored to your compliance workflow?
            </h2>
            <p className="text-[14.5px] leading-[1.6] text-[#4B4B46]">
              Send us your expected monthly volume and corridor priorities, and we will follow up with relevant onboarding details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="px-4 py-2.5 bg-white hover:bg-[#FAF9F6] border border-[#C9C6BA] text-[#1A1A1A] text-[13.5px] font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer"
            >
              View API Spec
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('api_key', 'Q&A inquiry — custom compliance question')}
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
