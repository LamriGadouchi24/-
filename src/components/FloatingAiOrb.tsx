import { UI_TRANSLATIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';

interface FloatingAiOrbProps {
  language: LanguageCode;
  onOpen: () => void;
}

/**
 * Futuristic 2050 Floating Pearl AI Assistant Orb (position: fixed)
 * Centered, upright, un-mirrored Unicode Tifinagh Yaz symbol (ⵣ — U+2D63)
 * with adaptive Light/Dark luminous contrast.
 */
export function FloatingAiOrb({ language, onOpen }: FloatingAiOrbProps) {
  const t = UI_TRANSLATIONS[language];

  return (
    <div className="fixed bottom-5 end-5 sm:bottom-6 sm:end-6 z-40 print:hidden group flex items-center gap-2.5">
      {/* Desktop Hover Glass Label */}
      <span
        role="presentation"
        className="hidden md:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold tracking-tight bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-sky-100 border border-sky-300/70 dark:border-sky-500/50 shadow-lg backdrop-blur-md opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 whitespace-nowrap"
      >
        {t.aiAssistantTitle}
      </span>

      <button
        type="button"
        onClick={onOpen}
        title={t.aiAssistantTitle}
        aria-label={t.aiAssistantTitle}
        className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        {/* Outer Ambient Holographic Glow */}
        <span
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-sky-500/35 via-blue-600/25 to-cyan-300/35 dark:from-sky-400/40 dark:via-blue-500/30 dark:to-cyan-300/40 blur-md orb-ambient-pulse"
        />

        {/* Rotating 2050 Holographic Orbital Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full p-[2px] orb-orbital-ring"
        >
          <span className="block w-full h-full rounded-full bg-white/95 dark:bg-slate-950/95" />
        </span>

        {/* Luminous Glassmorphic Pearl Sphere */}
        <span
          aria-hidden="true"
          className="relative w-[calc(100%-4px)] h-[calc(100%-4px)] rounded-full flex items-center justify-center bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-blue-950 dark:to-slate-900 border border-sky-400/50 dark:border-sky-400/60 shadow-[inset_0_2px_6px_rgba(255,255,255,0.9),0_8px_24px_rgba(2,132,199,0.28)] dark:shadow-[inset_0_1px_6px_rgba(56,189,248,0.35),0_8px_28px_rgba(14,165,233,0.42)] overflow-hidden"
        >
          {/* Specular Pearl Highlight */}
          <span className="absolute -top-2.5 -start-2.5 w-8 h-8 rounded-full bg-gradient-to-br from-white/90 to-transparent dark:from-sky-300/25 pointer-events-none" />

          {/* Crisp Upright Native Tifinagh Yaz (ⵣ — U+2D63) — zero flip/mirror */}
          <span
            dir="ltr"
            style={{
              transform: 'none',
              fontFamily: '"Noto Sans Tifinagh", "Plus Jakarta Sans", sans-serif',
              unicodeBidi: 'isolate',
            }}
            className="relative z-10 inline-flex items-center justify-center font-bold not-italic leading-none select-none text-[26px] sm:text-[28px] text-blue-900 dark:text-sky-200 drop-shadow-[0_1px_2px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_0_10px_rgba(56,189,248,0.8)]"
          >
            ⵣ
          </span>
        </span>
      </button>
    </div>
  );
}
