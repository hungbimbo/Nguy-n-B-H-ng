import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { IndustryDetailPage } from './components/IndustryDetailPage';
import { LandingHome } from './components/LandingHome';
import { Navbar } from './components/Navbar';
import { DEFAULT_INDUSTRIES, DEFAULT_SITE_SETTINGS } from './data/defaultContent';
import { fetchPublicIndustries, fetchPublicSiteSettings } from './lib/cmsService';
import { auth } from './lib/firebase';
import { initGoogleAnalytics, syncSeoMetadata, trackAnalyticsEvent, trackPageView } from './lib/seoAndAnalytics';
import type { AppRoute, IndustryItem, SiteSettings } from './types';

function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/quan-tri' || clean === '/admin') {
    return { type: 'admin' };
  }
  if (clean.startsWith('/linh-vuc/')) {
    const slug = clean.slice('/linh-vuc/'.length).trim();
    if (slug) return { type: 'industry', slug };
  }
  return { type: 'home' };
}

function routeToPath(route: AppRoute): string {
  if (route.type === 'admin') return '/quan-tri';
  if (route.type === 'industry') return `/linh-vuc/${route.slug}`;
  return '/';
}

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [industries, setIndustries] = useState<IndustryItem[]>(DEFAULT_INDUSTRIES);
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromPath(window.location.pathname));
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const loadPublicData = useCallback(async () => {
    try {
      const [settingsRes, industriesRes] = await Promise.all([
        fetchPublicSiteSettings(),
        fetchPublicIndustries(),
      ]);
      setSettings(settingsRes.settings);
      setIndustries(industriesRes.industries);
    } catch {
      // Keep default content resiliently if offline
    }
  }, []);

  useEffect(() => {
    void loadPublicData();
  }, [loadPublicData]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeIndustry = useMemo(() => {
    if (route.type !== 'industry') return null;
    return industries.find((item) => item.slug === route.slug) || industries[0] || null;
  }, [route, industries]);

  useEffect(() => {
    initGoogleAnalytics(settings.gaMeasurementId);
  }, [settings.gaMeasurementId]);

  useEffect(() => {
    syncSeoMetadata(settings, industries, activeIndustry);
    const title = activeIndustry ? activeIndustry.seoTitle : settings.seoTitle;
    trackPageView(settings.gaMeasurementId, window.location.pathname, title);
  }, [settings, industries, activeIndustry, route]);

  const navigate = useCallback((nextRoute: AppRoute, sectionId?: string) => {
    const nextPath = routeToPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setRoute(nextRoute);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectIndustry = useCallback(
    (industry: IndustryItem) => {
      trackAnalyticsEvent(settings.gaMeasurementId, 'select_content', {
        content_type: 'industry',
        item_id: industry.slug,
      });

      if (industry.externalUrl && industry.openExternalDirectly) {
        const anchor = document.createElement('a');
        anchor.href = industry.externalUrl;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.click();
        return;
      }

      navigate({ type: 'industry', slug: industry.slug });
    },
    [navigate, settings.gaMeasurementId],
  );

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-950">
          <Navbar
            brandName={settings.brandName}
            industries={industries}
            currentRoute={route}
            onNavigate={navigate}
            onSelectIndustry={handleSelectIndustry}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              {route.type === 'home' && (
                <LandingHome
                  key="home"
                  settings={settings}
                  industries={industries}
                  onSelectIndustry={handleSelectIndustry}
                  onScrollToLead={() => navigate({ type: 'home' }, 'lead-capture')}
                />
              )}

              {route.type === 'industry' && activeIndustry && (
                <IndustryDetailPage
                  key={`industry-${activeIndustry.slug}`}
                  settings={settings}
                  industries={industries}
                  industry={activeIndustry}
                  onBackHome={() => navigate({ type: 'home' })}
                  onSelectIndustry={handleSelectIndustry}
                />
              )}

              {route.type === 'admin' && (
                <AdminDashboard
                  key="admin"
                  user={user}
                  authReady={authReady}
                  settings={settings}
                  industries={industries}
                  onRefreshPublicData={loadPublicData}
                  onBackHome={() => navigate({ type: 'home' })}
                />
              )}
            </AnimatePresence>
          </main>

          <Footer
            settings={settings}
            industries={industries}
            onNavigate={navigate}
            onSelectIndustry={handleSelectIndustry}
          />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
