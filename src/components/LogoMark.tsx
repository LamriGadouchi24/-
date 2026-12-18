import { SITE_CONFIG } from '../config/site';

interface LogoMarkProps {
  variant?: 'header' | 'footer';
}

/**
 * Adaptive "مدار برس." (strictly spelled "برس" with no "ي") brand lockup
 * with its signature blue dot and exact Arabic tagline underneath,
 * blending transparently in Light, Sepia, and Dark modes with zero white boxes.
 */
export function LogoMark({ variant = 'header' }: LogoMarkProps) {
  const isFooter = variant === 'footer';

  return (
    <div
      dir="rtl"
      className="inline-flex flex-col items-start shrink-0 select-none leading-none"
      aria-label={`${SITE_CONFIG.title} — ${SITE_CONFIG.tagline}`}
    >
      <div
        className={`font-editorial font-extrabold tracking-tight flex items-baseline ${
          isFooter
            ? 'text-2xl sm:text-3xl text-white'
            : 'text-xl sm:text-2xl text-slate-950 dark:text-white'
        }`}
      >
        <span>مدار برس</span>
        <span className="text-sky-600 dark:text-sky-400 ms-0.5">.</span>
      </div>
      <span
        className={`mt-1 font-medium tracking-normal whitespace-nowrap ${
          isFooter
            ? 'text-[11px] sm:text-xs text-slate-300'
            : 'text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300'
        }`}
      >
        {SITE_CONFIG.tagline}
      </span>
    </div>
  );
}
