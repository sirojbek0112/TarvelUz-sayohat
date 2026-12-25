import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useParams, useLocation } from 'react-router-dom';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { MainNavbar } from '@/src/components/layout/MainNavbar';
import { MainFooter } from '@/src/components/layout/MainFooter';
import { ToastHost } from '@/src/components/shared/ToastHost';
import { GlobalSearchModal } from '@/src/components/shared/GlobalSearchModal';
import { BrandSplash, PageTransition, ScrollProgressBar } from '@/src/components/motion/MotionPrimitives';
import { HomePage } from '@/src/pages/HomePage';
import { DestinationsPage } from '@/src/pages/DestinationsPage';
import { DestinationDetailPage } from '@/src/pages/DestinationDetailPage';
import { RegionsPage, RegionDetailPage } from '@/src/pages/RegionsPage';
import {
  HotelsPage,
  HotelDetailPage,
  RestaurantsPage,
  RestaurantDetailPage,
  GuidesPage,
  GuideDetailPage,
  ToursPage,
  TourDetailPage,
} from '@/src/pages/CatalogPages';
import { RoutesPage, RouteDetailPage, InteractiveMapPage } from '@/src/pages/RoutesAndMapPages';
import { BlogPage, BlogDetailPage, InfoPage } from '@/src/pages/EditorialPages';
import { BookingPage } from '@/src/pages/BookingPage';
import { AIPlannerPage } from '@/src/pages/AIPlannerPage';
import { CommunityPage } from '@/src/pages/CommunityPage';
import { AuthPage } from '@/src/pages/AuthPage';
import { UserDashboardPage } from '@/src/pages/UserDashboardPage';
import { PartnerDashboardPage } from '@/src/pages/PartnerDashboardPage';
import { AdminPanelPage } from '@/src/pages/AdminPanelPage';
import { EventsPage, EventDetailPage, TransportPage, CulturePage, AdventurePage } from '@/src/pages/EcosystemPagesA';
import { FamilyPage, BusinessPage, RewardsPage, LiveInfoPage, SearchPage } from '@/src/pages/EcosystemPagesB';
import type { Locale } from '@/src/types';

function LocaleShell() {
  const { locale: paramLocale } = useParams();
  const { locale, theme, setLocale, searchOpen, setSearchOpen } = useTravelStore();
  const location = useLocation();

  useEffect(() => {
    if (paramLocale && ['uz', 'ru', 'en'].includes(paramLocale) && paramLocale !== locale) {
      setLocale(paramLocale as Locale);
    }
  }, [paramLocale, locale, setLocale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(!useTravelStore.getState().searchOpen);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  if (paramLocale && !['uz', 'ru', 'en'].includes(paramLocale)) {
    return <Navigate to="/en" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#0B1420] text-[#172B3A] dark:text-[#F5F7FA]">
      <BrandSplash />
      <ScrollProgressBar />
      <MainNavbar />
      <main className="flex-1">
        <PageTransition routeKey={location.pathname}>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="destinations" element={<DestinationsPage />} />
            <Route path="destinations/:slug" element={<DestinationDetailPage />} />
            <Route path="regions" element={<RegionsPage />} />
            <Route path="regions/:slug" element={<RegionDetailPage />} />
            <Route path="hotels" element={<HotelsPage />} />
            <Route path="hotels/:slug" element={<HotelDetailPage />} />
            <Route path="restaurants" element={<RestaurantsPage />} />
            <Route path="restaurants/:slug" element={<RestaurantDetailPage />} />
            <Route path="guides" element={<GuidesPage />} />
            <Route path="guides/:slug" element={<GuideDetailPage />} />
            <Route path="tours" element={<ToursPage />} />
            <Route path="tours/:slug" element={<TourDetailPage />} />
            <Route path="routes" element={<RoutesPage />} />
            <Route path="routes/:slug" element={<RouteDetailPage />} />
            <Route path="map" element={<InteractiveMapPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="events/:slug" element={<EventDetailPage />} />
            <Route path="transport" element={<TransportPage />} />
            <Route path="culture" element={<CulturePage />} />
            <Route path="adventure" element={<AdventurePage />} />
            <Route path="family" element={<FamilyPage />} />
            <Route path="business" element={<BusinessPage />} />
            <Route path="rewards" element={<RewardsPage />} />
            <Route path="live" element={<LiveInfoPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="ai-planner" element={<AIPlannerPage />} />
            <Route path="ai-planner/*" element={<AIPlannerPage />} />
            <Route path="community" element={<CommunityPage />} />
            <Route path="community/*" element={<CommunityPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogDetailPage />} />
            <Route path="booking/*" element={<BookingPage />} />
            <Route path="auth/login" element={<AuthPage mode="login" />} />
            <Route path="auth/register" element={<AuthPage mode="register" />} />
            <Route path="auth/forgot-password" element={<AuthPage mode="forgot" />} />
            <Route path="dashboard/*" element={<UserDashboardPage />} />
            <Route path="partner/*" element={<PartnerDashboardPage />} />
            <Route path="admin/*" element={<AdminPanelPage />} />
            <Route path="about" element={<InfoPage kind="about" />} />
            <Route path="contact" element={<InfoPage kind="contact" />} />
            <Route path="faq" element={<InfoPage kind="faq" />} />
            <Route path="help" element={<InfoPage kind="faq" />} />
            <Route path="support" element={<InfoPage kind="contact" />} />
            <Route path="privacy" element={<InfoPage kind="privacy" />} />
            <Route path="terms" element={<InfoPage kind="terms" />} />
            <Route path="cookies" element={<InfoPage kind="privacy" />} />
            <Route path="refund-policy" element={<InfoPage kind="terms" />} />
            <Route path="accessibility" element={<InfoPage kind="about" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </PageTransition>
      </main>
      <MainFooter />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ToastHost />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path="/:locale/*" element={<LocaleShell />} />
        <Route path="*" element={<Navigate to="/en" replace />} />
      </Routes>
    </HashRouter>
  );
}
