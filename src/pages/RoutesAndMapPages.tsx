import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Search } from 'lucide-react';
import { DESTINATIONS, GUIDES, HOTELS, RESTAURANTS, TRAVEL_ROUTES } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, getText, slugPath } from '@/src/lib/format';
import { RouteCard } from '@/src/components/shared/Cards';
import { LeafletMap, type MapMarkerItem } from '@/src/components/shared/LeafletMap';

export function RoutesPage() {
  const { locale, currency } = useTravelStore();
  const t = getMessages(locale);

  // Budget calculator state
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [hotelTier, setHotelTier] = useState<'budget' | 'boutique' | 'luxury'>('boutique');
  const [railIncluded, setRailIncluded] = useState(true);

  const hotelPerNight = hotelTier === 'budget' ? 450000 : hotelTier === 'boutique' ? 1150000 : 2100000;
  const accommodationTotal = hotelPerNight * days * Math.ceil(travelers / 2);
  const transportTotal = (railIncluded ? 480000 : 220000) * travelers;
  const foodTotal = 260000 * days * travelers;
  const ticketsTotal = 120000 * days * travelers;
  const extraTotal = 150000 * travelers;
  const grandTotal = accommodationTotal + transportTotal + foodTotal + ticketsTotal + extraTotal;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <div>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
            {t.routes.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.routes.subtitle}</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_ROUTES.map((r) => <RouteCard key={r.id} item={r} />)}
        </div>
      </div>

      {/* Travel Budget Calculator */}
      <section className="rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
          {t.routes.calculatorTitle}
        </h2>
        <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.routes.calculatorSub}</p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span>{t.ai.duration}</span>
                <span className="tabular-nums font-bold text-[#123B5D] dark:text-[#DFC48B]">{days} {t.common.days}</span>
              </div>
              <input type="range" min={1} max={14} value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full accent-[#123B5D] dark:accent-[#C8A45D]" />
            </div>
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span>{t.ai.travelers}</span>
                <span className="tabular-nums font-bold text-[#123B5D] dark:text-[#DFC48B]">{travelers}</span>
              </div>
              <input type="range" min={1} max={8} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className="w-full accent-[#123B5D] dark:accent-[#C8A45D]" />
            </div>
            <div>
              <span className="block text-sm font-medium mb-2">{t.ai.accommodation}</span>
              <div className="grid grid-cols-3 gap-2">
                {(['budget', 'boutique', 'luxury'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setHotelTier(tier)}
                    className={`rounded-md py-2 text-xs font-semibold capitalize border transition-colors ${
                      hotelTier === tier
                        ? 'bg-[#123B5D] text-white border-[#123B5D] dark:bg-[#C8A45D] dark:text-[#0B1420] dark:border-[#C8A45D]'
                        : 'bg-white dark:bg-[#0B1420] border-[#123B5D]/15 dark:border-white/15'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2.5 text-sm">
              <input type="checkbox" checked={railIncluded} onChange={(e) => setRailIncluded(e.target.checked)} className="h-4 w-4 accent-[#123B5D]" />
              <span>Afrosiyob high-speed rail transfers</span>
            </label>
          </div>

          <div className="flex flex-col justify-between rounded-lg bg-white dark:bg-[#0B1420] border border-[#123B5D]/10 dark:border-white/10 p-6">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-[#172B3A]/70 dark:text-[#F5F7FA]/70">Accommodation</span><span className="tabular-nums font-medium">{formatMoney(accommodationTotal, locale, currency)}</span></div>
              <div className="flex justify-between"><span className="text-[#172B3A]/70 dark:text-[#F5F7FA]/70">Transport</span><span className="tabular-nums font-medium">{formatMoney(transportTotal, locale, currency)}</span></div>
              <div className="flex justify-between"><span className="text-[#172B3A]/70 dark:text-[#F5F7FA]/70">Food & dining</span><span className="tabular-nums font-medium">{formatMoney(foodTotal, locale, currency)}</span></div>
              <div className="flex justify-between"><span className="text-[#172B3A]/70 dark:text-[#F5F7FA]/70">Attraction tickets</span><span className="tabular-nums font-medium">{formatMoney(ticketsTotal, locale, currency)}</span></div>
              <div className="flex justify-between"><span className="text-[#172B3A]/70 dark:text-[#F5F7FA]/70">Local extras</span><span className="tabular-nums font-medium">{formatMoney(extraTotal, locale, currency)}</span></div>
            </div>
            <div className="mt-6 border-t border-[#123B5D]/10 dark:border-white/10 pt-4 flex items-baseline justify-between">
              <span className="text-sm font-semibold">{t.routes.estimatedCost}</span>
              <span className="tabular-nums font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#DFC48B]">
                {formatMoney(grandTotal, locale, currency)}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#172B3A]/55 dark:text-[#F5F7FA]/55">{t.common.estimateNote}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function RouteDetailPage() {
  const { slug } = useParams();
  const { locale, currency, savedRoutes, toggleSavedRoute, pushToast } = useTravelStore();
  const t = getMessages(locale);
  const route = TRAVEL_ROUTES.find((r) => r.slug === slug) ?? TRAVEL_ROUTES[0];
  const saved = savedRoutes.includes(route.id);

  const markers: MapMarkerItem[] = route.stops.map((s, i) => ({
    id: `${route.id}-${i}`,
    lat: s.coordinates.lat,
    lng: s.coordinates.lng,
    title: `${i + 1}. ${getText(s.name, locale)}`,
    subtitle: `${getText(s.city, locale)} · ${getText(s.stayLabel, locale)}`,
    category: 'route',
  }));
  const polyline: [number, number][] = route.stops.map((s) => [s.coordinates.lat, s.coordinates.lng]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to={slugPath(locale, '/routes')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
        <ArrowLeft className="h-4 w-4" /><span>{t.nav.routes}</span>
      </Link>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60 tabular-nums">
            {route.durationDays} {t.common.days} · {getText(route.difficulty, locale)} · {getText(route.transportSummary, locale)}
          </div>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
            {getText(route.title, locale)}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            toggleSavedRoute(route.id);
            pushToast(saved ? t.routes.saveRoute : t.routes.savedRoute, 'success');
          }}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
            saved ? 'bg-[#C8A45D] text-[#0B1420]' : 'bg-[#123B5D] text-white'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          <span>{saved ? t.routes.savedRoute : t.routes.saveRoute}</span>
        </button>
      </div>

      <p className="mt-4 text-base text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{getText(route.description, locale)}</p>
      <div className="mt-6">
        <LeafletMap markers={markers} polyline={polyline} heightClass="h-[380px]" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.routes.stops}</h2>
          <div className="mt-4 divide-y divide-[#123B5D]/10 dark:divide-white/10 border-t border-b border-[#123B5D]/10 dark:border-white/10">
            {route.stops.map((s, idx) => (
              <div key={idx} className="flex items-start justify-between gap-4 py-4">
                <div>
                  <div className="font-display font-bold text-[#172B3A] dark:text-[#F5F7FA]">
                    0{idx + 1}. {getText(s.name, locale)}
                  </div>
                  <div className="mt-0.5 text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                    {getText(s.city, locale)} · {getText(s.stayLabel, locale)}
                  </div>
                </div>
                <span className="text-xs font-medium text-[#C8A45D] whitespace-nowrap">{getText(s.transportToNext, locale)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 h-fit">
          <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.routes.estimatedCost}</div>
          <div className="mt-1 tabular-nums font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#DFC48B]">
            {formatMoney(route.estimatedCostUzs, locale, currency)}
          </div>
          <p className="mt-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.estimateNote}</p>
          <Link
            to={slugPath(locale, '/ai-planner')}
            className="mt-5 block w-full rounded-md bg-[#123B5D] py-2.5 text-center text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
          >
            {t.hero.ctaSecondary}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function InteractiveMapPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);

  const [query, setQuery] = useState('');
  const [showDest, setShowDest] = useState(true);
  const [showHotels, setShowHotels] = useState(true);
  const [showRest, setShowRest] = useState(true);
  const [showGuides, setShowGuides] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);

  const markers = useMemo<MapMarkerItem[]>(() => {
    const q = query.trim().toLowerCase();
    const all: MapMarkerItem[] = [];
    if (showDest) {
      DESTINATIONS.forEach((d) =>
        all.push({
          id: d.id,
          lat: d.coordinates.lat,
          lng: d.coordinates.lng,
          title: getText(d.name, locale),
          subtitle: `${getText(d.city, locale)} · ${t.categories[d.category]}`,
          category: 'destination',
          href: `#${slugPath(locale, `/destinations/${d.slug}`)}`,
        }),
      );
    }
    if (showHotels) {
      HOTELS.forEach((h) =>
        all.push({
          id: h.id,
          lat: h.coordinates.lat,
          lng: h.coordinates.lng,
          title: h.name,
          subtitle: `${getText(h.city, locale)} · ${h.stars}★`,
          category: 'hotel',
          href: `#${slugPath(locale, `/hotels/${h.slug}`)}`,
        }),
      );
    }
    if (showRest) {
      RESTAURANTS.forEach((r) =>
        all.push({
          id: r.id,
          lat: r.coordinates.lat,
          lng: r.coordinates.lng,
          title: r.name,
          subtitle: getText(r.cuisine, locale),
          category: 'restaurant',
          href: `#${slugPath(locale, `/restaurants/${r.slug}`)}`,
        }),
      );
    }
    if (showGuides) {
      GUIDES.forEach((g) =>
        all.push({
          id: g.id,
          lat: g.coordinates.lat,
          lng: g.coordinates.lng,
          title: g.name,
          subtitle: `${getText(g.city, locale)} · ${g.languages.join('/')}`,
          category: 'guide',
          href: `#${slugPath(locale, `/guides/${g.slug}`)}`,
        }),
      );
    }
    return q ? all.filter((m) => `${m.title} ${m.subtitle}`.toLowerCase().includes(q)) : all;
  }, [query, showDest, showHotels, showRest, showGuides, locale, t]);

  const routeLine: [number, number][] | undefined = showRoutes
    ? [
        [41.2995, 69.2401],
        [39.6547, 66.9756],
        [39.7758, 64.4150],
        [41.3783, 60.3596],
      ]
    : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-6">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">{t.map.title}</h1>
        <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.map.subtitle}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5 space-y-5 h-fit">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#172B3A]/45 dark:text-white/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.search}
              className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="text-xs font-semibold text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.map.layers}</div>
            {[
              { label: t.map.destinations, checked: showDest, set: setShowDest, color: '#123B5D' },
              { label: t.map.hotels, checked: showHotels, set: setShowHotels, color: '#C8A45D' },
              { label: t.map.restaurants, checked: showRest, set: setShowRest, color: '#8B4513' },
              { label: t.map.guides, checked: showGuides, set: setShowGuides, color: '#2D6A4F' },
              { label: t.map.showRoutes, checked: showRoutes, set: setShowRoutes, color: '#C8A45D' },
            ].map((layer) => (
              <label key={layer.label} className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" checked={layer.checked} onChange={(e) => layer.set(e.target.checked)} className="h-4 w-4 accent-[#123B5D]" />
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: layer.color }} />
                <span>{layer.label}</span>
              </label>
            ))}
          </div>
          <p className="text-xs text-[#172B3A]/55 dark:text-[#F5F7FA]/55 tabular-nums">
            {markers.length} pins · {t.map.tileNote}
          </p>
        </aside>
        <LeafletMap markers={markers} polyline={routeLine} heightClass="h-[560px]" />
      </div>
    </div>
  );
}
