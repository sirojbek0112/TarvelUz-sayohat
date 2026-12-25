import type { Locale } from '@/src/types';
import { en, type TranslationDict } from './en';
import { uz } from './uz';
import { ru } from './ru';

export const messages: Record<Locale, TranslationDict> = { en, uz, ru };

export function getMessages(locale: Locale): TranslationDict {
  return messages[locale] ?? en;
}

export type { TranslationDict };
