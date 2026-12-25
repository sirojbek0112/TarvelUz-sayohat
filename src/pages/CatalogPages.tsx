import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X, Clock, MapPin } from 'lucide-react';
import { GUIDES, HOTELS, REGIONS, RESTAURANTS, TOURS } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import { GuideCard, HotelCard, RestaurantCard, TourCard } from '@/src/components/shared/Cards';
import { LeafletMap } from '@/src/components/shared/LeafletMap';

/* ================= HOTELS ================= */
export function HotelsPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);
  const [region, setRegion] = useState('all');
  const [stars, setStars] = useState(0);
  const [sortBy, setSortBy] = useState<'rating' | 'priceLow' | 'priceHigh'>('rating');

  const items = useMemo(
    () =>
      HOTELS.filter((h) => {
        if (region !== 'all' && h.regionSlug !== region) return false;
        if (stars > 0 && h.stars < stars) return false;
        return true;
      }).sort((a, b) =>
        sortBy === 'priceLow'
          ? a.pricePerNightUzs - b.pricePerNightUzs
          : sortBy === 'priceHigh'
          ? b.pricePerNightUzs - a.pricePerNightUzs
          : b.rating - a.rating,
      ),
    [region, stars, sortBy],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {t.hotels.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.hotels.subtitle}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] px-3 py-2 text-sm"
        >
          <option value="all">{t.filters.allRegions}</option>
          {REGIONS.map((r) => (
            <option key={r.slug} value={r.slug}>{getText(r.name, locale)}</option>
          ))}
        </select>
        <select
          value={stars}
          onChange={(e) => setStars(Number(e.target.value))}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] px-3 py-2 text-sm"
        >
          <option value={0}>{t.filters.anyStars}</option>
          <option value={4}>4★+</option>
          <option value={5}>5★</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] px-3 py-2 text-sm"
        >
          <option value="rating">{t.common.sortRating}</option>
          <option value="priceLow">{t.common.sortPriceLow}</option>
          <option value="priceHigh">{t.common.sortPriceHigh}</option>
        </select>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((h) => <HotelCard key={h.id} item={h} />)}
      </div>
    </div>
  );
}

export function HotelDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { locale, currency, setBookingDraft } = useTravelStore();
  const t = getMessages(locale);
  const hotel = HOTELS.find((h) => h.slug === slug) ?? HOTELS[0];

  const startBooking = (roomName: string, price: number) => {
    setBookingDraft({
      serviceType: 'hotel',
      itemId: hotel.id,
      itemTitle: `${hotel.name} — ${roomName}`,
      itemImage: hotel.images[0],
      locationLabel: getText(hotel.city, locale),
      unitPriceUzs: price,
      unitLabel: t.common.perNight,
      checkIn: '2026-10-14',
      checkOut: '2026-10-16',
      guests: 2,
      nightsOrUnits: 2,
    });
    navigate(slugPath(locale, '/booking/checkout'));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to={slugPath(locale, '/hotels')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
        <ArrowLeft className="h-4 w-4" /><span>{t.nav.hotels}</span>
      </Link>
      <div className="mt-4">
        <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          {getText(hotel.city, locale)} · {hotel.stars}★ · {hotel.rating.toFixed(1)} ({hotel.reviewsCount})
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {hotel.name}
        </h1>
        <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{getText(hotel.address, locale)}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {hotel.images.map((img, i) => (
          <div key={i} className="aspect-[16/10] overflow-hidden rounded-lg">
            <SafeImage src={img} alt={hotel.name} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <p className="text-base leading-relaxed text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{getText(hotel.description, locale)}</p>

          <div>
            <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.hotels.amenities}</h2>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
              {hotel.amenities.map((a, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#C8A45D]" />
                  <span>{getText(a, locale)}</span>
                </span>
              ))}
            </div>
          </div>

          <section>
            <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">{t.hotels.rooms}</h2>
            <div className="space-y-4">
              {hotel.rooms.map((room) => (
                <div key={room.id} className="flex flex-col gap-4 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5 sm:flex-row sm:items-center">
                  <div className="h-28 w-full sm:w-44 shrink-0 overflow-hidden rounded-md">
                    <SafeImage src={room.image} alt={getText(room.name, locale)} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-base font-bold text-[#172B3A] dark:text-[#F5F7FA]">
                      {getText(room.name, locale)}
                    </h3>
                    <div className="mt-1 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60 tabular-nums">
                      {getText(room.beds, locale)} · {room.sizeSqm} m² · max {room.maxGuests} {t.common.guests}
                    </div>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-2">
                    <div className="tabular-nums font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                      {formatMoney(room.pricePerNightUzs, locale, currency)}
                    </div>
                    <button
                      type="button"
                      onClick={() => startBooking(getText(room.name, locale), room.pricePerNightUzs)}
                      className="rounded-md bg-[#123B5D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420] whitespace-nowrap"
                    >
                      {t.hotels.selectRoom}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#172B3A]/55 dark:text-[#F5F7FA]/55">{t.hotels.availabilityNote}</p>
          </section>
        </div>

        <aside className="space-y-4">
          <LeafletMap
            markers={[
              {
                id: hotel.id,
                lat: hotel.coordinates.lat,
                lng: hotel.coordinates.lng,
                title: hotel.name,
                subtitle: getText(hotel.city, locale),
                category: 'hotel',
              },
            ]}
            heightClass="h-[340px]"
          />
        </aside>
      </div>
    </div>
  );
}

/* ================= RESTAURANTS ================= */
export function RestaurantsPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);
  const [region, setRegion] = useState('all');
  const items = RESTAURANTS.filter((r) => region === 'all' || r.regionSlug === region);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {t.restaurants.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.restaurants.subtitle}</p>
      </div>
      <div className="mt-6">
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] px-3 py-2 text-sm"
        >
          <option value="all">{t.filters.allRegions}</option>
          {REGIONS.map((r) => <option key={r.slug} value={r.slug}>{getText(r.name, locale)}</option>)}
        </select>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => <RestaurantCard key={r.id} item={r} />)}
      </div>
    </div>
  );
}

