import type { Locale, LocalizedText } from '@/src/types';

export const UZS_PER_USD = 12800;

export function getText(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}

export function formatMoney(amountUzs: number, locale: Locale, currency: 'UZS' | 'USD'): string {
  const numLocale = locale === 'ru' ? 'ru-RU' : locale === 'uz' ? 'uz-UZ' : 'en-US';
  if (currency === 'USD') {
    const usd = amountUzs / UZS_PER_USD;
    return `$${new Intl.NumberFormat(numLocale, {
      maximumFractionDigits: usd >= 100 ? 0 : 0,
    }).format(Math.round(usd))}`;
  }
  const formatted = new Intl.NumberFormat(numLocale, {
    maximumFractionDigits: 0,
  }).format(Math.round(amountUzs));
  return `${formatted} UZS`;
}

export function formatNumber(value: number, locale: Locale): string {
  const numLocale = locale === 'ru' ? 'ru-RU' : locale === 'uz' ? 'uz-UZ' : 'en-US';
  return new Intl.NumberFormat(numLocale).format(value);
}

export function formatShortDate(isoDate: string, locale: Locale): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  const dateLocale = locale === 'ru' ? 'ru-RU' : locale === 'uz' ? 'uz-Latn-UZ' : 'en-US';
  try {
    return new Intl.DateTimeFormat(dateLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  }
}

export function slugPath(locale: Locale, subPath: string): string {
  const cleaned = subPath.startsWith('/') ? subPath : `/${subPath}`;
  return `/${locale}${cleaned === '/' ? '' : cleaned}`;
}
