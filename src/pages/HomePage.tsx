import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Search, Compass, Map as MapIcon, Calendar, Train, Mountain, Users, Briefcase } from 'lucide-react';
import { z } from 'zod';
import {
  BLOG_ARTICLES,
  DESTINATIONS,
  GUIDES,
  HOTELS,
  IMG,
  INITIAL_REVIEWS,
  REGIONS,
  RESTAURANTS,
  TOURS,
  TRAVEL_ROUTES,
} from '@/src/data/mockData';
import { ADVENTURE_EXPERIENCES, CULTURE_TOPICS, EVENTS } from '@/src/data/ecosystemData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import {
  ArticleCard,
  DestinationCard,
  GuideCard,
  HotelCard,
  RestaurantCard,
  RouteCard,
  TourCard,
} from '@/src/components/shared/Cards';
import { LeafletMap, type MapMarkerItem } from '@/src/components/shared/LeafletMap';
import {
  AnimatedCounter,
  LUXURY_EASE,
  MagneticButton,
  ParallaxMedia,
  Reveal,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from '@/src/components/motion/MotionPrimitives';

const emailSchema = z.string().email();

const HERO_SLIDES = [
  { img: IMG.registan, label: { uz: 'Samarqand · Registon', ru: 'Самарканд · Регистан', en: 'Samarkand · Registan' } },
  { img: IMG.bukhara, label: { uz: 'Buxoro · Poi-Kalon', ru: 'Бухара · Пои-Калян', en: 'Bukhara · Po-i-Kalyan' } },
  { img: IMG.khiva, label: { uz: 'Xiva · Ichan Qal’a', ru: 'Хива · Ичан-Кала', en: 'Khiva · Itchan Kala' } },
  { img: IMG.charvak, label: { uz: 'Tyan-Shan · Chorvoq', ru: 'Тянь-Шань · Чарвак', en: 'Tian Shan · Charvak' } },
];

export function HomePage() {
  const { locale, communityPosts, setSearchOpen, pushToast } = useTravelStore();
  const t = getMessages(locale);
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  const [slideIdx, setSlideIdx] = useState(0);
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const [travelers, setTravelers] = useState('2');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (date) params.set('date', date);
    if (travelers) params.set('travelers', travelers);
    navigate(`${slugPath(locale, '/destinations')}?${params.toString()}`);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const res = emailSchema.safeParse(newsletterEmail.trim());
    if (!res.success) {
      setNewsletterError(t.common.errorGeneric);
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
    setNewsletterEmail('');
    pushToast(t.home.newsletterSuccess, 'success');
  };

  const previewMarkers: MapMarkerItem[] = [
    ...DESTINATIONS.slice(0, 5).map((d) => ({
      id: d.id,
      lat: d.coordinates.lat,
      lng: d.coordinates.lng,
      title: getText(d.name, locale),
      subtitle: `${getText(d.city, locale)} · ${t.categories[d.category]}`,
      category: 'destination' as const,
      href: `#${slugPath(locale, `/destinations/${d.slug}`)}`,
    })),
    ...HOTELS.slice(0, 2).map((h) => ({
      id: h.id,
      lat: h.coordinates.lat,
      lng: h.coordinates.lng,
      title: h.name,
      subtitle: getText(h.city, locale),
      category: 'hotel' as const,
      href: `#${slugPath(locale, `/hotels/${h.slug}`)}`,
    })),
  ];

  const silkRoadPolyline: [number, number][] = [
    [41.2995, 69.2401],
    [39.6547, 66.9756],
    [39.7758, 64.4150],
    [41.3783, 60.3596],
  ];

  return (
    <div className="bg-white dark:bg-[#0B1420] overflow-x-clip">
      {/* Cinematic Animated Hero */}
      <section className="relative min-h-[640px] lg:min-h-[740px] flex items-end overflow-hidden bg-[#0B1420]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            initial={prefersReduced ? false : { opacity: 0.2, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 1.15, ease: LUXURY_EASE }}
            className="absolute inset-0"
          >
            <SafeImage
              src={HERO_SLIDES[slideIdx].img}
              alt={getText(HERO_SLIDES[slideIdx].label, locale)}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/92 via-[#0B1420]/42 to-[#0B1420]/30"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pb-16">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-wide text-[#DFC48B]">
              {t.hero.kicker}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.35rem,4.8vw,4rem)] font-extrabold leading-[1.06] tracking-tight text-white">
              {t.hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  to={slugPath(locale, '/destinations')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#C8A45D] px-6 py-3 text-sm font-semibold text-[#0B1420] transition-colors hover:bg-[#DFC48B] whitespace-nowrap"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <Link
                to={slugPath(locale, '/ai-planner')}
                className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <Compass className="h-4 w-4 text-[#DFC48B]" />
                <span>{t.hero.ctaSecondary}</span>
              </Link>
            </div>
          </motion.div>

          {/* Search Interface + Slide Controls */}
          <div className="mt-10 flex flex-col gap-4">
            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 gap-3 rounded-lg border border-white/15 bg-white dark:bg-[#142235] p-3 shadow-2xl sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_auto_auto]"
            >
              <label className="flex flex-col px-3 py-1.5">
                <span className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  {t.hero.searchDestination}
                </span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.hero.searchDestinationPlaceholder}
                  className="mt-1 bg-transparent text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] placeholder:text-[#172B3A]/40 dark:placeholder:text-white/40 focus:outline-none"
                />
              </label>
              <label className="flex flex-col px-3 py-1.5 sm:border-l border-[#123B5D]/10 dark:border-white/10">
                <span className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  {t.hero.searchDate}
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 bg-transparent text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] focus:outline-none tabular-nums"
                />
              </label>
              <label className="flex flex-col px-3 py-1.5 lg:border-l border-[#123B5D]/10 dark:border-white/10">
                <span className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  {t.hero.searchTravelers}
                </span>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className="mt-1 bg-transparent text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n} className="dark:bg-[#142235]">
                      {n} {t.common.travelers}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center justify-center rounded-md border border-[#123B5D]/15 dark:border-white/15 px-3.5 py-2.5 text-xs font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:border-[#C8A45D] whitespace-nowrap"
              >
                Ctrl+K
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420] dark:hover:bg-[#DFC48B]"
              >
                <Search className="h-4 w-4" />
                <span>{t.hero.searchButton}</span>
              </button>
            </form>

            {/* Quiet Hero Scene Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
              <span>{getText(HERO_SLIDES[slideIdx].label, locale)}</span>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlideIdx(i)}
                    aria-label={getText(s.label, locale)}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === slideIdx ? 'w-10 bg-[#C8A45D]' : 'w-5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Platform Scope Bar */}
      <section className="border-b border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7] dark:bg-[#142235]/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: 12, suffix: '+', label: t.home.stats.regions },
            { value: DESTINATIONS.length, suffix: '', label: t.nav.destinations },
            { value: HOTELS.length + RESTAURANTS.length, suffix: '+', label: `${t.nav.hotels} & ${t.nav.restaurants}` },
            { value: 3, suffix: '', label: t.home.stats.languages },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#DFC48B] sm:text-3xl">
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem Quick Modules Row */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { icon: Calendar, label: t.nav.events, to: '/events' },
            { icon: Train, label: t.nav.transport, to: '/transport' },
            { icon: Mountain, label: t.nav.adventure, to: '/adventure' },
            { icon: Users, label: t.nav.family, to: '/family' },
            { icon: Briefcase, label: t.nav.business, to: '/business' },
          ].map((mod) => (
            <Link
              key={mod.to}
              to={slugPath(locale, mod.to)}
              className="group flex items-center gap-3 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] px-4 py-3.5 text-sm font-semibold text-[#123B5D] dark:text-[#F5F7FA] transition-colors hover:border-[#C8A45D]"
            >
              <mod.icon className="h-4 w-4 text-[#C8A45D] shrink-0 transition-transform group-hover:scale-110" />
              <span className="truncate">{mod.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Iconic Destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
              {t.home.popularDestinations}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
              {t.home.popularDestinationsSub}
            </p>
          </div>
          <Link
            to={slugPath(locale, '/destinations')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.slice(0, 6).map((item) => (
            <StaggerItem key={item.id}>
              <TiltCard className="h-full">
                <DestinationCard item={item} />
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Regions Asymmetric Bento */}
      <section className="bg-[#F3F5F7] dark:bg-[#142235]/40 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
                {t.home.regionsTitle}
              </h2>
              <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                {t.home.regionsSub}
              </p>
            </div>
            <Link
              to={slugPath(locale, '/regions')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap"
            >
              <span>{t.home.viewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-4">
            {REGIONS.slice(0, 4).map((region, idx) => (
              <Link
                key={region.id}
                to={slugPath(locale, `/regions/${region.slug}`)}
                className={`group relative overflow-hidden rounded-lg min-h-[260px] flex items-end bg-[#0B1420] ${
                  idx === 0 ? 'md:col-span-2 md:min-h-[340px]' : idx === 3 ? 'md:col-span-2 md:min-h-[260px]' : 'md:col-span-1'
                }`}
              >
                <SafeImage
                  src={region.image}
                  alt={getText(region.name, locale)}
                  fallbackLabel={getText(region.name, locale)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/85 via-[#0B1420]/25 to-transparent" />
                <div className="relative z-10 p-6">
                  <div className="text-xs text-[#DFC48B] tabular-nums">
                    {region.attractionsCount} {t.nav.destinations.toLowerCase()} · {region.hotelsCount} {t.nav.hotels.toLowerCase()}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {getText(region.name, locale)}
                  </h3>
                  <p className="mt-1 text-sm text-white/80 line-clamp-1">
                    {getText(region.tagline, locale)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Culture Split-Screen with Parallax */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <ParallaxMedia offset={28} className="aspect-[4/3] rounded-lg bg-[#0B1420]">
            <SafeImage src={IMG.plov} alt="Uzbek culinary heritage" className="h-full w-full object-cover" />
          </ParallaxMedia>
          <Reveal className="space-y-5">
            <div className="text-xs font-semibold text-[#C8A45D]">{t.nav.culture}</div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-[#123B5D] dark:text-[#F5F7FA]">
              {getText(CULTURE_TOPICS[0].title, locale)}
            </h2>
            <p className="text-base leading-relaxed text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
              {getText(CULTURE_TOPICS[0].story, locale)}
            </p>
            <div className="grid grid-cols-1 gap-3 border-t border-[#123B5D]/10 dark:border-white/10 pt-5 sm:grid-cols-2">
              {CULTURE_TOPICS.slice(1, 3).map((topic) => (
                <Link key={topic.id} to={slugPath(locale, '/culture')} className="group">
                  <div className="text-xs text-[#172B3A]/55 dark:text-[#F5F7FA]/55">{getText(topic.category, locale)}</div>
                  <div className="mt-0.5 text-sm font-bold text-[#123B5D] dark:text-[#DFC48B] group-hover:underline">
                    {getText(topic.title, locale)}
                  </div>
                </Link>
              ))}
            </div>
            <Link
              to={slugPath(locale, '/culture')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline"
            >
              <span>{t.home.viewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* AI Travel Planner Spotlight */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-[#123B5D] text-white lg:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs font-semibold tracking-wide text-[#DFC48B]">
                {t.home.aiSectionKicker}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">
                {t.home.aiSectionTitle}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                {t.home.aiSectionSub}
              </p>
              <div className="mt-7">
                <MagneticButton>
                  <Link
                    to={slugPath(locale, '/ai-planner')}
                    className="inline-flex items-center gap-2 rounded-md bg-[#C8A45D] px-6 py-3 text-sm font-semibold text-[#0B1420] transition-colors hover:bg-[#DFC48B]"
                  >
                    <span>{t.home.aiSectionCta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
              </div>
            </div>
            <ParallaxMedia offset={24} className="min-h-[280px]">
              <SafeImage src={IMG.charvak} alt="Charvak alpine landscape" className="h-full w-full object-cover" />
            </ParallaxMedia>
          </div>
        </Reveal>
      </section>

      {/* Horizontal Carousel: Events & Festivals */}
      <section className="bg-[#0B1420] text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#DFC48B]">{t.nav.events}</p>
              <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                {locale === 'uz' ? 'Festivallar va madaniy tadbirlar' : locale === 'ru' ? 'Фестивали и культурные события' : 'Festivals & Seasonal Calendar'}
              </h2>
            </div>
            <Link to={slugPath(locale, '/events')} className="text-sm font-semibold text-[#DFC48B] hover:underline whitespace-nowrap">
              {t.home.viewAll} →
            </Link>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {EVENTS.map((ev) => (
              <Link
                key={ev.id}
                to={slugPath(locale, `/events/${ev.slug}`)}
                className="group snap-start shrink-0 w-[300px] sm:w-[340px] overflow-hidden rounded-lg border border-white/10 bg-[#142235]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage src={ev.image} alt={getText(ev.title, locale)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
                </div>
                <div className="p-5">
                  <div className="text-xs text-[#DFC48B]">{getText(ev.city, locale)} · {getText(ev.dateLabel, locale)}</div>
                  <h3 className="mt-2 font-display text-base font-bold text-white line-clamp-2">{getText(ev.title, locale)}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hotels */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
              {t.home.hotelsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.hotelsSub}</p>
          </div>
          <Link to={slugPath(locale, '/hotels')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
            {t.home.viewAll} →
          </Link>
        </Reveal>
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOTELS.slice(0, 4).map((hotel) => (
            <StaggerItem key={hotel.id}><HotelCard item={hotel} /></StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Restaurants */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
              {t.home.restaurantsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.restaurantsSub}</p>
          </div>
          <Link to={slugPath(locale, '/restaurants')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
            {t.home.viewAll} →
          </Link>
        </Reveal>
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESTAURANTS.map((rest) => (
            <StaggerItem key={rest.id}><RestaurantCard item={rest} /></StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Guides */}
      <section className="bg-[#F3F5F7] dark:bg-[#142235]/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
                {t.home.guidesTitle}
              </h2>
              <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.guidesSub}</p>
            </div>
            <Link to={slugPath(locale, '/guides')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
              {t.home.viewAll} →
            </Link>
          </Reveal>
          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDES.map((guide) => (
              <StaggerItem key={guide.id}><GuideCard item={guide} /></StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Tours, Adventure Spotlight & Ready Routes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
              {t.home.toursTitle}
            </h2>
            <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.toursSub}</p>
          </div>
          <Link to={slugPath(locale, '/tours')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
            {t.home.viewAll} →
          </Link>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TOURS.map((tour) => <TourCard key={tour.id} item={tour} />)}
        </div>

        {/* Adventure & Family / Business Dual Editorial */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Link
            to={slugPath(locale, '/adventure')}
            className="group relative flex min-h-[280px] items-end overflow-hidden rounded-lg bg-[#0B1420]"
          >
            <SafeImage src={ADVENTURE_EXPERIENCES[0].image} alt="Adventure Uzbekistan" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/90 via-[#0B1420]/30 to-transparent" />
            <div className="relative z-10 p-7">
              <div className="text-xs font-semibold text-[#DFC48B]">{t.nav.adventure}</div>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">{getText(ADVENTURE_EXPERIENCES[0].title, locale)}</h3>
              <p className="mt-1 text-sm text-white/80 max-w-md">{getText(ADVENTURE_EXPERIENCES[0].description, locale)}</p>
            </div>
          </Link>
          <Link
            to={slugPath(locale, '/business')}
            className="group relative flex min-h-[280px] items-end overflow-hidden rounded-lg bg-[#0B1420]"
          >
            <SafeImage src={IMG.tashkent} alt="Business & Family Travel" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/90 via-[#0B1420]/30 to-transparent" />
            <div className="relative z-10 p-7">
              <div className="text-xs font-semibold text-[#DFC48B]">{t.nav.family} · {t.nav.business}</div>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                {locale === 'uz' ? 'Oilaviy va biznes sayohatlar' : locale === 'ru' ? 'Семейный и деловой туризм' : 'Family Journeys & Executive Venues'}
              </h3>
              <p className="mt-1 text-sm text-white/80 max-w-md">
                {locale === 'uz'
                  ? 'Konferens-zallar, biznes mehmonxonalar va bolalar bilan qulay marshrutlar.'
                  : locale === 'ru'
                  ? 'Конференц-залы, бизнес-отели и удобные семейные программы.'
                  : 'Curated conference hotels, private transfers, and stress-free family itineraries.'}
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-16 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
              {t.home.routesTitle}
            </h2>
            <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.routesSub}</p>
          </div>
          <Link to={slugPath(locale, '/routes')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
            {t.home.viewAll} →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_ROUTES.map((route) => <RouteCard key={route.id} item={route} />)}
        </div>
      </section>

      {/* Interactive Map Preview */}
      <section className="bg-[#F3F5F7] dark:bg-[#142235]/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
                {t.home.mapTitle}
              </h2>
              <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.mapSub}</p>
            </div>
            <Link
              to={slugPath(locale, '/map')}
              className="inline-flex items-center gap-2 rounded-md border border-[#123B5D]/20 dark:border-white/20 bg-white dark:bg-[#142235] px-4 py-2 text-sm font-semibold text-[#123B5D] dark:text-[#F5F7FA] hover:border-[#C8A45D]"
            >
              <MapIcon className="h-4 w-4 text-[#C8A45D]" />
              <span>{t.home.openMap}</span>
            </Link>
          </Reveal>
          <LeafletMap markers={previewMarkers} polyline={silkRoadPolyline} heightClass="h-[400px]" />
          <p className="mt-3 text-xs text-[#172B3A]/55 dark:text-[#F5F7FA]/55">{t.map.tileNote}</p>
        </div>
      </section>

      {/* Community & Sample Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
              {t.home.communityTitle}
            </h2>
            <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.communitySub}</p>
          </div>
          <Link to={slugPath(locale, '/community')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
            {t.home.viewAll} →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {communityPosts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              to={slugPath(locale, '/community')}
              className="group overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235]"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-5">
                <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  {post.authorName} · {post.locationLabel}
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-[#172B3A] dark:text-[#F5F7FA]">{post.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{post.caption}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 border-t border-[#123B5D]/10 dark:border-white/10 pt-14">
          <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.home.reviewsTitle}</h2>
          <p className="mt-1 text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">{t.home.reviewsSub}</p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INITIAL_REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6"
              >
                <p className="text-sm leading-relaxed text-[#172B3A]/85 dark:text-[#F5F7FA]/85">“{rev.comment}”</p>
                <footer className="mt-4 text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  <span className="font-semibold text-[#123B5D] dark:text-[#DFC48B]">{rev.authorName}</span> · {rev.authorCountry}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Journal */}
      <section className="bg-[#F3F5F7] dark:bg-[#142235]/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">{t.home.blogTitle}</h2>
              <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.blogSub}</p>
            </div>
            <Link to={slugPath(locale, '/blog')} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline whitespace-nowrap">
              {t.home.viewAll} →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.map((art) => <ArticleCard key={art.id} item={art} />)}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-white dark:bg-[#142235] p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.home.newsletterTitle}</h2>
                <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.newsletterSub}</p>
              </div>
              <form onSubmit={handleNewsletter} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t.home.newsletterPlaceholder}
                  className="flex-1 rounded-md border border-[#123B5D]/20 dark:border-white/20 bg-white dark:bg-[#0B1420] px-4 py-3 text-sm text-[#172B3A] dark:text-[#F5F7FA] focus:border-[#C8A45D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#123B5D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420] dark:hover:bg-[#DFC48B] whitespace-nowrap"
                >
                  {t.home.newsletterButton}
                </button>
              </form>
            </div>
            {newsletterError && <p className="mt-3 text-xs text-red-600 dark:text-red-400">{newsletterError}</p>}
            {newsletterDone && <p className="mt-3 text-xs font-medium text-[#123B5D] dark:text-[#DFC48B]">{t.home.newsletterSuccess}</p>}
            <p className="mt-6 text-xs text-[#172B3A]/50 dark:text-[#F5F7FA]/50">{t.home.demoNotice}</p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
