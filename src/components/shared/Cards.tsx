import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight } from 'lucide-react';
import type {
  BlogArticle,
  Destination,
  Guide,
  Hotel,
  Restaurant,
  TourPackage,
  TravelRoute,
} from '@/src/types';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, formatShortDate, getText, slugPath } from '@/src/lib/format';
import { SafeImage } from './SafeImage';

export function DestinationCard({ item, view = 'grid' }: { item: Destination; view?: 'grid' | 'list' }) {
  const { locale, currency, wishlist, toggleWishlist, pushToast } = useTravelStore();
  const t = getMessages(locale);
  const saved = wishlist.includes(item.id);
  const href = slugPath(locale, `/destinations/${item.slug}`);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(item.id);
    pushToast(saved ? t.destinations.addToWishlist : t.destinations.removeFromWishlist, 'success');
  };

  return (
    <article
      className={`group overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60 ${
        view === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
    >
      <Link
        to={href}
        className={`relative block overflow-hidden bg-[#F3F5F7] dark:bg-[#0B1420] ${
          view === 'list' ? 'sm:w-72 shrink-0 aspect-[4/3] sm:aspect-auto' : 'aspect-[4/3]'
        }`}
      >
        <SafeImage
          src={item.images[0]}
          alt={getText(item.name, locale)}
          fallbackLabel={getText(item.name, locale)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <button
          type="button"
          onClick={handleSave}
          aria-label={saved ? t.destinations.removeFromWishlist : t.destinations.addToWishlist}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/90 dark:bg-[#0B1420]/85 text-[#172B3A] dark:text-[#F5F7FA] transition-colors hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} />
        </button>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          <span>{getText(item.city, locale)}</span>
          <span aria-hidden="true">·</span>
          <span>{t.categories[item.category]}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-medium text-[#123B5D] dark:text-[#DFC48B]">{item.rating.toFixed(1)}</span>
        </div>
        <Link to={href} className="mt-2 font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] group-hover:text-[#123B5D] dark:group-hover:text-[#DFC48B] transition-colors">
          {getText(item.name, locale)}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {getText(item.shortDescription, locale)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="tabular-nums font-semibold text-[#123B5D] dark:text-[#F5F7FA]">
            {item.ticketPriceUzs === 0 ? t.common.freeEntry : formatMoney(item.ticketPriceUzs, locale, currency)}
          </span>
          <Link to={href} className="inline-flex items-center gap-1 font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
            <span>{t.common.details}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function HotelCard({ item }: { item: Hotel }) {
  const { locale, currency, wishlist, toggleWishlist } = useTravelStore();
  const t = getMessages(locale);
  const saved = wishlist.includes(item.id);
  const href = slugPath(locale, `/hotels/${item.slug}`);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60">
      <Link to={href} className="relative block aspect-[4/3] overflow-hidden bg-[#F3F5F7] dark:bg-[#0B1420]">
        <SafeImage
          src={item.images[0]}
          alt={item.name}
          fallbackLabel={item.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(item.id);
          }}
          aria-label={t.common.save}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/90 dark:bg-[#0B1420]/85 text-[#172B3A] dark:text-[#F5F7FA]"
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} />
        </button>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          <span>{getText(item.city, locale)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{item.stars}★</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-medium text-[#123B5D] dark:text-[#DFC48B]">{item.rating.toFixed(1)}</span>
        </div>
        <Link to={href} className="mt-2 font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] group-hover:text-[#123B5D] dark:group-hover:text-[#DFC48B]">
          {item.name}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {getText(item.description, locale)}
        </p>
        <div className="mt-auto flex items-baseline justify-between pt-4">
          <div className="tabular-nums">
            <span className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA]">
              {formatMoney(item.pricePerNightUzs, locale, currency)}
            </span>
            <span className="ml-1 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.perNight}</span>
          </div>
          <Link to={href} className="text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
            {t.common.details}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function RestaurantCard({ item }: { item: Restaurant }) {
  const { locale, currency } = useTravelStore();
  const t = getMessages(locale);
  const href = slugPath(locale, `/restaurants/${item.slug}`);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60">
      <Link to={href} className="block aspect-[4/3] overflow-hidden bg-[#F3F5F7] dark:bg-[#0B1420]">
        <SafeImage
          src={item.images[0]}
          alt={item.name}
          fallbackLabel={item.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          <span>{getText(item.city, locale)}</span>
          <span aria-hidden="true">·</span>
          <span>{getText(item.cuisine, locale)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-medium text-[#123B5D] dark:text-[#DFC48B]">{item.rating.toFixed(1)}</span>
        </div>
        <Link to={href} className="mt-2 font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] group-hover:text-[#123B5D] dark:group-hover:text-[#DFC48B]">
          {item.name}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {getText(item.description, locale)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="tabular-nums text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
            {formatMoney(item.averageCheckUzs, locale, currency)} <span className="text-xs opacity-70">{t.common.avgCheck}</span>
          </span>
          <Link to={href} className="font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
            {t.common.reserveTable}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function GuideCard({ item }: { item: Guide }) {
  const { locale, currency } = useTravelStore();
  const t = getMessages(locale);
  const href = slugPath(locale, `/guides/${item.slug}`);

  return (
    <article className="flex flex-col rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 transition-colors hover:border-[#C8A45D]/60">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#123B5D] font-display text-lg font-bold text-[#DFC48B]">
          {item.initials}
        </div>
        <div className="min-w-0">
          <Link to={href} className="block truncate font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] hover:text-[#123B5D] dark:hover:text-[#DFC48B]">
            {item.name}
          </Link>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
            <span>{getText(item.city, locale)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.experienceYears} {t.guides.experience}</span>
          </div>
        </div>
      </div>
      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
        {getText(item.bio, locale)}
      </p>
      <div className="mt-4 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
        {item.languages.join(' · ')}
      </div>
      <div className="mt-auto flex items-baseline justify-between border-t border-[#123B5D]/10 dark:border-white/10 pt-4">
        <div className="tabular-nums">
          <span className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA]">
            {formatMoney(item.pricePerDayUzs, locale, currency)}
          </span>
          <span className="ml-1 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.perDay}</span>
        </div>
        <Link to={href} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline">
          {t.common.hireGuide}
        </Link>
      </div>
    </article>
  );
}

export function TourCard({ item }: { item: TourPackage }) {
  const { locale, currency } = useTravelStore();
  const t = getMessages(locale);
  const href = slugPath(locale, `/tours/${item.slug}`);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60">
      <Link to={href} className="block aspect-[16/10] overflow-hidden bg-[#F3F5F7] dark:bg-[#0B1420]">
        <SafeImage
          src={item.image}
          alt={getText(item.title, locale)}
          fallbackLabel={getText(item.title, locale)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          <span>{getText(item.category, locale)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{item.durationDays} {t.common.days}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-medium text-[#123B5D] dark:text-[#DFC48B]">{item.rating.toFixed(1)}</span>
        </div>
        <Link to={href} className="mt-2 font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] group-hover:text-[#123B5D] dark:group-hover:text-[#DFC48B]">
          {getText(item.title, locale)}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {getText(item.summary, locale)}
        </p>
        <div className="mt-auto flex items-baseline justify-between pt-5">
          <div className="tabular-nums">
            <span className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA]">
              {formatMoney(item.pricePerPersonUzs, locale, currency)}
            </span>
            <span className="ml-1 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.perPerson}</span>
          </div>
          <Link to={href} className="text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline">
            {t.common.details}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function RouteCard({ item }: { item: TravelRoute }) {
  const { locale, currency } = useTravelStore();
  const t = getMessages(locale);
  const href = slugPath(locale, `/routes/${item.slug}`);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60">
      <Link to={href} className="block aspect-[16/10] overflow-hidden bg-[#F3F5F7] dark:bg-[#0B1420]">
        <SafeImage
          src={item.image}
          alt={getText(item.title, locale)}
          fallbackLabel={getText(item.title, locale)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          <span className="tabular-nums">{item.durationDays} {item.durationDays === 1 ? t.common.day : t.common.days}</span>
          <span aria-hidden="true">·</span>
          <span>{getText(item.difficulty, locale)}</span>
          <span aria-hidden="true">·</span>
          <span>{getText(item.transportSummary, locale)}</span>
        </div>
        <Link to={href} className="mt-2 font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] group-hover:text-[#123B5D] dark:group-hover:text-[#DFC48B]">
          {getText(item.title, locale)}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {getText(item.description, locale)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="tabular-nums font-semibold text-[#123B5D] dark:text-[#F5F7FA]">
            {formatMoney(item.estimatedCostUzs, locale, currency)}
          </span>
          <Link to={href} className="font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
            {t.common.details}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ArticleCard({ item }: { item: BlogArticle }) {
  const { locale } = useTravelStore();
  const t = getMessages(locale);
  const href = slugPath(locale, `/blog/${item.slug}`);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] transition-colors hover:border-[#C8A45D]/60">
      <Link to={href} className="block aspect-[16/10] overflow-hidden bg-[#F3F5F7] dark:bg-[#0B1420]">
        <SafeImage
          src={item.image}
          alt={getText(item.title, locale)}
          fallbackLabel={getText(item.title, locale)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
          <span>{getText(item.category, locale)}</span>
          <span aria-hidden="true">·</span>
          <span>{formatShortDate(item.publishedAt, locale)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{item.readTimeMinutes} {t.common.minRead}</span>
        </div>
        <Link to={href} className="mt-2 font-display text-lg font-bold text-[#172B3A] dark:text-[#F5F7FA] group-hover:text-[#123B5D] dark:group-hover:text-[#DFC48B]">
          {getText(item.title, locale)}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {getText(item.excerpt, locale)}
        </p>
        <div className="mt-auto pt-4">
          <Link to={href} className="text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
            {t.common.readMore}
          </Link>
        </div>
      </div>
    </article>
  );
}
