import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Mountain,
  Plane,
  TrainFront,
  Car,
} from 'lucide-react';
import {
  ADVENTURE_EXPERIENCES,
  CULTURE_TOPICS,
  EVENTS,
  TRANSPORT_OPTIONS,
  type TransportOption,
} from '@/src/data/ecosystemData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { formatMoney, getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import { LeafletMap, type MapMarkerItem } from '@/src/components/shared/LeafletMap';
import { ParallaxMedia, Reveal, StaggerGrid, StaggerItem } from '@/src/components/motion/MotionPrimitives';

const EVENT_CATEGORIES = ['all', 'festival', 'concert', 'tradition', 'sport'] as const;

export function EventsPage() {
  const { locale, savedEvents, toggleSavedEvent, pushToast } = useTravelStore();
  const [category, setCategory] = useState<(typeof EVENT_CATEGORIES)[number]>('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const filtered = useMemo(() => {
    return EVENTS.filter((ev) => {
      if (category !== 'all' && ev.category !== category) return false;
      if (onlySaved && !savedEvents.includes(ev.id)) return false;
      return true;
    });
  }, [category, onlySaved, savedEvents]);

  const catLabel = (c: (typeof EVENT_CATEGORIES)[number]) => {
    const map: Record<typeof c, { uz: string; ru: string; en: string }> = {
      all: { uz: 'Barchasi', ru: 'Все', en: 'All' },
      festival: { uz: 'Festival', ru: 'Фестивали', en: 'Festivals' },
      concert: { uz: 'Konsert', ru: 'Концерты', en: 'Concerts' },
      tradition: { uz: 'An’ana', ru: 'Традиции', en: 'Traditions' },
      sport: { uz: 'Sport', ru: 'Спорт', en: 'Outdoor & Sport' },
    };
    return map[c][locale];
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'Madaniy taqvim · Namuna' : locale === 'ru' ? 'Культурный календарь · Пример' : 'Cultural Calendar · Sample Schedule'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Tadbirlar va festivallar' : locale === 'ru' ? 'События и фестивали' : 'Events & Festivals'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'Samarqand, Buxoro, Xiva va Toshkentda o‘tkaziladigan yirik musiqa, hunarmandchilik va bahoriy bayramlar jadvali namunasi.'
              : locale === 'ru'
              ? 'Обзор главных музыкальных, ремесленных и сезонных праздников Самарканда, Бухары, Хивы и Ташкента.'
              : 'Explore Uzbekistan’s signature music gatherings, artisan fairs, and spring equinox traditions. Always verify official dates ahead of travel.'}
          </p>
        </div>
      </Reveal>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {EVENT_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                category === c
                  ? 'border-[#123B5D] bg-[#123B5D] text-white dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#0B1420]'
                  : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
              }`}
            >
              {catLabel(c)}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOnlySaved((s) => !s)}
          className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            onlySaved
              ? 'border-[#C8A45D] bg-[#C8A45D]/15 text-[#123B5D] dark:text-[#DFC48B]'
              : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${onlySaved ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} />
          <span>
            {locale === 'uz' ? 'Saqlangan' : locale === 'ru' ? 'Сохраненные' : 'Saved'} ({savedEvents.length})
          </span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#123B5D]/20 dark:border-white/20 p-12 text-center text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
          {locale === 'uz' ? 'Bu filtr bo‘yicha tadbir topilmadi.' : locale === 'ru' ? 'Событий по этому фильтру не найдено.' : 'No events match this filter yet.'}
        </div>
      ) : (
        <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => {
            const isSaved = savedEvents.includes(ev.id);
            return (
              <StaggerItem key={ev.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60">
                  <Link to={slugPath(locale, `/events/${ev.slug}`)} className="block aspect-[16/10] overflow-hidden bg-[#0B1420]">
                    <SafeImage
                      src={ev.image}
                      alt={getText(ev.title, locale)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                      <span className="font-semibold text-[#C8A45D] uppercase tracking-wider">{ev.month} · {ev.category}</span>
                      <span>{getText(ev.city, locale)}</span>
                    </div>
                    <Link to={slugPath(locale, `/events/${ev.slug}`)}>
                      <h2 className="mt-2 font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA] group-hover:text-[#C8A45D] transition-colors">
                        {getText(ev.title, locale)}
                      </h2>
                    </Link>
                    <p className="mt-2 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed line-clamp-3">
                      {getText(ev.description, locale)}
                    </p>
                    <div className="mt-4 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                      <Calendar className="mr-1.5 inline h-3.5 w-3.5 text-[#C8A45D]" />
                      {getText(ev.dateLabel, locale)} · {getText(ev.venue, locale)}
                    </div>
                    <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#123B5D]/10 dark:border-white/10">
                      <Link
                        to={slugPath(locale, `/events/${ev.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:text-[#C8A45D]"
                      >
                        <span>{locale === 'uz' ? 'Batafsil' : locale === 'ru' ? 'Подробнее' : 'Event details'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          toggleSavedEvent(ev.id);
                          pushToast(
                            isSaved
                              ? locale === 'uz' ? 'Saqlanganlardan o‘chirildi' : locale === 'ru' ? 'Удалено из сохраненных' : 'Removed from saved events'
                              : locale === 'uz' ? 'Tadbir saqlandi (demo)' : locale === 'ru' ? 'Событие сохранено (демо)' : 'Event saved to your itinerary (demo)',
                            'success',
                          );
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#172B3A]/70 dark:text-[#F5F7FA]/70 hover:text-[#C8A45D]"
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} />
                        <span>{isSaved ? (locale === 'uz' ? 'Saqlangan' : locale === 'ru' ? 'Сохранено' : 'Saved') : (locale === 'uz' ? 'Saqlash' : locale === 'ru' ? 'Сохранить' : 'RSVP')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      )}
    </div>
  );
}

