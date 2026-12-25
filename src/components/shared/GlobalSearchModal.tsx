import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, Clock } from 'lucide-react';
import {
  BLOG_ARTICLES,
  DESTINATIONS,
  GUIDES,
  HOTELS,
  REGIONS,
  RESTAURANTS,
  TOURS,
  TRAVEL_ROUTES,
} from '@/src/data/mockData';
import { EVENTS } from '@/src/data/ecosystemData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getText, slugPath } from '@/src/lib/format';
import { LUXURY_EASE } from '@/src/components/motion/MotionPrimitives';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  to: string;
}

const POPULAR_QUERIES = ['Registan', 'Bukhara', 'Khiva', 'Plov', 'Afrosiyob', 'Charvak', 'Sharq Taronalari'];

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale, pushToast } = useTravelStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('traveluz-recent-searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    return [
      ...DESTINATIONS.map((d) => ({
        id: d.id,
        title: getText(d.name, locale),
        subtitle: getText(d.city, locale),
        kind: locale === 'uz' ? 'Manzil' : locale === 'ru' ? 'Направление' : 'Destination',
        to: slugPath(locale, `/destinations/${d.slug}`),
      })),
      ...REGIONS.map((r) => ({
        id: r.id,
        title: getText(r.name, locale),
        subtitle: getText(r.tagline, locale),
        kind: locale === 'uz' ? 'Hudud' : locale === 'ru' ? 'Регион' : 'Region',
        to: slugPath(locale, `/regions/${r.slug}`),
      })),
      ...HOTELS.map((h) => ({
        id: h.id,
        title: h.name,
        subtitle: `${getText(h.city, locale)} · ${h.stars}★`,
        kind: locale === 'uz' ? 'Mehmonxona' : locale === 'ru' ? 'Отель' : 'Hotel',
        to: slugPath(locale, `/hotels/${h.slug}`),
      })),
      ...RESTAURANTS.map((r) => ({
        id: r.id,
        title: r.name,
        subtitle: getText(r.cuisine, locale),
        kind: locale === 'uz' ? 'Restoran' : locale === 'ru' ? 'Ресторан' : 'Restaurant',
        to: slugPath(locale, `/restaurants/${r.slug}`),
      })),
      ...TOURS.map((tr) => ({
        id: tr.id,
        title: getText(tr.title, locale),
        subtitle: `${tr.durationDays}d`,
        kind: locale === 'uz' ? 'Tur' : locale === 'ru' ? 'Тур' : 'Tour',
        to: slugPath(locale, `/tours/${tr.slug}`),
      })),
      ...GUIDES.map((g) => ({
        id: g.id,
        title: g.name,
        subtitle: `${getText(g.city, locale)} · ${g.languages.join('/')}`,
        kind: locale === 'uz' ? 'Gid' : locale === 'ru' ? 'Гид' : 'Guide',
        to: slugPath(locale, `/guides/${g.slug}`),
      })),
      ...EVENTS.map((ev) => ({
        id: ev.id,
        title: getText(ev.title, locale),
        subtitle: `${getText(ev.city, locale)} · ${getText(ev.dateLabel, locale)}`,
        kind: locale === 'uz' ? 'Tadbir' : locale === 'ru' ? 'Событие' : 'Event',
        to: slugPath(locale, `/events/${ev.slug}`),
      })),
      ...TRAVEL_ROUTES.map((rt) => ({
        id: rt.id,
        title: getText(rt.title, locale),
        subtitle: `${rt.durationDays}d`,
        kind: locale === 'uz' ? 'Marshrut' : locale === 'ru' ? 'Маршрут' : 'Route',
        to: slugPath(locale, `/routes/${rt.slug}`),
      })),
      ...BLOG_ARTICLES.map((b) => ({
        id: b.id,
        title: getText(b.title, locale),
        subtitle: b.author,
        kind: locale === 'uz' ? 'Maqola' : locale === 'ru' ? 'Статья' : 'Article',
        to: slugPath(locale, `/blog/${b.slug}`),
      })),
    ];
  }, [locale]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 8);
    return allEntries.filter((e) =>
      `${e.title} ${e.subtitle} ${e.kind}`.toLowerCase().includes(q),
    );
  }, [query, allEntries]);

  const saveRecent = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    const next = [clean, ...recent.filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
    setRecent(next);
    try {
      localStorage.setItem('traveluz-recent-searches', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const submitFullSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      pushToast(
        locale === 'uz' ? 'Qidiruv so‘zini kiriting' : locale === 'ru' ? 'Введите поисковый запрос' : 'Enter a search term',
        'info',
      );
      return;
    }
    saveRecent(query);
    onClose();
    navigate(`${slugPath(locale, '/search')}?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#0B1420]/60 backdrop-blur-[3px] pt-[10vh] px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] shadow-2xl"
          >
            <form onSubmit={submitFullSearch} className="flex items-center gap-3 border-b border-[#123B5D]/10 dark:border-white/10 px-4 py-3.5">
              <Search className="h-5 w-5 text-[#C8A45D] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === 'uz'
                    ? 'Manzillar, mehmonxonalar, tadbirlar, gidlar...'
                    : locale === 'ru'
                    ? 'Направления, отели, события, гиды...'
                    : 'Search destinations, hotels, events, guides, articles...'
                }
                className="flex-1 bg-transparent text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] placeholder:text-[#172B3A]/45 dark:placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-md p-1.5 text-[#172B3A]/60 hover:text-[#172B3A] dark:text-white/60 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
              {!query.trim() && recent.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#172B3A]/55 dark:text-[#F5F7FA]/55">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{locale === 'uz' ? 'So‘nggi qidiruvlar' : locale === 'ru' ? 'Недавние запросы' : 'Recent searches'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setQuery(r)}
                        className="rounded-md bg-[#F3F5F7] dark:bg-[#0B1420] px-2.5 py-1 text-xs font-medium hover:text-[#C8A45D]"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!query.trim() && (
                <div>
                  <div className="mb-2 text-xs font-medium text-[#172B3A]/55 dark:text-[#F5F7FA]/55">
                    {locale === 'uz' ? 'Mashhur qidiruvlar' : locale === 'ru' ? 'Популярные запросы' : 'Popular searches'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_QUERIES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setQuery(p)}
                        className="rounded-md border border-[#123B5D]/15 dark:border-white/15 px-2.5 py-1 text-xs font-medium hover:border-[#C8A45D]"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
                {matches.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                    {locale === 'uz' ? 'Natija topilmadi.' : locale === 'ru' ? 'Ничего не найдено.' : 'No matching results found.'}
                  </p>
                ) : (
                  matches.slice(0, 12).map((entry) => (
                    <button
                      key={`${entry.kind}-${entry.id}`}
                      type="button"
                      onClick={() => {
                        saveRecent(entry.title);
                        onClose();
                        navigate(entry.to);
                      }}
                      className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-[#F3F5F7]/70 dark:hover:bg-[#0B1420]/60 px-2 rounded-md"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#172B3A] dark:text-[#F5F7FA]">
                          {entry.title}
                        </div>
                        <div className="truncate text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                          {entry.kind} · {entry.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#C8A45D] shrink-0" />
                    </button>
                  ))
                )}
              </div>
            </div>

            {query.trim() && (
              <div className="border-t border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/60 dark:bg-[#0B1420]/60 px-4 py-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={submitFullSearch}
                  className="text-xs font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline"
                >
                  {locale === 'uz' ? 'Barcha natijalarni ko‘rish' : locale === 'ru' ? 'Смотреть все результаты' : 'View all search results'} →
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
