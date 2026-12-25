import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe, User, ChevronRight, Search } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { slugPath } from '@/src/lib/format';
import type { Currency, Locale } from '@/src/types';

export function MainNavbar() {
  const { locale, theme, currency, user, setLocale, toggleTheme, setCurrency, setSearchOpen } = useTravelStore();
  const t = getMessages(locale);
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const primaryLinks = [
    { label: t.nav.home, to: slugPath(locale, '/'), exact: true },
    { label: t.nav.destinations, to: slugPath(locale, '/destinations'), exact: false },
    { label: t.nav.hotels, to: slugPath(locale, '/hotels'), exact: false },
    { label: t.nav.routes, to: slugPath(locale, '/routes'), exact: false },
    { label: t.nav.aiPlanner, to: slugPath(locale, '/ai-planner'), exact: false },
    { label: t.nav.community, to: slugPath(locale, '/community'), exact: false },
  ];

  const allSections = [
    { label: t.nav.home, to: slugPath(locale, '/') },
    { label: t.nav.destinations, to: slugPath(locale, '/destinations') },
    { label: t.nav.regions, to: slugPath(locale, '/regions') },
    { label: t.nav.hotels, to: slugPath(locale, '/hotels') },
    { label: t.nav.restaurants, to: slugPath(locale, '/restaurants') },
    { label: t.nav.guides, to: slugPath(locale, '/guides') },
    { label: t.nav.tours, to: slugPath(locale, '/tours') },
    { label: t.nav.routes, to: slugPath(locale, '/routes') },
    { label: t.nav.map, to: slugPath(locale, '/map') },
    { label: t.nav.aiPlanner, to: slugPath(locale, '/ai-planner') },
    { label: t.nav.community, to: slugPath(locale, '/community') },
    { label: t.nav.blog, to: slugPath(locale, '/blog') },
  ];

  const experienceSections = [
    { label: t.nav.events, to: slugPath(locale, '/events') },
    { label: t.nav.transport, to: slugPath(locale, '/transport') },
    { label: t.nav.culture, to: slugPath(locale, '/culture') },
    { label: t.nav.adventure, to: slugPath(locale, '/adventure') },
    { label: t.nav.family, to: slugPath(locale, '/family') },
    { label: t.nav.business, to: slugPath(locale, '/business') },
    { label: t.nav.rewards, to: slugPath(locale, '/rewards') },
    { label: t.nav.live, to: slugPath(locale, '/live') },
  ];

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    const segments = location.pathname.split('/').filter(Boolean);
    if (segments.length > 0 && ['uz', 'ru', 'en'].includes(segments[0])) {
      segments[0] = next;
      navigate(`/${segments.join('/')}${location.search}`);
    } else {
      navigate(`/${next}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#123B5D]/10 dark:border-white/10 bg-white/95 dark:bg-[#0B1420]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to={slugPath(locale, '/')}
            className="font-display text-xl font-extrabold tracking-tight text-[#123B5D] dark:text-[#F5F7FA] whitespace-nowrap shrink-0"
          >
            Travel<span className="text-[#C8A45D]">Uz</span>
          </Link>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
            {primaryLinks.map((item) => {
              const active = item.exact
                ? location.pathname === item.to || location.pathname === `${item.to}/`
                : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#123B5D] dark:text-[#DFC48B]'
                      : 'text-[#172B3A]/75 hover:text-[#123B5D] dark:text-[#F5F7FA]/75 dark:hover:text-[#F5F7FA]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#C8A45D]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + compact menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={slugPath(locale, '/ai-planner')}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#123B5D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420] dark:hover:bg-[#DFC48B] whitespace-nowrap shrink-0"
            >
              {t.nav.planTrip}
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.nav.menu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#123B5D]/15 dark:border-white/15 text-[#172B3A] dark:text-[#F5F7FA] transition-colors hover:bg-[#F3F5F7] dark:hover:bg-[#142235]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full Ecosystem Navigation & Preferences Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-[#0B1420]/50 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white dark:bg-[#0B1420] border-l border-[#123B5D]/10 dark:border-white/10 p-6">
            <div className="flex items-center justify-between pb-5 border-b border-[#123B5D]/10 dark:border-white/10">
              <span className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                Travel<span className="text-[#C8A45D]">Uz</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t.common.closeMenu}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#123B5D]/15 dark:border-white/15 text-[#172B3A] dark:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Language, Currency, Theme Controls */}
            <div className="py-5 space-y-4 border-b border-[#123B5D]/10 dark:border-white/10">
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{t.common.language}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F3F5F7] dark:bg-[#142235] p-1">
                  {(['uz', 'ru', 'en'] as Locale[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleLocaleChange(code)}
                      className={`rounded-md py-1.5 text-xs font-semibold uppercase transition-colors ${
                        locale === code
                          ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm'
                          : 'text-[#172B3A]/70 dark:text-[#F5F7FA]/70 hover:text-[#123B5D]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                    {t.common.currency}
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F3F5F7] dark:bg-[#142235] p-1">
                    {(['UZS', 'USD'] as Currency[]).map((cur) => (
                      <button
                        key={cur}
                        type="button"
                        onClick={() => setCurrency(cur)}
                        className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                          currency === cur
                            ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm'
                            : 'text-[#172B3A]/70 dark:text-[#F5F7FA]/70'
                        }`}
                      >
                        {cur}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                    {t.common.theme}
                  </span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F3F5F7] dark:bg-[#142235] py-2 text-xs font-semibold text-[#172B3A] dark:text-[#F5F7FA] hover:opacity-90"
                  >
                    {theme === 'dark' ? <Sun className="h-3.5 w-3.5 text-[#C8A45D]" /> : <Moon className="h-3.5 w-3.5 text-[#123B5D]" />}
                    <span>{theme === 'dark' ? t.common.light : t.common.dark}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Workspaces */}
            <div className="py-5 border-b border-[#123B5D]/10 dark:border-white/10 space-y-2">
              <div className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60 mb-2">
                {user ? `${user.name} · ${user.role.replace('_', ' ')}` : t.nav.signIn}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to={slugPath(locale, '/dashboard')}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-2 rounded-md border border-[#123B5D]/15 dark:border-white/15 px-3 py-2 text-sm font-medium text-[#123B5D] dark:text-[#F5F7FA] hover:bg-[#F3F5F7] dark:hover:bg-[#142235]"
                >
                  <User className="h-4 w-4 text-[#C8A45D]" />
                  <span>{t.nav.dashboard}</span>
                </Link>
                <Link
                  to={slugPath(locale, '/auth/login')}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center rounded-md border border-[#123B5D]/15 dark:border-white/15 px-3 py-2 text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] hover:bg-[#F3F5F7] dark:hover:bg-[#142235]"
                >
                  {t.nav.signIn}
                </Link>
                <Link
                  to={slugPath(locale, '/partner')}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center rounded-md bg-[#F3F5F7] dark:bg-[#142235] px-3 py-2 text-xs font-semibold text-[#172B3A] dark:text-[#F5F7FA]"
                >
                  {t.nav.partner}
                </Link>
                <Link
                  to={slugPath(locale, '/admin')}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center rounded-md bg-[#F3F5F7] dark:bg-[#142235] px-3 py-2 text-xs font-semibold text-[#172B3A] dark:text-[#F5F7FA]"
                >
                  {t.nav.admin}
                </Link>
              </div>
            </div>

            {/* Global Search Trigger */}
            <div className="pt-5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setSearchOpen(true);
                }}
                className="flex w-full items-center gap-2.5 rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-[#F3F5F7]/70 dark:bg-[#142235] px-3 py-2.5 text-sm font-medium text-[#172B3A]/75 dark:text-[#F5F7FA]/80 hover:border-[#C8A45D]"
              >
                <Search className="h-4 w-4 text-[#C8A45D]" />
                <span>{t.nav.searchAll}</span>
                <span className="ml-auto text-[11px] opacity-55">Ctrl+K</span>
              </button>
            </div>

            {/* Full Directory Links */}
            <nav className="py-5 space-y-1 border-b border-[#123B5D]/10 dark:border-white/10">
              {allSections.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] hover:bg-[#F3F5F7] dark:hover:bg-[#142235]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-40" />
                </Link>
              ))}
            </nav>

            {/* Ecosystem Experience Modules */}
            <nav className="py-5 space-y-1">
              <div className="px-3 pb-1 text-xs font-semibold text-[#C8A45D]">
                TravelUz Ecosystem
              </div>
              {experienceSections.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] hover:bg-[#F3F5F7] dark:hover:bg-[#142235]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-40" />
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