export function RestaurantDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { locale, currency, setBookingDraft } = useTravelStore();
  const t = getMessages(locale);
  const rest = RESTAURANTS.find((r) => r.slug === slug) ?? RESTAURANTS[0];

  const reserve = () => {
    setBookingDraft({
      serviceType: 'restaurant',
      itemId: rest.id,
      itemTitle: rest.name,
      itemImage: rest.images[0],
      locationLabel: getText(rest.city, locale),
      unitPriceUzs: rest.averageCheckUzs,
      unitLabel: t.common.perPerson,
      checkIn: '2026-10-15',
      checkOut: '2026-10-15',
      guests: 2,
      nightsOrUnits: 2,
    });
    navigate(slugPath(locale, '/booking/checkout'));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to={slugPath(locale, '/restaurants')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
        <ArrowLeft className="h-4 w-4" /><span>{t.nav.restaurants}</span>
      </Link>
      <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="aspect-[16/10] overflow-hidden rounded-lg">
            <SafeImage src={rest.images[0]} alt={rest.name} className="h-full w-full object-cover" />
          </div>
          <div className="mt-6 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
            {getText(rest.city, locale)} · {getText(rest.cuisine, locale)} · {rest.rating.toFixed(1)}
          </div>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">{rest.name}</h1>
          <p className="mt-3 text-base text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{getText(rest.description, locale)}</p>

          <h2 className="mt-8 font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.restaurants.menu}</h2>
          <div className="mt-4 divide-y divide-[#123B5D]/10 dark:divide-white/10 border-t border-b border-[#123B5D]/10 dark:border-white/10">
            {rest.menu.map((m) => (
              <div key={m.id} className="flex items-start justify-between gap-4 py-4">
                <div>
                  <div className="font-semibold text-sm text-[#172B3A] dark:text-[#F5F7FA]">{getText(m.name, locale)}</div>
                  <div className="mt-0.5 text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">{getText(m.description, locale)}</div>
                </div>
                <span className="tabular-nums text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] whitespace-nowrap">
                  {formatMoney(m.priceUzs, locale, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.restaurants.reserveTitle}</h3>
            <div className="flex items-center gap-2 text-sm text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
              <Clock className="h-4 w-4 text-[#C8A45D]" /><span>{getText(rest.openingHours, locale)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
              <MapPin className="h-4 w-4 text-[#C8A45D]" /><span>{getText(rest.address, locale)}</span>
            </div>
            <div className="tabular-nums text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B]">
              {formatMoney(rest.averageCheckUzs, locale, currency)} {t.common.avgCheck}
            </div>
            <button
              type="button"
              onClick={reserve}
              className="w-full rounded-md bg-[#123B5D] py-2.5 text-sm font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420]"
            >
              {t.common.reserveTable}
            </button>
          </div>
          <LeafletMap
            markers={[{ id: rest.id, lat: rest.coordinates.lat, lng: rest.coordinates.lng, title: rest.name, subtitle: getText(rest.city, locale), category: 'restaurant' }]}
            heightClass="h-[280px]"
          />
        </aside>
      </div>
    </div>
  );
}

/* ================= GUIDES ================= */
export function GuidesPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">{t.guides.title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.guides.subtitle}</p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {GUIDES.map((g) => <GuideCard key={g.id} item={g} />)}
      </div>
    </div>
  );
}

export function GuideDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { locale, currency, setBookingDraft } = useTravelStore();
  const t = getMessages(locale);
  const guide = GUIDES.find((g) => g.slug === slug) ?? GUIDES[0];

  const bookGuide = () => {
    setBookingDraft({
      serviceType: 'guide',
      itemId: guide.id,
      itemTitle: `${guide.name} — Private Guide`,
      locationLabel: getText(guide.city, locale),
      unitPriceUzs: guide.pricePerDayUzs,
      unitLabel: t.common.perDay,
      checkIn: '2026-10-16',
      checkOut: '2026-10-17',
      guests: 2,
      nightsOrUnits: 1,
    });
    navigate(slugPath(locale, '/booking/checkout'));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to={slugPath(locale, '/guides')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
        <ArrowLeft className="h-4 w-4" /><span>{t.nav.guides}</span>
      </Link>
      <div className="mt-6 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#123B5D] font-display text-2xl font-bold text-[#DFC48B]">
              {guide.initials}
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">{guide.name}</h1>
              <div className="mt-1 text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                {getText(guide.city, locale)} · {guide.experienceYears} {t.guides.experience} · {guide.rating.toFixed(1)}
              </div>
            </div>
          </div>
          <div className="sm:text-right">
            <div className="tabular-nums font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
              {formatMoney(guide.pricePerDayUzs, locale, currency)}
            </div>
            <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.perDay}</div>
            <button
              type="button"
              onClick={bookGuide}
              className="mt-3 rounded-md bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420]"
            >
              {t.common.hireGuide}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#123B5D]/10 dark:border-white/10 pt-6 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.guides.bio}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#172B3A]/80 dark:text-[#F5F7FA]/80">{getText(guide.bio, locale)}</p>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <span className="font-semibold text-[#123B5D] dark:text-[#F5F7FA]">{t.guides.languages}: </span>
              <span className="text-[#172B3A]/80 dark:text-[#F5F7FA]/80">{guide.languages.join(' · ')}</span>
            </div>
            <div>
              <span className="font-semibold text-[#123B5D] dark:text-[#F5F7FA]">{t.guides.specializations}: </span>
              <span className="text-[#172B3A]/80 dark:text-[#F5F7FA]/80">{guide.specializations.map((s) => getText(s, locale)).join(' · ')}</span>
            </div>
            <div>
              <span className="font-semibold text-[#123B5D] dark:text-[#F5F7FA]">{t.guides.availability}: </span>
              <span className="text-[#172B3A]/80 dark:text-[#F5F7FA]/80">{guide.availableDays.join(' · ')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= TOURS ================= */
export function ToursPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">{t.tours.title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.tours.subtitle}</p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TOURS.map((tour) => <TourCard key={tour.id} item={tour} />)}
      </div>
    </div>
  );
}

export function TourDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { locale, currency, setBookingDraft } = useTravelStore();
  const t = getMessages(locale);
  const tour = TOURS.find((tr) => tr.slug === slug) ?? TOURS[0];

  const bookTour = () => {
    setBookingDraft({
      serviceType: 'tour',
      itemId: tour.id,
      itemTitle: getText(tour.title, locale),
      itemImage: tour.image,
      locationLabel: tour.cities.map((c) => getText(c, locale)).join(' → '),
      unitPriceUzs: tour.pricePerPersonUzs,
      unitLabel: t.common.perPerson,
      checkIn: '2026-10-14',
      checkOut: '2026-10-21',
      guests: 2,
      nightsOrUnits: 2,
    });
    navigate(slugPath(locale, '/booking/checkout'));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to={slugPath(locale, '/tours')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
        <ArrowLeft className="h-4 w-4" /><span>{t.nav.tours}</span>
      </Link>
      <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <div className="aspect-[16/9] overflow-hidden rounded-lg">
            <SafeImage src={tour.image} alt={getText(tour.title, locale)} className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60 tabular-nums">
              {getText(tour.category, locale)} · {tour.durationDays} {t.common.days} · {tour.cities.map((c) => getText(c, locale)).join(' → ')}
            </div>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
              {getText(tour.title, locale)}
            </h1>
            <p className="mt-3 text-base text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{getText(tour.summary, locale)}</p>
          </div>

          <section>
            <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.tours.dailyItinerary}</h2>
            <div className="mt-4 divide-y divide-[#123B5D]/10 dark:divide-white/10 border-t border-b border-[#123B5D]/10 dark:border-white/10">
              {tour.itinerary.map((d) => (
                <div key={d.day} className="py-4">
                  <div className="text-xs font-semibold text-[#C8A45D] tabular-nums">{t.ai.dayLabel} {d.day}</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#172B3A] dark:text-[#F5F7FA]">{getText(d.title, locale)}</div>
                  <p className="mt-1 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75">{getText(d.description, locale)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-5">
            <div>
              <div className="tabular-nums font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
                {formatMoney(tour.pricePerPersonUzs, locale, currency)}
              </div>
              <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.perPerson} · {t.common.estimateNote}</div>
            </div>
            <button
              type="button"
              onClick={bookTour}
              className="w-full rounded-md bg-[#123B5D] py-3 text-sm font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420]"
            >
              {t.common.bookTour}
            </button>
            <div className="border-t border-[#123B5D]/10 dark:border-white/10 pt-4 space-y-2">
              <h3 className="text-xs font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.tours.included}</h3>
              {tour.included.map((inc, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
                  <Check className="h-3.5 w-3.5 text-[#C8A45D] shrink-0 mt-0.5" /><span>{getText(inc, locale)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#123B5D]/10 dark:border-white/10 pt-4 space-y-2">
              <h3 className="text-xs font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.tours.excluded}</h3>
              {tour.excluded.map((exc, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  <X className="h-3.5 w-3.5 opacity-60 shrink-0 mt-0.5" /><span>{getText(exc, locale)}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
