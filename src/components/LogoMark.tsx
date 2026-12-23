import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';

interface LogoMarkProps {
  variant?: 'header' | 'footer';
  language?: LanguageCode;
}

/**
 * Adaptive "مدار برس." (strictly spelled "برس" with no "ي") brand lockup
 * with its signature blue dot and localized tagline underneath.
 * Preserves the exact original visual shell, proportions, typography weight,
 * Light/Dark mode colors, and blue dot accent across all 8 languages.
 */
export function LogoMark({ variant = 'header', language = 'ar' }: LogoMarkProps) {
  const isFooter = variant === 'footer';
  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.ar;
  const dir =
    LANGUAGE_OPTIONS.find((item) => item.code === language)?.dir || 'rtl';

  // Strip trailing period so the signature blue dot renders identically in every language
  const brandWord = t.siteName.replace(/\.+$/, '').trim();

  return (
    <div
      dir={dir}
      className="inline-flex flex-col items-start shrink-0 select-none leading-none"
      aria-label={`${brandWord}. — ${t.tagline}`}
    >
      <div
        className={`font-editorial font-extrabold tracking-tight flex items-baseline ${
          isFooter
            ? 'text-2xl sm:text-3xl text-white'
            : 'text-xl sm:text-2xl text-slate-950 dark:text-white'
        }`}
      >
        <span>{brandWord}</span>
        <span className="text-sky-600 dark:text-sky-400 ms-0.5">.</span>
      </div>
      <span
        className={`mt-1 font-medium tracking-normal whitespace-nowrap ${
          isFooter
            ? 'text-[11px] sm:text-xs text-slate-300'
            : 'text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300'
        }`}
      >
        {t.tagline}
      </span>
    </div>
  );
}
