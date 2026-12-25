import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CloudSun } from 'lucide-react';
import { DESTINATIONS, HOTELS, REGIONS, RESTAURANTS } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import { DestinationCard, HotelCard, RestaurantCard } from '@/src/components/shared/Cards';

export function RegionsPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {t.home.regionsTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {t.home.regionsSub}
        </p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {REGIONS.map((region) => (
          <Link
            key={region.id}
            to={slugPath(locale, `/regions/${region.slug}`)}
            className="group overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <SafeImage
                src={region.image}
                alt={getText(region.name, locale)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-6">
              <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60 tabular-nums">
                {region.attractionsCount} {t.nav.destinations.toLowerCase()} · {region.hotelsCount} {t.nav.hotels.toLowerCase()} · {region.weatherSample.tempC}°C
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                {getText(region.name, locale)}
              </h2>
              <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                {getText(region.tagline, locale)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function RegionDetailPage() {
  const { slug } = useParams();
  const { locale } = useTravelStore();
  const t = getMessages(locale);

  const region = REGIONS.find((r) => r.slug === slug) ?? REGIONS[0];
  const destinations = DESTINATIONS.filter((d) => d.regionSlug === region.slug);
  const hotels = HOTELS.filter((h) => h.regionSlug === region.slug);
  const restaurants = RESTAURANTS.filter((r) => r.regionSlug === region.slug);

  return (
    <div>
      <section className="relative h-[360px] flex items-end bg-[#0B1420] overflow-hidden">
        <SafeImage src={region.image} alt={getText(region.name, locale)} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/90 via-[#0B1420]/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <Link to={slugPath(locale, '/regions')} className="inline-flex items-center gap-1.5 text-sm text-[#DFC48B] hover:underline mb-3">
            <ArrowLeft className="h-4 w-4" />
            <span>{t.nav.regions}</span>
          </Link>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            {getText(region.name, locale)}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-white/85">{getText(region.tagline, locale)}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            <p className="text-base leading-relaxed text-[#172B3A]/85 dark:text-[#F5F7FA]/85">
              {getText(region.description, locale)}
            </p>
            <p className="text-sm leading-relaxed text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
              {getText(region.culture, locale)}
            </p>
          </div>
          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-4">
            <div className="flex items-center gap-3">
              <CloudSun className="h-6 w-6 text-[#C8A45D]" />
              <div>
                <div className="tabular-nums font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                  {region.weatherSample.tempC}°C
                </div>
                <div className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  {getText(region.weatherSample.condition, locale)} · {getText(region.weatherSample.updatedLabel, locale)}
                </div>
              </div>
            </div>
            <div className="border-t border-[#123B5D]/10 dark:border-white/10 pt-4 text-sm">
              <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">Cities</div>
              <div className="mt-1 font-medium text-[#172B3A] dark:text-[#F5F7FA]">
                {region.cities.map((c) => getText(c, locale)).join(' · ')}
              </div>
            </div>
            <div className="text-sm">
              <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">Best season</div>
              <div className="mt-1 font-medium text-[#172B3A] dark:text-[#F5F7FA]">
                {getText(region.bestSeason, locale)}
              </div>
            </div>
          </div>
        </div>

        {destinations.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-6">
              {t.nav.destinations}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((d) => <DestinationCard key={d.id} item={d} />)}
            </div>
          </section>
        )}

        {hotels.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-6">
              {t.nav.hotels}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {hotels.map((h) => <HotelCard key={h.id} item={h} />)}
            </div>
          </section>
        )}

        {restaurants.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-6">
              {t.nav.restaurants}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {restaurants.map((r) => <RestaurantCard key={r.id} item={r} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
