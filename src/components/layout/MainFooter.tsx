import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { slugPath } from '@/src/lib/format';
import type { Locale } from '@/src/types';

export function MainFooter() {
  const { locale, theme, currency, setLocale, toggleTheme, setCurrency } = useTravelStore();
  const t = getMessages(locale);
  const location = useLocation();
  const navigate = useNavigate();

  const switchLocale = (next: Locale) => {
    setLocale(next);
    const segments = location.pathname.split('/').filter(Boolean);
    if (segments.length > 0 && ['uz', 'ru', 'en'].includes(segments[0])) {
      segments[0] = next;
      navigate(`/${segments.join('/')}`);
    } else {
      navigate(`/${next}`);
    }
  };

  return (
    <footer className="border-t border-[#123B5D]/10 dark:border-white/10 bg-[#0B1420] text-[#F5F7FA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to={slugPath(locale, '/')} className="font-display text-2xl font-extrabold tracking-tight text-white">
              Travel<span className="text-[#C8A45D]">Uz</span>
            </Link>
            <p className="text-sm font-medium text-[#DFC48B]">{t.tagline}</p>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.discover}</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/destinations')}>{t.nav.destinations}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/regions')}>{t.nav.regions}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/hotels')}>{t.nav.hotels}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/restaurants')}>{t.nav.restaurants}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/guides')}>{t.nav.guides}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/culture')}>{t.nav.culture}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/adventure')}>{t.nav.adventure}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.plan}</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/tours')}>{t.nav.tours}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/routes')}>{t.nav.routes}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/events')}>{t.nav.events}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/transport')}>{t.nav.transport}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/family')}>{t.nav.family}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/business')}>{t.nav.business}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/rewards')}>{t.nav.rewards}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/live')}>{t.nav.live}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/map')}>{t.nav.map}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/ai-planner')}>{t.nav.aiPlanner}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t.footer.company}</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/about')}>{t.footer.about}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/contact')}>{t.footer.contact}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/faq')}>{t.footer.faq}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/partner')}>{t.nav.partner}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/admin')}>{t.nav.admin}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/privacy')}>{t.footer.privacy}</Link></li>
              <li><Link className="hover:text-[#DFC48B] transition-colors" to={slugPath(locale, '/terms')}>{t.footer.terms}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/55">{t.footer.rights}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2 text-white/70">
              {(['uz', 'ru', 'en'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLocale(code)}
                  className={`uppercase font-semibold transition-colors ${
                    locale === code ? 'text-[#C8A45D]' : 'hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setCurrency(currency === 'UZS' ? 'USD' : 'UZS')}
              className="font-semibold text-white/80 hover:text-[#DFC48B]"
            >
              {currency}
            </button>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 font-semibold text-white/80 hover:text-[#DFC48B]"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5 text-[#C8A45D]" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{theme === 'dark' ? t.common.light : t.common.dark}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
