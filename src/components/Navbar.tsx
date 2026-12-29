import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { AppRoute } from '../types/kyc';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenDrawer: (mode: 'api_key' | 'sign_in') => void;
}

interface NavSubItem {
  id: AppRoute;
  label: string;
  description: string;
}

interface NavGroup {
  key: 'platform' | 'developers' | 'company';
  label: string;
  items: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    key: 'platform',
    label: 'Platform',
    items: [
      {
        id: 'home',
        label: 'Overview',
        description: 'Architecture summary, corridor rollout, and modeled snapshot.',
      },
      {
        id: 'coverage',
        label: 'Coverage & Corridors',
        description: 'The Gambia, Senegal, Liberia, and modular West African adapters.',
      },
      {
        id: 'benchmarks',
        label: 'Benchmarks & Failover',
        description: 'Target latency comparisons and circuit-breaker drill waterfall.',
      },
    ],
  },
  {
    key: 'developers',
    label: 'Developers',
    items: [
      {
        id: 'sandbox',
        label: 'Interactive Sandbox',
        description: 'Run KYC & KYB fixtures and inspect signed webhook payloads.',
      },
      {
        id: 'docs',
        label: 'API Docs & Spec',
        description: 'Endpoints, idempotency keys, and HMAC verification rules.',
      },
      {
        id: 'guide',
        label: 'User Guide',
        description: 'Step-by-step walkthrough for compliance and engineering teams.',
      },
    ],
  },
  {
    key: 'company',
    label: 'Company',
    items: [
      {
        id: 'security',
        label: 'Security & Governance',
        description: 'Encryption custody, audit receipts, and target readiness controls.',
      },
      {
        id: 'about',
        label: 'About Us',
        description: 'What VeriGrid ID is, why it matters, and our phased roadmap.',
      },
      {
        id: 'qa',
        label: 'Q&A',
        description: 'Plain-language answers on readiness, corridors, and pricing.',
      },
    ],
  },
];

export function Navbar({ activeRoute, onNavigate, onOpenDrawer }: NavbarProps) {
  const [openDesktopGroup, setOpenDesktopGroup] = useState<NavGroup['key'] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<NavGroup['key'] | null>('platform');

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDesktopGroup(null);
    }, 130);
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDesktopGroup(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDesktopGroup(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavigate = (route: AppRoute) => {
    clearCloseTimer();
    setOpenDesktopGroup(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const toggleDesktopGroup = (key: NavGroup['key']) => {
    clearCloseTimer();
    setOpenDesktopGroup((prev) => (prev === key ? null : key));
  };

  const isGroupActive = (group: NavGroup) =>
    group.items.some((item) => item.id === activeRoute);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#DEDCD3]"
    >
      <div className="max-w-[1320px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E2B] rounded-sm cursor-pointer"
          aria-label="VeriGrid ID Home"
        >
          <BrandLogo surface="light" size="md" />
        </button>

        {/* Desktop condensed navigation with dropdown sub-menus */}
        <nav
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
          aria-label="Primary navigation"
        >
          {NAV_GROUPS.map((group) => {
            const isOpen = openDesktopGroup === group.key;
            const active = isGroupActive(group);
            return (
              <div
                key={group.key}
                className="relative"
                onMouseEnter={() => {
                  clearCloseTimer();
                  setOpenDesktopGroup(group.key);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => toggleDesktopGroup(group.key)}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`relative py-2 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E2B] rounded-sm ${
                    active || isOpen
                      ? 'text-[#1A1A1A]'
                      : 'text-[#4B4B46] hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#66665F] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1A1A1A]' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#1A1A1A] transition-opacity duration-150 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={`${group.label} menu`}
                    className="absolute left-0 top-full pt-2.5 w-[310px] z-50"
                  >
                    <div className="bg-white border border-[#DEDCD3] rounded-xl p-2 shadow-[0_14px_34px_rgba(26,26,26,0.09)]">
                      {group.items.map((item) => {
                        const itemActive = activeRoute === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleNavigate(item.id)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                              itemActive
                                ? 'bg-[#F0EFEA] text-[#1A1A1A]'
                                : 'hover:bg-[#FAF9F6] text-[#1A1A1A]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-[13.5px] font-semibold leading-snug text-[#1A1A1A]">
                                {item.label}
                              </div>
                              <div className="text-[12px] leading-[1.45] text-[#66665F] mt-0.5">
                                {item.description}
                              </div>
                            </div>
                            {itemActive && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B] mt-1.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => handleNavigate('pricing')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E2B] rounded-sm ${
              activeRoute === 'pricing'
                ? 'text-[#1A1A1A]'
                : 'text-[#4B4B46] hover:text-[#1A1A1A]'
            }`}
          >
            Pricing
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#1A1A1A] transition-opacity duration-150 ${
                activeRoute === 'pricing' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              setOpenDesktopGroup(null);
              onOpenDrawer('sign_in');
            }}
            className="text-[14px] font-medium text-[#4B4B46] hover:text-[#1A1A1A] px-2 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E2B] rounded-sm"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setOpenDesktopGroup(null);
              onOpenDrawer('api_key');
            }}
            className="bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[13.5px] font-semibold px-4 py-2 rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
          >
            Request API Key
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DEDCD3] text-[#1A1A1A] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile accordion drawer menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-[#DEDCD3] px-5 pt-2 pb-5 shadow-[0_14px_30px_rgba(26,26,26,0.08)] max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="divide-y divide-[#DEDCD3]" aria-label="Mobile navigation">
            {NAV_GROUPS.map((group) => {
              const expanded = openMobileGroup === group.key;
              return (
                <div key={group.key} className="py-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setOpenMobileGroup((prev) => (prev === group.key ? null : group.key))
                    }
                    className="w-full py-3 flex items-center justify-between text-left text-[15px] font-semibold text-[#1A1A1A] cursor-pointer"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#66665F] transition-transform duration-150 ${
                        expanded ? 'rotate-180 text-[#1A1A1A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {expanded && (
                    <div className="pb-2 pl-2 space-y-1">
                      {group.items.map((item) => {
                        const itemActive = activeRoute === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNavigate(item.id)}
                            className={`w-full text-left px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                              itemActive ? 'bg-[#F0EFEA]' : 'hover:bg-[#F0EFEA]/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[14px] font-medium text-[#1A1A1A]">
                                {item.label}
                              </span>
                              {itemActive && (
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <span className="block text-[12px] text-[#66665F] mt-0.5 leading-snug">
                              {item.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => handleNavigate('pricing')}
              className="w-full text-left py-3.5 text-[15px] font-semibold text-[#1A1A1A] flex items-center justify-between cursor-pointer"
            >
              <span>Pricing</span>
              {activeRoute === 'pricing' && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B] shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          </nav>

          <div className="mt-4 pt-4 border-t border-[#DEDCD3] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer('sign_in');
              }}
              className="w-full py-2.5 px-4 text-[14px] font-medium text-[#1A1A1A] border border-[#C9C6BA] rounded-md bg-white cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer('api_key');
              }}
              className="w-full py-2.5 px-4 text-[14px] font-semibold text-white bg-[#FF5E2B] hover:bg-[#E14B1C] rounded-md cursor-pointer"
            >
              Request API Key
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
