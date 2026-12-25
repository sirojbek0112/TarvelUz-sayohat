import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Copy, ChevronDown } from 'lucide-react';
import { BLOG_ARTICLES } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatShortDate, getText, slugPath } from '@/src/lib/format';
import { SafeImage } from '@/src/components/shared/SafeImage';
import { ArticleCard } from '@/src/components/shared/Cards';

export function BlogPage() {
  const { locale } = useTravelStore();
  const t = getMessages(locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
          {t.home.blogTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.home.blogSub}</p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {BLOG_ARTICLES.map((art) => <ArticleCard key={art.id} item={art} />)}
      </div>
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const { locale, pushToast } = useTravelStore();
  const t = getMessages(locale);
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) ?? BLOG_ARTICLES[0];

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    pushToast(t.common.copied, 'success');
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link to={slugPath(locale, '/blog')} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B] hover:underline">
        <ArrowLeft className="h-4 w-4" /><span>{t.nav.blog}</span>
      </Link>
      <div className="mt-5 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
        {getText(article.category, locale)} · {formatShortDate(article.publishedAt, locale)} · {article.readTimeMinutes} {t.common.minRead} · {article.author}
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
        {getText(article.title, locale)}
      </h1>
      <div className="mt-6 aspect-[16/9] overflow-hidden rounded-lg">
        <SafeImage src={article.image} alt={getText(article.title, locale)} className="h-full w-full object-cover" />
      </div>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-[#172B3A]/85 dark:text-[#F5F7FA]/85">
        <p className="font-medium">{getText(article.excerpt, locale)}</p>
        {article.content.map((p, i) => (
          <p key={i}>{getText(p, locale)}</p>
        ))}
      </div>
      <div className="mt-10 border-t border-[#123B5D]/10 dark:border-white/10 pt-6">
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm font-medium"
        >
          <Copy className="h-4 w-4" /><span>{t.common.copyLink}</span>
        </button>
      </div>
    </article>
  );
}

export function InfoPage({ kind }: { kind: 'about' | 'contact' | 'faq' | 'privacy' | 'terms' }) {
  const { locale, pushToast } = useTravelStore();
  const t = getMessages(locale);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'How far in advance should I book Afrosiyob rail tickets?',
      a: 'During April–May and September–October, booking 30 to 45 days ahead gives the best selection of morning departures between Tashkent, Samarkand, and Bukhara.',
    },
    {
      q: 'Is payment on TravelUz real in this build?',
      a: 'No. Checkout and authentication operate in demonstration mode with clear labeling. Real payment processing requires server-side payment gateway integration (Payme, Click, Stripe).',
    },
    {
      q: 'Which languages are supported?',
      a: 'The entire TravelUz interface switches seamlessly between Uzbek (uz), Russian (ru), and English (en) via the navigation drawer and footer.',
    },
  ];

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) return;
    setSent(true);
    pushToast('Message recorded (demo form).', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  if (kind === 'contact') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">{t.footer.contact}</h1>
        <p className="mt-2 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">Tashkent, Uzbekistan · support@traveluz.demo</p>
        <form onSubmit={handleContact} className="mt-8 space-y-4 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/60 dark:bg-[#142235] p-6">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.booking.fullName} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-4 py-2.5 text-sm" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.booking.email} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-4 py-2.5 text-sm" />
          <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-4 py-2.5 text-sm" />
          <button type="submit" className="rounded-md bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
            {t.common.submit}
          </button>
          {sent && <p className="text-xs font-medium text-[#123B5D] dark:text-[#DFC48B]">Thank you — your message was logged in demo mode.</p>}
        </form>
      </div>
    );
  }

  if (kind === 'faq') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">{t.footer.faq}</h1>
        <div className="mt-8 divide-y divide-[#123B5D]/10 dark:divide-white/10 border-t border-b border-[#123B5D]/10 dark:border-white/10">
          {faqs.map((f, i) => (
            <div key={i} className="py-4">
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between text-left font-semibold text-sm text-[#123B5D] dark:text-[#F5F7FA]">
                <span>{f.q}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && <p className="mt-2.5 text-sm leading-relaxed text-[#172B3A]/75 dark:text-[#F5F7FA]/75">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const title =
    kind === 'about' ? t.footer.about : kind === 'privacy' ? t.footer.privacy : t.footer.terms;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-5">
      <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">{title}</h1>
      <p className="text-base leading-relaxed text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
        {t.footer.description}
      </p>
      <p className="text-sm leading-relaxed text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
        TravelUz is structured as a modular tourism ecosystem demonstrating multilingual discovery, hospitality reservations, AI-powered itinerary planning via server-side Gemini integration, interactive Leaflet mapping, traveler community feeds, partner operations, and administrative governance.
      </p>
    </div>
  );
}
