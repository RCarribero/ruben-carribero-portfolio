import es from './es.json';
import en from './en.json';

const translations = { es, en } as const;

export type Locale = keyof typeof translations;
export type Translations = typeof translations.es;

export function getTranslations(locale: Locale): Translations {
  return translations[locale] || translations.es;
}

function getNestedValue(obj: Record<string, unknown>, key: string): unknown {
  const keys = key.split('.');
  let result: unknown = obj;

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = (result as Record<string, unknown>)[k];
    } else {
      return undefined;
    }
  }

  return result;
}

export function t(
  locale: Locale,
  key: string,
  vars: Record<string, string | number> = {}
): string {
  const trans = getTranslations(locale) as Record<string, unknown>;
  const value = getNestedValue(trans, key);

  if (typeof value !== 'string') {
    return key;
  }

  return Object.entries(vars).reduce(
    (acc, [varKey, varValue]) => acc.replaceAll(`{${varKey}}`, String(varValue)),
    value
  );
}

export function getRaw<T = unknown>(locale: Locale, key: string): T | undefined {
  const trans = getTranslations(locale) as Record<string, unknown>;
  return getNestedValue(trans, key) as T | undefined;
}

export const defaultLocale: Locale = 'es';
export const locales: Locale[] = ['es', 'en'];
