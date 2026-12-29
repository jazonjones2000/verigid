import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { CoverageMap } from './components/CoverageMap';
import { DocsView } from './components/DocsView';
import { Footer } from './components/Footer';
import { AnalyticsSuite } from './components/graphs/AnalyticsSuite';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OverviewSections } from './components/OverviewSections';
import { PricingSection } from './components/PricingSection';
import { QaView } from './components/QaView';
import { RequestDrawer } from './components/RequestDrawer';
import { ApiSandbox } from './components/sandbox/ApiSandbox';
import { SecurityView } from './components/SecurityView';
import { UserGuideView } from './components/UserGuideView';
import { WelcomeMotionBanner } from './components/WelcomeMotionBanner';
import type { AppRoute } from './types/kyc';

const VALID_ROUTES: AppRoute[] = [
  'home',
  'coverage',
  'sandbox',
  'benchmarks',
  'pricing',
  'security',
  'docs',
  'guide',
  'qa',
  'about',
];

function readInitialRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (VALID_ROUTES.includes(hash as AppRoute)) {
    return hash as AppRoute;
  }
  const path = window.location.pathname.replace(/^\//, '').split('/')[0];
  if (VALID_ROUTES.includes(path as AppRoute)) {
    return path as AppRoute;
  }
  return 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(readInitialRoute);
  const [sandboxCountry, setSandboxCountry] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'api_key' | 'sign_in'>('api_key');
  const [drawerUseCase, setDrawerUseCase] = useState('');

  useEffect(() => {
    const syncRoute = () => {
      setActiveRoute(readInitialRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleNavigate = (route: AppRoute) => {
    setActiveRoute(route);
    const nextHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenDrawer = (mode: 'api_key' | 'sign_in', useCase = '') => {
    setDrawerMode(mode);
    setDrawerUseCase(useCase);
    setDrawerOpen(true);
  };

  const handleTestInSandbox = (countryCode: string) => {
    setSandboxCountry(countryCode);
    handleNavigate('sandbox');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1A1A]">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenDrawer={(mode) => handleOpenDrawer(mode)}
      />

      <main className="flex-1">
        {activeRoute === 'coverage' ? (
          <CoverageMap mode="full" onTestInSandbox={handleTestInSandbox} />
        ) : activeRoute === 'sandbox' ? (
          <ApiSandbox initialCountryCode={sandboxCountry} />
        ) : activeRoute === 'benchmarks' ? (
          <AnalyticsSuite />
        ) : activeRoute === 'pricing' ? (
          <PricingSection
            onRequestQuote={(summary) => handleOpenDrawer('api_key', summary)}
            onOpenSandbox={() => handleNavigate('sandbox')}
          />
        ) : activeRoute === 'security' ? (
          <SecurityView
            onRequestKey={(summary) => handleOpenDrawer('api_key', summary)}
            onOpenDocs={() => handleNavigate('docs')}
          />
        ) : activeRoute === 'docs' ? (
          <DocsView
            onOpenSandbox={() => handleNavigate('sandbox')}
            onRequestKey={() => handleOpenDrawer('api_key')}
          />
        ) : activeRoute === 'guide' ? (
          <UserGuideView
            onNavigate={handleNavigate}
            onOpenDrawer={handleOpenDrawer}
          />
        ) : activeRoute === 'qa' ? (
          <QaView
            onNavigate={handleNavigate}
            onOpenDrawer={handleOpenDrawer}
          />
        ) : activeRoute === 'about' ? (
          <AboutView
            onNavigate={handleNavigate}
            onOpenDrawer={handleOpenDrawer}
          />
        ) : (
          <>
            <HeroSection
              onLaunchSandbox={() => handleNavigate('sandbox')}
              onReadDocs={() => handleNavigate('docs')}
            />
            <WelcomeMotionBanner onNavigate={handleNavigate} />
            <OverviewSections
              onNavigate={handleNavigate}
              onOpenDrawer={handleOpenDrawer}
            />
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenDrawer={(mode) => handleOpenDrawer(mode)}
      />

      <RequestDrawer
        open={drawerOpen}
        mode={drawerMode}
        initialUseCase={drawerUseCase}
        onClose={() => setDrawerOpen(false)}
        onSwitchMode={(nextMode) => setDrawerMode(nextMode)}
      />
    </div>
  );
}
