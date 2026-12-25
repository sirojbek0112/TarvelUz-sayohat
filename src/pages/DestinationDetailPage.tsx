import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Clock, Ticket, MapPin, Compass } from 'lucide-react';
import { DESTINATIONS, HOTELS, RESTAURANTS } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import { DestinationCard, HotelCard, RestaurantCard } from '@/src/components/shared/Cards';
import { LeafletMap } from '@/src/components/shared/LeafletMap';

export function DestinationDetailPage() {
  const { slug } = useParams();
  const { locale, currency, wishlist, toggleWishlist, reviews, addReview, user, pushToast } = useTravelStore();
  const t = getMessages(locale);

  const item = DESTINATIONS.find((d) => d.slug === slug) ?? DESTINATIONS[0];
  const saved = wishlist.includes(item.id);
  const [activeImage, setActiveImage] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [virtualOpen, setVirtualOpen] = useState(false);

  const nearbyHotels = HOTELS.filter((h) => h.regionSlug === item.regionSlug).slice(0, 2);
  const nearbyRestaurants = RESTAURANTS.filter((r) => r.regionSlug === item.regionSlug).slice(0, 2);
  const related = DESTINATIONS.filter((d) => d.id !== item.id).slice(0, 3);
  const itemReviews = reviews.filter((r) => r.targetId === item.id || (r.targetType === 'destination' && r.targetId === 'dest-registan' && item.id === 'dest-registan'));

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    addReview({
      id: `rev-${Date.now()}`,
      targetType: 'destination',
      targetId: item.id,
      authorName: user?.name ?? 'Guest Traveler',
      authorCountry: user?.city ?? 'Uzbekistan',
      rating: reviewRating,
      comment: reviewText.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'published',
    });
    setReviewText('');
    pushToast(t.common.saved, 'success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to={slugPath(locale, '/destinations')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.common.back}</span>
      </Link>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
            {getText(item.city, locale)} · {t.categories[item.category]} · {item.rating.toFixed(1)} ({item.reviewsCount})
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
            {getText(item.name, locale)}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {item.virtualTourAvailable && (
            <button
              type="button"
              onClick={() => setVirtualOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm font-semibold text-[#123B5D] dark:text-[#F5F7FA]"
            >
              <Compass className="h-4 w-4 text-[#C8A45D]" />
              <span>{t.destinations.virtualTour}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleWishlist(item.id)}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              saved
                ? 'bg-[#C8A45D] text-[#0B1420]'
                : 'bg-[#123B5D] text-white dark:bg-[#142235] dark:border dark:border-white/20'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? t.destinations.removeFromWishlist : t.destinations.addToWishlist}</span>
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_240px]">
        <div className="aspect-[16/9] overflow-hidden rounded-lg bg-[#F3F5F7] dark:bg-[#142235]">
          <SafeImage
            src={item.images[activeImage] ?? item.images[0]}
            alt={getText(item.name, locale)}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex lg:flex-col gap-3">
          {item.images.map((img, i) => (
            <button
              key={`${img}-${i}`}
              type="button"
              onClick={() => setActiveImage(i)}
              className={`relative flex-1 overflow-hidden rounded-lg border-2 ${
                activeImage === i ? 'border-[#C8A45D]' : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <SafeImage src={img} alt="" className="h-24 lg:h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {virtualOpen && (
        <div className="mt-6 rounded-lg border border-[#C8A45D]/40 bg-[#F3F5F7] dark:bg-[#142235] p-6">
          <h3 className="font-display text-base font-bold text-[#123B5D] dark:text-[#DFC48B]">
            {t.destinations.virtualTour}
          </h3>
          <p className="mt-2 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
            {t.destinations.virtualTourNote}
          </p>
        </div>
      )}

      {/* Details Split */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <section>
            <p className="text-base leading-relaxed text-[#172B3A]/85 dark:text-[#F5F7FA]/85">
              {getText(item.description, locale)}
            </p>
          </section>
          <section className="border-t border-[#123B5D]/10 dark:border-white/10 pt-6">
            <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
              {t.destinations.history}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
              {getText(item.history, locale)}
            </p>
          </section>

          <section className="border-t border-[#123B5D]/10 dark:border-white/10 pt-6">
            <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">
              {t.common.location}
            </h2>
            <LeafletMap
              markers={[
                {
                  id: item.id,
                  lat: item.coordinates.lat,
                  lng: item.coordinates.lng,
                  title: getText(item.name, locale),
                  subtitle: getText(item.city, locale),
                  category: 'destination',
                },
              ]}
              heightClass="h-[320px]"
            />
          </section>

          {/* Reviews */}
          <section className="border-t border-[#123B5D]/10 dark:border-white/10 pt-6">
            <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
              {t.common.reviews}
            </h2>
            <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/60 dark:bg-[#142235] p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#172B3A] dark:text-[#F5F7FA]">{t.common.writeReview}</span>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="rounded border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-2 py-1 text-xs"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>{n} ★</option>
                  ))}
                </select>
              </div>
              <textarea
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder={t.common.writeReview}
                className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm text-[#172B3A] dark:text-[#F5F7FA] focus:border-[#C8A45D] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#123B5D] px-4 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
              >
                {t.common.submit}
              </button>
            </form>

            <div className="mt-5 space-y-4">
              {itemReviews.map((rev) => (
                <div key={rev.id} className="border-b border-[#123B5D]/10 dark:border-white/10 pb-4">
                  <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                    <span className="font-semibold text-[#123B5D] dark:text-[#DFC48B]">{rev.authorName}</span> · {rev.authorCountry} · {rev.rating}★ · {rev.createdAt}
                  </div>
                  <p className="mt-1.5 text-sm text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{rev.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-[#C8A45D] shrink-0" />
              <div>
                <div className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.openingHours}</div>
                <div className="text-sm font-semibold text-[#172B3A] dark:text-[#F5F7FA]">{getText(item.openingHours, locale)}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Ticket className="mt-0.5 h-4 w-4 text-[#C8A45D] shrink-0" />
              <div>
                <div className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.ticketInfo}</div>
                <div className="tabular-nums text-sm font-semibold text-[#172B3A] dark:text-[#F5F7FA]">
                  {item.ticketPriceUzs === 0 ? t.common.freeEntry : formatMoney(item.ticketPriceUzs, locale, currency)}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#C8A45D] shrink-0" />
              <div>
                <div className="text-xs font-medium text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.common.location}</div>
                <div className="text-sm font-semibold text-[#172B3A] dark:text-[#F5F7FA]">{getText(item.city, locale)}, Uzbekistan</div>
              </div>
            </div>
            <Link
              to={slugPath(locale, '/ai-planner')}
              className="mt-2 block w-full rounded-md bg-[#123B5D] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420]"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>

          {nearbyHotels.length > 0 && (
            <div>
              <h3 className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-3">
                {t.destinations.nearbyHotels}
              </h3>
              <div className="space-y-4">
                {nearbyHotels.map((h) => (
                  <HotelCard key={h.id} item={h} />
                ))}
              </div>
            </div>
          )}

          {nearbyRestaurants.length > 0 && (
            <div>
              <h3 className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-3">
                {t.destinations.nearbyRestaurants}
              </h3>
              <div className="space-y-4">
                {nearbyRestaurants.map((r) => (
                  <RestaurantCard key={r.id} item={r} />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      <section className="mt-16 border-t border-[#123B5D]/10 dark:border-white/10 pt-10">
        <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-6">
          {t.destinations.related}
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((d) => (
            <DestinationCard key={d.id} item={d} />
          ))}
        </div>
      </section>
    </div>
  );
}
