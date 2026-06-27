import { describe, it, expect } from 'vitest';
import { t, getTranslations, getRaw, defaultLocale, locales } from '../src/i18n/ui';
import es from '../src/i18n/es.json';
import en from '../src/i18n/en.json';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('i18n', () => {
  describe('translations load', () => {
    it('es.json has expected keys (happy path)', () => {
      expect(es.common.siteName).toBe('Rubén Carribero');
      expect(es.nav.home).toBe('Inicio');
    });

    it('en.json has expected keys (happy path)', () => {
      expect(en.common.siteName).toBe('Rubén Carribero');
      expect(en.nav.home).toBe('Home');
    });

    it('returns key for missing translation (error case)', () => {
      const result = t('es', 'nonexistent.key');
      expect(result).toBe('nonexistent.key');
    });

    it('handles empty key (edge case)', () => {
      const result = t('es', '');
      expect(result).toBe('');
    });
  });

  describe('t() helper', () => {
    it('resolves dot-notation for es (happy path)', () => {
      expect(t('es', 'common.siteName')).toBe('Rubén Carribero');
      expect(t('es', 'nav.home')).toBe('Inicio');
    });

    it('resolves dot-notation for en (happy path)', () => {
      expect(t('en', 'common.siteName')).toBe('Rubén Carribero');
      expect(t('en', 'nav.home')).toBe('Home');
    });

    it('falls back to es translation for invalid locale (error case)', () => {
      // @ts-expect-error testing invalid locale
      expect(t('fr', 'common.siteName')).toBe('Rubén Carribero');
    });

    it('falls back to key for missing nested key (error case)', () => {
      expect(t('es', 'nav.nonexistent')).toBe('nav.nonexistent');
    });

    it('handles deeply nested missing key gracefully (edge case)', () => {
      expect(t('es', 'a.b.c.d')).toBe('a.b.c.d');
    });
  });

  describe('getTranslations', () => {
    it('returns es translations by default when locale missing (error case)', () => {
      // @ts-expect-error testing invalid locale
      const trans = getTranslations('invalid');
      expect(trans.common.siteName).toBe('Rubén Carribero');
    });
  });

  describe('locale constants', () => {
    it('defaultLocale is es', () => {
      expect(defaultLocale).toBe('es');
    });

    it('locales contains es and en', () => {
      expect(locales).toContain('es');
      expect(locales).toContain('en');
      expect(locales).toHaveLength(2);
    });
  });

  describe('interpolation', () => {
    it('replaces {year} variable (happy path)', () => {
      const result = t('es', 'footer.rights', { year: 2026 });
      expect(result).toContain('2026');
    });

    it('returns string without variables unchanged (happy path)', () => {
      expect(t('es', 'common.siteName')).toBe('Rubén Carribero');
    });
  });

  describe('getRaw', () => {
    it('returns raw array for about.values (happy path)', () => {
      const values = getRaw<Array<{ title: string; text: string }>>('es', 'about.values');
      expect(Array.isArray(values)).toBe(true);
      expect(values?.[0]).toHaveProperty('title');
      expect(values?.[0]).toHaveProperty('text');
    });

    it('returns undefined for missing key (error case)', () => {
      const result = getRaw('es', 'nonexistent.key');
      expect(result).toBeUndefined();
    });
  });
});

describe('build output', () => {
  const distEs = resolve(process.cwd(), 'dist/es/index.html');
  const distEn = resolve(process.cwd(), 'dist/en/index.html');

  it('dist/es/index.html exists (happy path)', () => {
    expect(existsSync(distEs)).toBe(true);
  });

  it('dist/en/index.html exists (happy path)', () => {
    expect(existsSync(distEn)).toBe(true);
  });

  it('dist/es/index.html does NOT contain raw /src/styles/global.css link (critical)', () => {
    if (!existsSync(distEs)) {
      throw new Error('dist/es/index.html does not exist; run pnpm build first');
    }
    const content = readFileSync(distEs, 'utf-8');
    expect(content).not.toContain('/src/styles/global.css');
  });

  it('dist/en/index.html does NOT contain raw /src/styles/global.css link (critical)', () => {
    if (!existsSync(distEn)) {
      throw new Error('dist/en/index.html does not exist; run pnpm build first');
    }
    const content = readFileSync(distEn, 'utf-8');
    expect(content).not.toContain('/src/styles/global.css');
  });
});