export function EventDetailPage() {
  const { slug } = useParams();
  const { locale, savedEvents, toggleSavedEvent, pushToast } = useTravelStore();
  const event = EVENTS.find((e) => e.slug === slug) ?? EVENTS[0];
  const isSaved = savedEvents.includes(event.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Link
        to={slugPath(locale, '/events')}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:text-[#C8A45D]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{locale === 'uz' ? 'Barcha tadbirlar' : locale === 'ru' ? 'Все события' : 'Back to Events'}</span>
      </Link>

      <div className="overflow-hidden rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-[#0B1420] aspect-[16/8]">
        <SafeImage src={event.image} alt={getText(event.title, locale)} className="h-full w-full object-cover" />
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {event.month} · {event.category} · {getText(event.city, locale)}
          </div>
          <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
            {getText(event.title, locale)}
          </h1>
          <p className="text-base leading-relaxed text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
            {getText(event.description, locale)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            toggleSavedEvent(event.id);
            pushToast(
              isSaved
                ? locale === 'uz' ? 'Saqlanganlardan o‘chirildi' : locale === 'ru' ? 'Удалено из календаря' : 'Removed from your calendar'
                : locale === 'uz' ? 'Kalendarga saqlandi (demo)' : locale === 'ru' ? 'Сохранено в календарь (демо)' : 'Saved to your trip calendar (demo)',
              'success',
            );
          }}
          className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors ${
            isSaved
              ? 'border border-[#C8A45D] bg-[#C8A45D]/15 text-[#123B5D] dark:text-[#DFC48B]'
              : 'bg-[#123B5D] text-white dark:bg-[#C8A45D] dark:text-[#0B1420]'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#C8A45D]' : ''}`} />
          <span>{isSaved ? (locale === 'uz' ? 'Saqlangan' : locale === 'ru' ? 'Сохранено' : 'Saved RSVP') : (locale === 'uz' ? 'Kalendarga saqlash' : locale === 'ru' ? 'Сохранить (RSVP)' : 'Save RSVP (Demo)')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5">
          <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
            {locale === 'uz' ? 'Sana' : locale === 'ru' ? 'Дата' : 'Schedule'}
          </div>
          <div className="mt-1.5 font-display font-bold text-[#123B5D] dark:text-[#F5F7FA]">{getText(event.dateLabel, locale)}</div>
        </div>
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5">
          <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
            {locale === 'uz' ? 'Manzil' : locale === 'ru' ? 'Площадка' : 'Venue'}
          </div>
          <div className="mt-1.5 font-display font-bold text-[#123B5D] dark:text-[#F5F7FA]">{getText(event.venue, locale)}</div>
        </div>
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5">
          <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
            {locale === 'uz' ? 'Chipta haqida' : locale === 'ru' ? 'Билеты' : 'Admission Note'}
          </div>
          <div className="mt-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B]">{getText(event.priceNote, locale)}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          to={slugPath(locale, `/regions/${event.regionSlug}`)}
          className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm font-semibold hover:border-[#C8A45D]"
        >
          {locale === 'uz' ? 'Hududni ko‘rish' : locale === 'ru' ? 'Открыть регион' : 'Explore host region'} →
        </Link>
        <Link
          to={slugPath(locale, '/ai-planner')}
          className="rounded-md bg-[#C8A45D] px-4 py-2 text-sm font-semibold text-[#0B1420] hover:bg-[#DFC48B]"
        >
          {locale === 'uz' ? 'AI reja tuzish' : locale === 'ru' ? 'Спланировать с ИИ' : 'Build AI trip around this event'}
        </Link>
      </div>
    </div>
  );
}

const TRANSPORT_MODES: Array<'all' | TransportOption['type']> = ['all', 'rail', 'flight', 'mountain', 'metro'];

export function TransportPage() {
  const { locale, currency } = useTravelStore();
  const [mode, setMode] = useState<'all' | TransportOption['type']>('all');

  const filtered = useMemo(
    () => TRANSPORT_OPTIONS.filter((opt) => mode === 'all' || opt.type === mode),
    [mode],
  );

  const railPolyline = TRANSPORT_OPTIONS.find((t) => t.id === 'tr-afrosiyob-sam')?.coordinates ?? [];
  const bukPolyline = TRANSPORT_OPTIONS.find((t) => t.id === 'tr-afrosiyob-buk')?.coordinates ?? [];
  const combinedLine: [number, number][] =
    railPolyline.length && bukPolyline.length ? [railPolyline[0], railPolyline[1], bukPolyline[1]] : [];

  const mapMarkers: MapMarkerItem[] = [
    { id: 'st-tash', lat: 41.2995, lng: 69.2401, title: 'Tashkent Hub', subtitle: 'Afrosiyob · Airport · Metro', category: 'route', href: `#/${locale}/regions/tashkent` },
    { id: 'st-sam', lat: 39.6547, lng: 66.9756, title: 'Samarkand Station', subtitle: 'High-speed rail stop', category: 'route', href: `#/${locale}/regions/samarkand` },
    { id: 'st-buk', lat: 39.7758, lng: 64.4150, title: 'Bukhara (Kagan)', subtitle: 'High-speed rail stop', category: 'route', href: `#/${locale}/regions/bukhara` },
    { id: 'st-khv', lat: 41.3783, lng: 60.3596, title: 'Urgench / Khiva', subtitle: 'Domestic flight corridor', category: 'destination', href: `#/${locale}/regions/khorezm` },
    { id: 'st-chr', lat: 41.6167, lng: 69.9833, title: 'Charvak / Chimgan', subtitle: 'Alpine transfer corridor', category: 'destination', href: `#/${locale}/adventure` },
  ];

  const modeLabel = (m: (typeof TRANSPORT_MODES)[number]) => {
    const map: Record<typeof m, { uz: string; ru: string; en: string }> = {
      all: { uz: 'Barchasi', ru: 'Все', en: 'All' },
      rail: { uz: 'Temir yo‘l', ru: 'Поезда', en: 'Rail' },
      flight: { uz: 'Avia', ru: 'Авиа', en: 'Flights' },
      mountain: { uz: 'Tog‘ transfer', ru: 'Горы', en: 'Transfers' },
      metro: { uz: 'Metro', ru: 'Метро', en: 'Metro' },
      transfer: { uz: 'Transfer', ru: 'Трансфер', en: 'Transfer' },
    };
    return map[m][locale];
  };

  const renderIcon = (type: TransportOption['type']) => {
    if (type === 'rail') return <TrainFront className="h-5 w-5 text-[#C8A45D]" />;
    if (type === 'flight') return <Plane className="h-5 w-5 text-[#C8A45D]" />;
    if (type === 'mountain' || type === 'transfer') return <Car className="h-5 w-5 text-[#C8A45D]" />;
    return <Compass className="h-5 w-5 text-[#C8A45D]" />;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'Yo‘nalishlar va qatnovlar · Namuna' : locale === 'ru' ? 'Транспорт и логистика · Пример' : 'Mobility & Rail · Sample Fares'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Transport va logistika' : locale === 'ru' ? 'Транспорт по Узбекистану' : 'Transport & Connectivity'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'Afrosiyob tezyurar poyezdlari, ichki reyslar, tog‘ transferlari va Toshkent metrosi bo‘yicha taxminiy narxlar va tavsiyalar.'
              : locale === 'ru'
              ? 'Скоростные поезда Афросиаб, внутренние перелеты, горные трансферы и метро Ташкента с ориентировочной стоимостью.'
              : 'Navigate Uzbekistan effortlessly with high-speed Afrosiyob rail, domestic flights, private mountain transfers, and Tashkent Metro. Fares shown are planning estimates.'}
          </p>
        </div>
      </Reveal>

      <LeafletMap markers={mapMarkers} polyline={combinedLine} heightClass="h-[380px]" />

      <div className="flex flex-wrap gap-2">
        {TRANSPORT_MODES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              mode === m
                ? 'border-[#123B5D] bg-[#123B5D] text-white dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#0B1420]'
                : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
            }`}
          >
            {modeLabel(m)}
          </button>
        ))}
      </div>

      <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((opt) => (
          <StaggerItem key={opt.id}>
            <div className="flex h-full flex-col rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D]/5 dark:bg-white/5">
                    {renderIcon(opt.type)}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#C8A45D]">{getText(opt.corridor, locale)}</div>
                    <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                      {getText(opt.title, locale)}
                    </h2>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] text-[#172B3A]/55 dark:text-[#F5F7FA]/55">
                    {locale === 'uz' ? 'Namuna narx' : locale === 'ru' ? 'Оценка' : 'Est. fare'}
                  </div>
                  <div className="tabular-nums font-display text-base font-extrabold text-[#123B5D] dark:text-[#DFC48B]">
                    {formatMoney(opt.sampleFareUzs, locale, currency)}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C8A45D]" />
                  {getText(opt.durationLabel, locale)}
                </span>
                <span>{getText(opt.frequency, locale)}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
                {getText(opt.notes, locale)}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  );
}

export function CulturePage() {
  const { locale } = useTravelStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'Meros va an’analar' : locale === 'ru' ? 'Наследие и традиции' : 'Living Heritage'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Madaniyat, oshxona va hunarmandchilik' : locale === 'ru' ? 'Культура, гастрономия и ремесла' : 'Culture, Cuisine & Craft'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'O‘zbekiston mehmondo‘stligi, YUNESKO merosi palov madaniyati, Rishton kulolchiligi va Ipak yo‘li me’morchiligi haqida chuqur hikoyalar.'
              : locale === 'ru'
              ? 'Истории о гостеприимстве Узбекистана, культуре плова, риштанской керамике и архитектуре Шелкового пути.'
              : 'Discover the stories behind Uzbekistan’s UNESCO-listed plov rituals, turquoise ceramics, carved mosque columns, and silk weaving domes.'}
          </p>
        </div>
      </Reveal>

      <div className="space-y-16">
        {CULTURE_TOPICS.map((topic, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <Reveal key={topic.id}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
                <div className={reversed ? 'lg:order-2' : ''}>
                  <ParallaxMedia offset={24} className="aspect-[16/11] rounded-xl border border-[#123B5D]/10 dark:border-white/10">
                    <SafeImage
                      src={topic.image}
                      alt={getText(topic.title, locale)}
                      className="h-full w-full object-cover"
                    />
                  </ParallaxMedia>
                </div>
                <div className={`space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
                    {getText(topic.category, locale)} · {getText(topic.region, locale)}
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
                    {getText(topic.title, locale)}
                  </h2>
                  <p className="text-sm font-medium text-[#172B3A]/85 dark:text-[#F5F7FA]/85 leading-relaxed">
                    {getText(topic.excerpt, locale)}
                  </p>
                  <p className="text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70 leading-relaxed">
                    {getText(topic.story, locale)}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={slugPath(locale, '/destinations')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:text-[#C8A45D]"
                    >
                      <span>{locale === 'uz' ? 'Manzillarni ko‘rish' : locale === 'ru' ? 'Смотреть направления' : 'Explore related places'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

const ADV_TYPES = ['all', 'mountain', 'desert', 'trek'] as const;

export function AdventurePage() {
  const { locale, currency } = useTravelStore();
  const [type, setType] = useState<(typeof ADV_TYPES)[number]>('all');

  const filtered = useMemo(
    () => ADVENTURE_EXPERIENCES.filter((a) => type === 'all' || a.type === type),
    [type],
  );

  const label = (t: (typeof ADV_TYPES)[number]) => {
    const map: Record<typeof t, { uz: string; ru: string; en: string }> = {
      all: { uz: 'Barchasi', ru: 'Все', en: 'All' },
      mountain: { uz: 'Tog‘lar', ru: 'Горы', en: 'Mountain' },
      desert: { uz: 'Cho‘l', ru: 'Пустыня', en: 'Desert' },
      trek: { uz: 'Ekspeditsiya', ru: 'Экспедиция', en: 'Trek & Forts' },
    };
    return map[t][locale];
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'Tabiat va sarguzasht' : locale === 'ru' ? 'Природа и приключения' : 'Mountains & Desert Horizons'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Sarguzasht va ekoturizm' : locale === 'ru' ? 'Приключения и экотуризм' : 'Adventure Experiences'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'G‘arbiy Tyan-Shan cho‘qqilari, Qizilqum yurt lagerlari va Xorazmning qadimiy sahro qal’alari bo‘ylab sayohatlar.'
              : locale === 'ru'
              ? 'Тропы Западного Тянь-Шаня, юртовые лагеря в Кызылкуме и древние крепости Хорезма.'
              : 'Go beyond city walls with ridge hikes above Charvak Lake, star-filled desert yurt stays, and ancient mudbrick citadel treks.'}
          </p>
        </div>
      </Reveal>

      <div className="flex flex-wrap gap-2">
        {ADV_TYPES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            className={`rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              type === item
                ? 'border-[#123B5D] bg-[#123B5D] text-white dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#0B1420]'
                : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
            }`}
          >
            {label(item)}
          </button>
        ))}
      </div>

      <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-3">
        {filtered.map((exp) => (
          <StaggerItem key={exp.id}>
            <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235]">
              <div className="aspect-[16/10] overflow-hidden bg-[#0B1420]">
                <SafeImage src={exp.image} alt={getText(exp.title, locale)} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs text-[#C8A45D] font-semibold">
                  <span className="inline-flex items-center gap-1"><Mountain className="h-3.5 w-3.5" /> {getText(exp.difficulty, locale)}</span>
                  <span>{getText(exp.durationLabel, locale)}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                  {getText(exp.title, locale)}
                </h2>
                <p className="mt-1 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  <MapPin className="mr-1 inline h-3 w-3 text-[#C8A45D]" />
                  {getText(exp.region, locale)} · {getText(exp.season, locale)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
                  {getText(exp.description, locale)}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#123B5D]/10 dark:border-white/10">
                  <div className="tabular-nums font-display font-extrabold text-[#123B5D] dark:text-[#DFC48B]">
                    {formatMoney(exp.estimateUzs, locale, currency)}
                  </div>
                  <Link
                    to={slugPath(locale, '/tours')}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:text-[#C8A45D]"
                  >
                    <span>{locale === 'uz' ? 'Turlar' : locale === 'ru' ? 'Туры' : 'Browse tours'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  );
}
