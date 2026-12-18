import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';

interface EmblemsBarProps {
  variant?: 'header' | 'footer' | 'surface';
}

/**
 * Adaptive emblems bar (Algerian National Flag, Republic Seal, upright Amazigh Yaz ⵣ)
 * blending directly into dark and light backgrounds with zero white boxes.
 */
export function EmblemsBar({ variant = 'header' }: EmblemsBarProps) {
  const isFooter = variant === 'footer';
  const isSurface = variant === 'surface';
  const [flagErr, setFlagErr] = useState(false);
  const [sealErr, setSealErr] = useState(false);

  return (
    <div
      aria-label="الرموز الوطنية والهوية الجزائرية"
      className="inline-flex items-center gap-2.5 shrink-0"
    >
      {!flagErr && (
        <img
          src={SITE_CONFIG.emblems.flag}
          alt="العلم الوطني الجزائري"
          title="الجمهورية الجزائرية الديمقراطية الشعبية"
          referrerPolicy="no-referrer"
          onError={() => setFlagErr(true)}
          className={
            isFooter
              ? 'h-5 w-7 object-cover rounded-[2px] ring-1 ring-white/20'
              : 'h-4 w-6 object-cover rounded-[2px] ring-1 ring-black/15 dark:ring-white/20'
          }
        />
      )}

      {!sealErr && (
        <img
          src={SITE_CONFIG.emblems.algeriaSeal}
          alt="الشعار الرسمي للجمهورية الجزائرية الديمقراطية الشعبية"
          title="الشعار الرسمي للجمهورية الجزائرية الديمقراطية الشعبية"
          referrerPolicy="no-referrer"
          onError={() => setSealErr(true)}
          className={
            isFooter
              ? 'h-5 w-5 object-contain brightness-110'
              : 'h-4 w-4 object-contain dark:brightness-110'
          }
        />
      )}

      {/* Crisp Upright Native Tifinagh Yaz (ⵣ — U+2D63) — zero white box & zero mirror */}
      <span
        dir="ltr"
        role="img"
        aria-label="رمز ياز الأمازيغي (ⵣ)"
        title="حرف ياز الأمازيغي (ⵣ)"
        style={{
          transform: 'none',
          fontFamily: '"Noto Sans Tifinagh", "Plus Jakarta Sans", sans-serif',
          unicodeBidi: 'isolate',
        }}
        className={`inline-flex items-center justify-center font-bold not-italic leading-none select-none shrink-0 ${
          isFooter ? 'text-lg' : 'text-base'
        } ${
          isSurface
            ? 'text-blue-800 dark:text-sky-300'
            : 'text-sky-300'
        }`}
      >
        ⵣ
      </span>
    </div>
  );
}
