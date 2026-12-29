import { useEffect, useState, type PointerEvent } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import type { AppRoute } from '../types/kyc';

interface WelcomeMotionBannerProps {
  onNavigate: (route: AppRoute) => void;
}

interface WelcomeSlide {
  id: string;
  eyebrow: string;
  headline: string;
  detail: string;
  corridorTag: string;
  ctaLabel: string;
  route: AppRoute;
}

const WELCOME_SLIDES: WelcomeSlide[] = [
  {
    id: 'welcome',
    eyebrow: 'Interactive Welcome',
    headline: 'Welcome to VeriGrid ID.',
    detail:
      'One independent verification layer built to connect regulated teams across West Africa with clean, auditable identity and business checks.',
    corridorTag: 'GM · SN · LR · Modular Adapters',
    ctaLabel: 'Explore Overview',
    route: 'about',
  },
  {
    id: 'identity',
    eyebrow: 'Individual KYC',
    headline: 'Verify identity without the paperwork drag.',
    detail:
      'Inspect normalized national ID, GAM ID, CNI, and NIR workflow fixtures designed to turn days of manual review into structured decisions.',
    corridorTag: 'KYC · Biometric Readiness',
    ctaLabel: 'Inspect Coverage',
    route: 'coverage',
  },
  {
    id: 'business',
    eyebrow: 'Corporate KYB & Tax',
    headline: 'Clear entity standing & tax checks.',
    detail:
      'Test Registrar of Companies and GRA TIN verification fixtures in one predictable JSON schema with instant webhook previews.',
    corridorTag: 'KYB · Registrar · Tax TIN',
    ctaLabel: 'Open API Sandbox',
    route: 'sandbox',
  },
  {
    id: 'receipts',
    eyebrow: 'Audit Provenance',
    headline: 'Signed receipts on every verification.',
    detail:
      'Prove when and how every applicant was screened with ECDSA-signed SHA-256 receipt hashes — without storing raw identity document photos.',
    corridorTag: 'TLS 1.3 · SHA-256 Receipts',
    ctaLabel: 'View Security Controls',
    route: 'security',
  },
];

