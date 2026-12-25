import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search } from 'lucide-react';
import { DESTINATIONS, REGIONS } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { getText } from '@/src/lib/format';
import { DestinationCard } from '@/src/components/shared/Cards';
import type { DestinationCategory } from '@/src/types';

export function DestinationsPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [region, setRegion] = useState('all');
  const [category, setCategory] = useState<'all' | DestinationCategory>('all');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<'rating' | 'priceLow' | 'priceHigh'>('rating');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (region !== 'all' && d.regionSlug !== region) return false;
      if (category !== 'all' && d.category !== category) return false;
      if (d.rating < minRating) return false;
      if (q) {
        const hay = `${getText(d.name, locale)} ${getText(d.city, locale)} ${getText(d.shortDescription, locale)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'priceLow') return a.ticketPriceUzs - b.ticketPriceUzs;
      if (sortBy === 'priceHigh') return b.ticketPriceUzs - a.ticketPriceUzs;
      return b.rating - a.rating;
    });
  }, [query, region, category, minRating, sortBy, locale]);

  const clearFilters = () => {
    setQuery('');
    setRegion('all');
    setCategory('all');
    setMinRating(0);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {t.destinations.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {t.destinations.subtitle}
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/60 dark:bg-[#142235] p-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_0.9fr_auto]">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#172B3A]/45 dark:text-white/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.search}
            className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] py-2 pl-9 pr-3 text-sm text-[#172B3A] dark:text-[#F5F7FA] focus:border-[#C8A45D] focus:outline-none"
          />
        </div>

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm text-[#172B3A] dark:text-[#F5F7FA]"
        >
          <option value="all">{t.filters.allRegions}</option>
          {REGIONS.map((r) => (
            <option key={r.slug} value={r.slug}>{getText(r.name, locale)}</option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as 'all' | DestinationCategory)}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm text-[#172B3A] dark:text-[#F5F7FA]"
        >
          <option value="all">{t.filters.allCategories}</option>
          {(['heritage', 'nature', 'culture', 'bazaar', 'modern'] as DestinationCategory[]).map((cat) => (
            <option key={cat} value={cat}>{t.categories[cat]}</option>
          ))}
        </select>

        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm text-[#172B3A] dark:text-[#F5F7FA]"
        >
          <option value={0}>{t.filters.anyRating}</option>
          <option value={4.7}>4.7+</option>
          <option value={4.8}>4.8+</option>
          <option value={4.9}>4.9+</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm text-[#172B3A] dark:text-[#F5F7FA]"
        >
          <option value="rating">{t.common.sortRating}</option>
          <option value="priceLow">{t.common.sortPriceLow}</option>
          <option value="priceHigh">{t.common.sortPriceHigh}</option>
        </select>

        <div className="flex items-center gap-1 rounded-md bg-white dark:bg-[#0B1420] border border-[#123B5D]/15 dark:border-white/15 p-1">
          <button
            type="button"
            onClick={() => setView('grid')}
            aria-label={t.common.grid}
            className={`inline-flex h-8 w-8 items-center justify-center rounded ${
              view === 'grid' ? 'bg-[#123B5D] text-white dark:bg-[#C8A45D] dark:text-[#0B1420]' : 'text-[#172B3A]/60 dark:text-white/60'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setView('list')}
            aria-label={t.common.list}
            className={`inline-flex h-8 w-8 items-center justify-center rounded ${
              view === 'list' ? 'bg-[#123B5D] text-white dark:bg-[#C8A45D] dark:text-[#0B1420]' : 'text-[#172B3A]/60 dark:text-white/60'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-lg border border-dashed border-[#123B5D]/20 dark:border-white/20 p-12 text-center">
          <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.common.noResults}</h2>
          <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.common.noResultsSub}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-md bg-[#123B5D] px-4 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
          >
            {t.common.clearFilters}
          </button>
        </div>
      ) : (
        <div
          className={`mt-8 ${
            view === 'grid'
              ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
              : 'flex flex-col gap-5'
          }`}
        >
          {filtered.map((item) => (
            <DestinationCard key={item.id} item={item} view={view} />
          ))}
        </div>
      )}
    </div>
  );
}
