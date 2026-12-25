import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  CloudSun,
  Copy,
  Info,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BUSINESS_VENUES,
  EVENTS,
  FAMILY_RECOMMENDATIONS,
  LIVE_ADVISORIES,
  REWARD_OFFERS,
} from '@/src/data/ecosystemData';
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
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import { Reveal, StaggerGrid, StaggerItem } from '@/src/components/motion/MotionPrimitives';

export function FamilyPage() {
  const { locale } = useTravelStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'Oilaviy sayohat' : locale === 'ru' ? 'Семейные путешествия' : 'Multi-Generational Journeys'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Oila bilan O‘zbekiston' : locale === 'ru' ? 'Узбекистан с семьей' : 'Family Travel Guide'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'Bolalar va kattalar uchun qulay yo‘nalishlar, tezyurar poyezd tavsiyalari va xavfsiz tabiat maskanlari.'
              : locale === 'ru'
              ? 'Удобные маршруты для детей и взрослых, скоростные поезда и спокойный отдых на природе.'
              : 'Relaxed pacing, stroller-friendly avenues, hands-on craft workshops, and scenic Afrosiyob rail journeys designed for travelers of every age.'}
          </p>
        </div>
      </Reveal>

      <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-3">
        {FAMILY_RECOMMENDATIONS.map((item) => (
          <StaggerItem key={item.id}>
            <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235]">
              <div className="aspect-[16/10] overflow-hidden bg-[#0B1420]">
                <SafeImage src={item.image} alt={getText(item.title, locale)} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-xs font-semibold text-[#C8A45D]">
                  {getText(item.city, locale)} · {getText(item.ageGroup, locale)}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                  {getText(item.title, locale)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
                  {getText(item.summary, locale)}
                </p>
                <div className="mt-4 rounded-md bg-[#F3F5F7] dark:bg-[#0B1420] p-3 text-xs text-[#172B3A]/75 dark:text-[#F5F7FA]/75">
                  <strong className="text-[#123B5D] dark:text-[#DFC48B]">
                    {locale === 'uz' ? 'Maslahat:' : locale === 'ru' ? 'Совет:' : 'Tip:'}
                  </strong>{' '}
                  {getText(item.tip, locale)}
                </div>
                <Link
                  to={slugPath(locale, item.href)}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:text-[#C8A45D]"
                >
                  <span>{locale === 'uz' ? 'Batafsil ko‘rish' : locale === 'ru' ? 'Открыть место' : 'Explore recommendation'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <div className="rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-[#123B5D] p-8 text-white sm:flex sm:items-center sm:justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC48B]">
            <Users className="h-4 w-4" />
            <span>{locale === 'uz' ? 'AI Yordamchi' : locale === 'ru' ? 'ИИ-планировщик' : 'Custom Family Itinerary'}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold">
            {locale === 'uz'
              ? 'Oilangiz uchun maxsus kunlik reja tuzing'
              : locale === 'ru'
              ? 'Создайте спокойный маршрут для вашей семьи'
              : 'Tailor a relaxed family route with our AI Planner'}
          </h3>
        </div>
        <Link
          to={slugPath(locale, '/ai-planner')}
          className="mt-4 sm:mt-0 inline-flex items-center gap-2 rounded-md bg-[#C8A45D] px-5 py-3 text-sm font-semibold text-[#0B1420] hover:bg-[#DFC48B] whitespace-nowrap"
        >
          <Sparkles className="h-4 w-4" />
          <span>{locale === 'uz' ? 'AI Rejalashtiruvchi' : locale === 'ru' ? 'Открыть ИИ-план' : 'Plan Family Trip'}</span>
        </Link>
      </div>
    </div>
  );
}

export function BusinessPage() {
  const { locale, pushToast } = useTravelStore();
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [delegates, setDelegates] = useState('40');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!org.trim() || !email.trim()) return;
    pushToast(
      locale === 'uz'
        ? 'So‘rov yuborildi (demo tasdiq).'
        : locale === 'ru'
        ? 'Запрос отправлен (демо-подтверждение).'
        : 'Corporate inquiry recorded (demo confirmation).',
      'success',
    );
    setOrg('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'MICE va korporativ sayohat' : locale === 'ru' ? 'MICE и деловой туризм' : 'MICE & Executive Retreats'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Biznes va konferensiyalar' : locale === 'ru' ? 'Бизнес-поездки и форумы' : 'Business & Corporate Events'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'Toshkent va Samarqandda xalqaro sammitlar, jamoaviy uchrashuvlar va delegatsiyalar uchun konferens-zallar hamda VIP xizmatlar.'
              : locale === 'ru'
              ? 'Конференц-залы, сопровождение делегаций и корпоративные программы в Ташкенте и Самарканде.'
              : 'Curated executive venues, translation-ready conference halls, and delegation logistics across Tashkent and Samarkand.'}
          </p>
        </div>
      </Reveal>

      <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {BUSINESS_VENUES.map((v) => (
          <StaggerItem key={v.id}>
            <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235]">
              <div className="aspect-[16/9] overflow-hidden bg-[#0B1420]">
                <SafeImage src={v.image} alt={v.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#C8A45D] font-semibold">
                  <span>{getText(v.category, locale)}</span>
                  <span className="tabular-nums">{v.capacity} guests · {v.spacesCount} halls</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{v.name}</h2>
                <p className="text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
                  {getText(v.description, locale)}
                </p>
                <div className="pt-2 text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  {v.amenities.map((a) => getText(a, locale)).join(' · ')}
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-8 space-y-5"
      >
        <div className="flex items-center gap-2 text-[#123B5D] dark:text-[#DFC48B]">
          <Briefcase className="h-5 w-5" />
          <h2 className="font-display text-2xl font-bold">
            {locale === 'uz' ? 'Korporativ so‘rov yuborish (demo)' : locale === 'ru' ? 'Запрос предложения (демо)' : 'Request Event Proposal (Demo)'}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            required
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder={locale === 'uz' ? 'Kompaniya nomi' : locale === 'ru' ? 'Название компании' : 'Organization name'}
            className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={locale === 'uz' ? 'Ishchi email' : locale === 'ru' ? 'Рабочий email' : 'Work email'}
            className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3.5 py-2.5 text-sm"
          />
          <input
            type="number"
            min={5}
            value={delegates}
            onChange={(e) => setDelegates(e.target.value)}
            placeholder={locale === 'uz' ? 'Ishtirokchilar soni' : locale === 'ru' ? 'Кол-во гостей' : 'Estimated attendees'}
            className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3.5 py-2.5 text-sm tabular-nums"
          />
        </div>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={locale === 'uz' ? 'Sana, shahar va talablar...' : locale === 'ru' ? 'Даты, город и пожелания...' : 'Preferred city, dates, and event goals...'}
          className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="rounded-md bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
        >
          {locale === 'uz' ? 'So‘rov yuborish' : locale === 'ru' ? 'Отправить запрос' : 'Submit Demo Inquiry'}
        </button>
      </form>
    </div>
  );
}

export function RewardsPage() {
  const { locale, rewardPoints, redeemedOffers, redeemOffer, pushToast } = useTravelStore();
  const referralCode = 'SILKROAD-UZ-2026';

  const copyReferral = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      pushToast(
        locale === 'uz' ? 'Kod nusxalandi' : locale === 'ru' ? 'Код скопирован' : 'Referral code copied',
        'success',
      );
    } catch {
      pushToast(referralCode, 'info');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <Reveal>
        <div className="rounded-xl bg-[#0B1420] p-8 sm:p-10 text-white border border-white/10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC48B]">
              <Award className="h-4 w-4" />
              <span>{locale === 'uz' ? 'Sodiqlik dasturi · Demo' : locale === 'ru' ? 'Программа лояльности · Демо' : 'Silk Road Loyalty · Demo Mode'}</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
              {locale === 'uz' ? 'TravelUz Bonuslar' : locale === 'ru' ? 'Бонусы TravelUz' : 'TravelUz Rewards'}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/75">
              {locale === 'uz'
                ? 'Bu bo‘lim sodiqlik ballari mexanikasini namoyish etadi. Ballar faqat brauzerda mahalliy saqlanadi.'
                : locale === 'ru'
                ? 'Демонстрация бонусной системы. Баллы сохраняются локально в браузере.'
                : 'Simulated loyalty balance illustrating how travelers redeem partner dining, guide, and stay privileges. Stored locally in your browser.'}
            </p>
          </div>
          <div className="rounded-lg border border-[#C8A45D]/40 bg-white/5 px-6 py-4 text-center shrink-0">
            <div className="text-xs text-[#DFC48B]">
              {locale === 'uz' ? 'Joriy balans' : locale === 'ru' ? 'Ваш баланс' : 'Available balance'}
            </div>
            <div className="mt-1 tabular-nums font-display text-4xl font-extrabold text-white">
              {rewardPoints.toLocaleString('en-US')}
            </div>
            <div className="text-[11px] text-white/60">pts · Explorer Tier</div>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {REWARD_OFFERS.map((offer) => {
          const redeemed = redeemedOffers.includes(offer.id);
          const canAfford = rewardPoints >= offer.pointsCost;
          return (
            <div key={offer.id} className="flex flex-col rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#C8A45D]">{getText(offer.category, locale)}</span>
                <span className="tabular-nums text-[#123B5D] dark:text-[#DFC48B]">{offer.pointsCost} pts</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                {getText(offer.title, locale)}
              </h2>
              <p className="mt-2 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
                {getText(offer.description, locale)}
              </p>
              <button
                type="button"
                disabled={redeemed || !canAfford}
                onClick={() => {
                  const ok = redeemOffer(offer.id, offer.pointsCost);
                  if (ok) {
                    pushToast(
                      locale === 'uz' ? 'Taklif faollashtirildi (demo)' : locale === 'ru' ? 'Купон активирован (демо)' : 'Demo reward redeemed locally!',
                      'success',
                    );
                  }
                }}
                className={`mt-auto pt-3 inline-flex w-full items-center justify-center gap-2 rounded-md py-2.5 text-sm font-semibold transition-colors ${
                  redeemed
                    ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 cursor-default mt-6'
                    : canAfford
                    ? 'bg-[#123B5D] text-white hover:bg-[#123B5D]/90 dark:bg-[#C8A45D] dark:text-[#0B1420] mt-6'
                    : 'bg-[#F3F5F7] dark:bg-white/10 text-[#172B3A]/45 dark:text-white/40 cursor-not-allowed mt-6'
                }`}
              >
                {redeemed ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{locale === 'uz' ? 'Olingan' : locale === 'ru' ? 'Активировано' : 'Redeemed (Demo)'}</span>
                  </>
                ) : (
                  <span>
                    {canAfford
                      ? locale === 'uz' ? 'Almashtirish' : locale === 'ru' ? 'Обменять баллы' : 'Redeem reward'
                      : locale === 'uz' ? 'Ball yetarli emas' : locale === 'ru' ? 'Недостаточно баллов' : 'Need more points'}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
            {locale === 'uz' ? 'Do‘stingizni taklif qiling (demo kod)' : locale === 'ru' ? 'Пригласите друга (демо-код)' : 'Share Referral Code (Demo)'}
          </h3>
          <p className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65 mt-1">
            {locale === 'uz' ? 'Namuna referral kodi — tashqi server ulanmagan.' : locale === 'ru' ? 'Образец реферального кода.' : 'Copy this sample invite code for sharing.'}
          </p>
        </div>
        <button
          type="button"
          onClick={copyReferral}
          className="inline-flex items-center gap-2 rounded-md border border-[#C8A45D] bg-white dark:bg-[#0B1420] px-4 py-2.5 font-mono text-sm font-semibold text-[#123B5D] dark:text-[#DFC48B]"
        >
          <span>{referralCode}</span>
          <Copy className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function LiveInfoPage() {
  const { locale } = useTravelStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <Reveal>
        <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            {locale === 'uz' ? 'Ma’lumotnoma · Namuna ma’lumotlar' : locale === 'ru' ? 'Справочная сводка · Образец' : 'Reference Advisory Board · Sample Data'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-5xl">
            {locale === 'uz' ? 'Sayohat eslatmalari va iqlim' : locale === 'ru' ? 'Сводка для путешественников' : 'Travel Advisories & Climate Reference'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
            {locale === 'uz'
              ? 'Bu sahifada real-vaqt kameralar yoki tirbandlik ko‘rsatkichlari emas, balki mavsumiy namunaviy tavsiyalar keltirilgan.'
              : locale === 'ru'
              ? 'Страница содержит сезонные справочные заметки и ориентиры климата (живые датчики и камеры не подключены).'
              : 'Important: Live webcams, traffic sensors, and real-time weather feeds are not connected. The figures below are seasonal editorial reference samples for trip planning.'}
          </p>
        </div>
      </Reveal>

      <div className="space-y-4">
        {LIVE_ADVISORIES.map((adv) => (
          <div
            key={adv.id}
            className="flex flex-col gap-3 rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-[#C8A45D] mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-[#C8A45D] uppercase tracking-wider">
                  {getText(adv.region, locale)} · {adv.status}
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                  {getText(adv.title, locale)}
                </h2>
                <p className="mt-1 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75 leading-relaxed">
                  {getText(adv.detail, locale)}
                </p>
              </div>
            </div>
            <span className="text-xs text-[#172B3A]/55 dark:text-white/50 whitespace-nowrap shrink-0">
              {adv.sourceLabel}
            </span>
          </div>
        ))}
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-5">
          {locale === 'uz' ? 'Hududlar bo‘yicha namunaviy ob-havo' : locale === 'ru' ? 'Пример климата по регионам' : 'Regional Climate Samples'}
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REGIONS.map((reg) => (
            <Link
              key={reg.id}
              to={slugPath(locale, `/regions/${reg.slug}`)}
              className="rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5 transition-colors hover:border-[#C8A45D]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-[#123B5D] dark:text-[#F5F7FA]">{getText(reg.name, locale)}</span>
                <CloudSun className="h-5 w-5 text-[#C8A45D]" />
              </div>
              <div className="mt-3 tabular-nums font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#DFC48B]">
                {reg.weatherSample.tempC}°C
              </div>
              <div className="mt-1 text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                {getText(reg.weatherSample.condition, locale)}
              </div>
              <div className="mt-2 text-[11px] text-[#172B3A]/50 dark:text-white/45">
                {getText(reg.bestSeason, locale)}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SearchPage() {
  const { locale } = useTravelStore();
  const [params, setParams] = useSearchParams();
  const initialQ = params.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState('all');

  const allItems = useMemo(
    () => [
      ...DESTINATIONS.map((d) => ({
        id: d.id,
        kind: 'destinations',
        kindLabel: 'Destination',
        title: getText(d.name, locale),
        subtitle: getText(d.city, locale),
        to: slugPath(locale, `/destinations/${d.slug}`),
      })),
      ...REGIONS.map((r) => ({
        id: r.id,
        kind: 'regions',
        kindLabel: 'Region',
        title: getText(r.name, locale),
        subtitle: getText(r.tagline, locale),
        to: slugPath(locale, `/regions/${r.slug}`),
      })),
      ...HOTELS.map((h) => ({
        id: h.id,
        kind: 'hotels',
        kindLabel: 'Hotel',
        title: h.name,
        subtitle: `${getText(h.city, locale)} · ${h.stars}★`,
        to: slugPath(locale, `/hotels/${h.slug}`),
      })),
      ...RESTAURANTS.map((r) => ({
        id: r.id,
        kind: 'restaurants',
        kindLabel: 'Restaurant',
        title: r.name,
        subtitle: getText(r.cuisine, locale),
        to: slugPath(locale, `/restaurants/${r.slug}`),
      })),
      ...TOURS.map((tr) => ({
        id: tr.id,
        kind: 'tours',
        kindLabel: 'Tour',
        title: getText(tr.title, locale),
        subtitle: `${tr.durationDays} days`,
        to: slugPath(locale, `/tours/${tr.slug}`),
      })),
      ...GUIDES.map((g) => ({
        id: g.id,
        kind: 'guides',
        kindLabel: 'Guide',
        title: g.name,
        subtitle: `${getText(g.city, locale)} · ${g.languages.join(', ')}`,
        to: slugPath(locale, `/guides/${g.slug}`),
      })),
      ...EVENTS.map((ev) => ({
        id: ev.id,
        kind: 'events',
        kindLabel: 'Event',
        title: getText(ev.title, locale),
        subtitle: `${getText(ev.city, locale)} · ${getText(ev.dateLabel, locale)}`,
        to: slugPath(locale, `/events/${ev.slug}`),
      })),
      ...TRAVEL_ROUTES.map((rt) => ({
        id: rt.id,
        kind: 'routes',
        kindLabel: 'Route',
        title: getText(rt.title, locale),
        subtitle: `${rt.durationDays} days`,
        to: slugPath(locale, `/routes/${rt.slug}`),
      })),
      ...BLOG_ARTICLES.map((b) => ({
        id: b.id,
        kind: 'blog',
        kindLabel: 'Journal',
        title: getText(b.title, locale),
        subtitle: b.author,
        to: slugPath(locale, `/blog/${b.slug}`),
      })),
    ],
    [locale],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (category !== 'all' && item.kind !== category) return false;
      if (!q) return true;
      return `${item.title} ${item.subtitle} ${item.kindLabel}`.toLowerCase().includes(q);
    });
  }, [allItems, query, category]);

  const categories = ['all', 'destinations', 'regions', 'hotels', 'restaurants', 'tours', 'guides', 'events', 'routes', 'blog'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setParams(query.trim() ? { q: query.trim() } : {});
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {locale === 'uz' ? 'Global qidiruv' : locale === 'ru' ? 'Глобальный поиск' : 'Global Search'}
        </h1>
        <form onSubmit={handleSubmit} className="mt-5 flex gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8A45D]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Samarkand, Bukhara, Afrosiyob, Plov, Guide..."
              className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] py-3 pl-10 pr-4 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-md bg-[#123B5D] px-6 py-3 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
          >
            {locale === 'uz' ? 'Qidirish' : locale === 'ru' ? 'Найти' : 'Search'}
          </button>
        </form>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
              category === cat
                ? 'border-[#123B5D] bg-[#123B5D] text-white dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#0B1420]'
                : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60 tabular-nums">
        {results.length} {locale === 'uz' ? 'natija topildi' : locale === 'ru' ? 'результатов' : 'results found'}
      </div>

      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#123B5D]/20 dark:border-white/20 p-12 text-center text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
          {locale === 'uz' ? 'Hech narsa topilmadi.' : locale === 'ru' ? 'Ничего не найдено.' : 'No results match your query. Try another destination or clear the category filter.'}
        </div>
      ) : (
        <div className="divide-y divide-[#123B5D]/10 dark:divide-white/10 rounded-xl border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235]">
          {results.map((item) => (
            <Link
              key={`${item.kind}-${item.id}`}
              to={item.to}
              className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#F3F5F7]/70 dark:hover:bg-[#0B1420]/60"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C8A45D]">
                  {item.kindLabel}
                </div>
                <div className="truncate font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                  {item.title}
                </div>
                <div className="truncate text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  {item.subtitle}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#C8A45D]" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
