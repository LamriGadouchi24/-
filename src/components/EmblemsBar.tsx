import { SITE_CONFIG } from '../config/site';

interface EmblemsBarProps {
  variant?: 'header' | 'footer';
}

/**
 * Adaptive emblems bar (Algerian National Flag, Republic Seal, Amazigh Yaz ⵣ)
 * blending directly into dark and light backgrounds with zero white boxes.
 */
export function EmblemsBar({ variant = 'header' }: EmblemsBarProps) {
  const isFooter = variant === 'footer';

  return (
    <div
      aria-label="الرموز الوطنية والهوية الجزائرية"
      className="inline-flex items-center gap-2.5 shrink-0"
    >
      <img
        src={SITE_CONFIG.emblems.flag}
        alt="العلم الوطني الجزائري"
        title="الجمهورية الجزائرية الديمقراطية الشعبية"
        referrerPolicy="no-referrer"
        className={
          isFooter
            ? 'h-5 w-7 object-cover rounded-[2px] ring-1 ring-white/20'
            : 'h-4 w-6 object-cover rounded-[2px] ring-1 ring-black/15 dark:ring-white/20'
        }
      />

      <img
        src={SITE_CONFIG.emblems.algeriaSeal}
        alt="الشعار الرسمي للجمهورية الجزائرية الديمقراطية الشعبية"
        title="الشعار الرسمي للجمهورية الجزائرية الديمقراطية الشعبية"
        referrerPolicy="no-referrer"
        className={
          isFooter
            ? 'h-5 w-5 object-contain brightness-110'
            : 'h-4 w-4 object-contain dark:brightness-110'
        }
      />

      <img
        src={SITE_CONFIG.emblems.amazighYaz}
        alt="رمز ياز الأمازيغي (ⵣ)"
        title="حرف ياز الأمازيغي (ⵣ)"
        referrerPolicy="no-referrer"
        className={
          isFooter
            ? 'h-4 w-4 object-contain brightness-0 invert opacity-95'
            : 'h-3.5 w-3.5 object-contain brightness-0 dark:invert opacity-90'
        }
      />
    </div>
  );
}
