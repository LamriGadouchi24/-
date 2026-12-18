import { Clock } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';

interface NowLiveBarProps {
  articles: Article[];
  language: LanguageCode;
  onSelectArticle: (id: string) => void;
}

/**
 * Al Jazeera Net style "الآن" (Now / Live Updates) chronological strip
 */
export function NowLiveBar({
  articles,
  language,
  onSelectArticle,
}: NowLiveBarProps) {
  const t = UI_TRANSLATIONS[language];
  const nowItems = articles
    .filter((a) => a.isNowUpdate || a.isBreaking)
    .slice(0, 5);

  if (nowItems.length === 0) return null;

  return (
    <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 print:hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-3 overflow-x-auto no-scrollbar">
        <div className="inline-flex items-center gap-1.5 bg-blue-900 dark:bg-sky-700 text-white px-2.5 py-1 text-[11px] font-bold shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{t.nowLiveLabel}</span>
        </div>

        <div className="flex items-center gap-5 divide-x divide-slate-300 dark:divide-slate-700">
          {nowItems.map((item) => {
            const loc = getLocalizedArticle(item, language);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectArticle(item.id)}
                className="flex items-center gap-2 text-xs text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-sky-400 whitespace-nowrap ps-3 first:ps-0 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 dark:text-sky-400">
                  <Clock className="w-3 h-3" />
                  <span>{item.publishedTime}</span>
                </span>
                <span className="font-medium truncate max-w-[260px] sm:max-w-[340px]">
                  {loc.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
