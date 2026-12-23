import { useEffect, useMemo, useState } from 'react';
import { Calendar, MoonStar } from 'lucide-react';
import { LanguageCode } from '../types/news';
import {
  getMsUntilNextUpdate,
  getTripleCalendarSnapshot,
} from '../utils/tripleCalendar';

interface TripleCalendarBarProps {
  language: LanguageCode;
}

export function TripleCalendarBar({ language }: TripleCalendarBarProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    let timerId: number | undefined;

    const scheduleNext = () => {
      const current = new Date();
      const delay = getMsUntilNextUpdate(current);
      timerId = window.setTimeout(() => {
        setNow(new Date());
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        setNow(new Date());
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const snapshot = useMemo(
    () => getTripleCalendarSnapshot(now, language),
    [now, language]
  );

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1 flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] sm:text-[11px] leading-tight">
        {/* Gregorian Calendar */}
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Calendar className="w-3 h-3 text-blue-700 dark:text-sky-400 shrink-0" />
          <span className="font-bold text-blue-800 dark:text-sky-400">
            {snapshot.gregorian.label}:
          </span>
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {snapshot.gregorian.value}
          </span>
        </span>

        <span
          aria-hidden="true"
          className="hidden lg:inline text-slate-300 dark:text-slate-700 select-none"
        >
          |
        </span>

        {/* Hijri Calendar with Classical Pre-Islamic Arabic Weekday Name */}
        <span
          className="inline-flex items-center gap-1.5 whitespace-nowrap"
          title={snapshot.hijri.tooltip}
        >
          <MoonStar className="w-3 h-3 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <span className="font-bold text-emerald-800 dark:text-emerald-400">
            {snapshot.hijri.label}:
          </span>
          {snapshot.hijri.weekday && (
            <span className="font-bold text-emerald-700 dark:text-emerald-300 underline decoration-dotted decoration-emerald-500/50 underline-offset-2 cursor-help">
              {snapshot.hijri.weekday}
            </span>
          )}
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {snapshot.hijri.value}
          </span>
        </span>

        <span
          aria-hidden="true"
          className="hidden lg:inline text-slate-300 dark:text-slate-700 select-none"
        >
          |
        </span>

        {/* Amazigh (Yennayer) Calendar with Authentic Amazigh Weekday Name */}
        <span
          className="inline-flex items-center gap-1.5 whitespace-nowrap"
          title={snapshot.amazigh.tooltip}
        >
          <span
            dir="ltr"
            style={{ transform: 'none', unicodeBidi: 'isolate' }}
            className="text-[12px] leading-none font-bold text-amber-600 dark:text-amber-400 shrink-0"
            aria-hidden="true"
          >
            ⵣ
          </span>
          <span className="font-bold text-amber-700 dark:text-amber-400">
            {snapshot.amazigh.label}:
          </span>
          {snapshot.amazigh.weekday && (
            <span className="font-bold text-amber-800 dark:text-amber-300 underline decoration-dotted decoration-amber-500/50 underline-offset-2 cursor-help">
              {snapshot.amazigh.weekday}
            </span>
          )}
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {snapshot.amazigh.value}
          </span>
        </span>
      </div>
    </div>
  );
}