export function WelcomeMotionBanner({ onNavigate }: WelcomeMotionBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WELCOME_SLIDES.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((relX * 14).toFixed(1)),
      y: Number((relY * 14).toFixed(1)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const active = WELCOME_SLIDES[activeIndex];

  return (
    <section
      aria-label="Welcome to VeriGrid ID interactive animation"
      className={`border-b border-[#DEDCD3] bg-[#FAF9F6] ${isPaused ? 'motion-paused' : ''}`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 lg:py-12">
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative overflow-hidden rounded-2xl bg-[#1A1A1A] border border-[#2F2F2B] text-[#FAF9F6]"
        >
          {/* Traveling hairline signal beam along the top edge */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-[#2D2D29] overflow-hidden" aria-hidden="true">
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF5E2B] to-[#D99B26] animate-scan-beam" />
          </div>

          {/* Subtle ambient radial corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(255,94,43,0.45) 0%, rgba(217,155,38,0.12) 45%, rgba(26,26,26,0) 72%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center p-7 sm:p-10 lg:px-12 lg:py-10">
            {/* Animated Welcome Copy Sequencer */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5 text-[12.5px] font-mono text-[#D99B26]">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#FF5E2B]" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF5E2B]" />
                  </span>
                  <span>{active.eyebrow}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  aria-label={isPaused ? 'Resume welcome animation' : 'Pause welcome animation'}
                  className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#BDBBB2] hover:text-white border border-[#383833] bg-[#232321] hover:bg-[#2C2C28] px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>

              <div key={active.id} className="animate-welcome-in min-h-[158px] sm:min-h-[144px] flex flex-col justify-center">
                <h2 className="font-display font-bold text-[clamp(1.85rem,3.3vw,2.75rem)] leading-[1.08] tracking-[-0.028em] text-white mb-3.5">
                  {active.headline}
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-[#C9C7BE] max-w-[54ch] mb-6">
                  {active.detail}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 pt-5 border-t border-[#2E2E2A]">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(active.route)}
                    className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white bg-[#FF5E2B] hover:bg-[#E14B1C] px-4 py-2 rounded-md whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="hidden sm:inline font-mono text-[12px] text-[#9E9C94]">
                    {active.corridorTag}
                  </span>
                </div>

                {/* Slide selector bars */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Welcome highlights">
                  {WELCOME_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show message: ${slide.headline}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'w-8 bg-[#FF5E2B]'
                            : 'w-2.5 bg-[#464640] hover:bg-[#7A786F]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Orbital Verification Motion Graphic */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div
                className="relative w-full max-w-[330px] aspect-square transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                }}
              >
                <svg
                  viewBox="0 0 420 420"
                  className="w-full h-full block"
                  role="img"
                  aria-label="Animated orbital mesh showing West African verification signals rotating smoothly around the central VeriGrid ID hub"
                >
                  <defs>
                    <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FF5E2B" stopOpacity="0.28" />
                      <stop offset="55%" stopColor="#D99B26" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#1A1A1A" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="cometOrange" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF5E2B" stopOpacity="0" />
                      <stop offset="100%" stopColor="#FF5E2B" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="cometGold" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#D99B26" stopOpacity="0" />
                      <stop offset="100%" stopColor="#D99B26" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  {/* Soft pulsing halo */}
                  <circle cx="210" cy="210" r="145" fill="url(#coreHalo)" className="animate-core-breathe" />

                  {/* Static hairline compass cross */}
                  <line x1="210" y1="22" x2="210" y2="398" stroke="#2B2B27" strokeWidth="1" strokeDasharray="3 5" />
                  <line x1="22" y1="210" x2="398" y2="210" stroke="#2B2B27" strokeWidth="1" strokeDasharray="3 5" />

                  {/* Outer slow orbital ring */}
                  <g className="animate-orbit-slow">
                    <circle
                      cx="210"
                      cy="210"
                      r="172"
                      fill="none"
                      stroke="#353530"
                      strokeWidth="1.2"
                      strokeDasharray="6 8"
                    />
                    <path
                      d="M 210 38 A 172 172 0 0 1 360 124"
                      fill="none"
                      stroke="url(#cometOrange)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    {/* Orbiting node: GM */}
                    <g transform="translate(360, 124)">
                      <circle r="16" fill="#232321" stroke="#FF5E2B" strokeWidth="1.5" />
                      <circle r="21" fill="none" stroke="#FF5E2B" strokeOpacity="0.45" className="animate-pulse-ring" />
                      <g className="animate-upright-slow">
                        <text
                          y="4"
                          textAnchor="middle"
                          fill="#FAF9F6"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          GM
                        </text>
                      </g>
                    </g>
                    {/* Orbiting node: LR */}
                    <g transform="translate(60, 296)">
                      <circle r="14" fill="#232321" stroke="#D99B26" strokeWidth="1.4" />
                      <g className="animate-upright-slow">
                        <text
                          y="4"
                          textAnchor="middle"
                          fill="#E5E3DC"
                          fontSize="9.5"
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          LR
                        </text>
                      </g>
                    </g>
                  </g>

                  {/* Middle counter-rotating ring */}
                  <g className="animate-orbit-mid">
                    <circle
                      cx="210"
                      cy="210"
                      r="122"
                      fill="none"
                      stroke="#3B3A33"
                      strokeWidth="1.1"
                      strokeDasharray="3 6"
                    />
                    <path
                      d="M 210 332 A 122 122 0 0 1 95 251"
                      fill="none"
                      stroke="url(#cometGold)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    {/* Orbiting node: SN */}
                    <g transform="translate(95, 251)">
                      <circle r="14" fill="#232321" stroke="#D99B26" strokeWidth="1.5" />
                      <g className="animate-upright-mid">
                        <text
                          y="4"
                          textAnchor="middle"
                          fill="#FAF9F6"
                          fontSize="9.5"
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          SN
                        </text>
                      </g>
                    </g>
                    {/* Orbiting beacon dot */}
                    <circle cx="332" cy="210" r="4.5" fill="#FF5E2B" />
                    <circle cx="210" cy="88" r="3.5" fill="#D99B26" />
                  </g>

                  {/* Inner brisk ring */}
                  <g className="animate-orbit-fast">
                    <circle
                      cx="210"
                      cy="210"
                      r="78"
                      fill="none"
                      stroke="#47463F"
                      strokeWidth="1"
                    />
                    <circle cx="288" cy="210" r="4" fill="#FAF9F6" />
                    <circle cx="132" cy="210" r="3" fill="#FF5E2B" />
                  </g>

                  {/* Central VeriGrid Core Hub (stationary for instant legibility) */}
                  <g>
                    <circle cx="210" cy="210" r="50" fill="#171715" stroke="#FF5E2B" strokeWidth="1.6" />
                    <circle cx="210" cy="210" r="42" fill="#22221F" stroke="#363631" strokeWidth="1" />
                    {/* Minimal geometric grid emblem */}
                    <rect x="197" y="191" width="26" height="26" rx="5" fill="none" stroke="#FAF9F6" strokeWidth="1.75" />
                    <circle cx="204" cy="204" r="2.2" fill="#FAF9F6" />
                    <circle cx="216" cy="204" r="2.2" fill="#D99B26" />
                    <circle cx="210" cy="197" r="2.2" fill="#FF5E2B" />
                    <text
                      x="210"
                      y="234"
                      textAnchor="middle"
                      fill="#C9C7BE"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                      letterSpacing="0.08em"
                    >
                      VERIGRID
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
