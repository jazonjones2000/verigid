import { BrandLogo } from './BrandLogo';
import type { AppRoute } from '../types/kyc';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenDrawer: (mode: 'api_key' | 'sign_in') => void;
}

export function Footer({ onNavigate, onOpenDrawer }: FooterProps) {
  return (
    <footer className="bg-[#1A1A1A] text-[#FAF9F6] border-t border-[#2E2E2A]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2E2E2A]">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center mb-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E2B] rounded-lg"
              aria-label="VeriGrid ID Home"
            >
              <BrandLogo surface="dark" size="md" />
            </button>
            <p className="text-[14px] leading-[1.65] text-[#BDBBB2] max-w-[44ch]">
              Unified digital identity and compliance infrastructure connecting regulated financial institutions directly to official government registries with verifiable provenance.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#BDBBB2]">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
                  Overview
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('coverage')} className="hover:text-white transition-colors cursor-pointer">
                  Registry Coverage
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('sandbox')} className="hover:text-white transition-colors cursor-pointer">
                  API Sandbox
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('benchmarks')} className="hover:text-white transition-colors cursor-pointer">
                  Benchmarks
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors cursor-pointer">
                  Pricing &amp; SLAs
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#BDBBB2]">
              <li>
                <button type="button" onClick={() => onNavigate('guide')} className="hover:text-white transition-colors cursor-pointer">
                  User Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('qa')} className="hover:text-white transition-colors cursor-pointer">
                  Q&amp;A
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('security')} className="hover:text-white transition-colors cursor-pointer">
                  Security &amp; Controls
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('docs')} className="hover:text-white transition-colors cursor-pointer">
                  API Specification
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold text-white mb-4">Access</h3>
            <p className="text-[13.5px] leading-[1.6] text-[#BDBBB2] mb-4">
              Request sandbox credentials or schedule a registry corridor briefing with compliance engineering.
            </p>
            <button
              type="button"
              onClick={() => onOpenDrawer('api_key')}
              className="bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[13.5px] font-semibold px-4 py-2 rounded-md transition-colors cursor-pointer"
            >
              Request API Key
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#9E9C94]">
          <p>© {new Date().getFullYear()} VeriGrid ID Ltd. Infrastructure preview using deterministic sandbox fixtures.</p>
          <p>TLS 1.3 · ECDSA P-256 Receipts · Configurable Data Residency</p>
        </div>
      </div>
    </footer>
  );
}
