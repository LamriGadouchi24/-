import { Zap } from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';

interface BreakingTickerProps {
  articles: Article[];
  language: LanguageCode;
  onSelectArticle: (id: string) => void;
}

export function BreakingTicker({
  articles,
  language,
  onSelectArticle,
}: BreakingTickerProps) {
  const t = UI_TRANSLATIONS[language];
  const isRtl =
    LANGUAGE_OPTIONS.find((item) => item.code === language)?.dir === 'rtl';

  const breakingList = articles.filter((a) => a.isBreaking);
  const items = breakingList.length > 0 ? breakingList : articles.slice(0, 5);
  const looped = [...items, ...items];

  return (
    <div className="bg-red-700 dark:bg-red-900 text-white border-b border-red-800 overflow-hidden print:hidden">
      <div className="max-w-7xl mx-auto flex items-stretch">
        <div className="bg-red-900 dark:bg-red-950 px-3 sm:px-4 py-2 flex items-center gap-1.5 font-bold text-xs uppercase tracking-wide shrink-0 z-10 shadow-md">
          <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
          <span>{t.breaking}</span>
        </div>

        <div className="ticker-wrapper flex-1 overflow-hidden flex items-center relative py-2">
          <div
            className={`ticker-track flex items-center gap-8 whitespace-nowrap ${
              isRtl ? 'ticker-track-rtl' : 'ticker-track-ltr'
            }`}
          >
            {looped.map((article, idx) => {
              const loc = getLocalizedArticle(article, language);
              return (
                <button
                  key={`${article.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium hover:text-amber-200 transition-colors cursor-pointer"
                >
                  <span className="text-red-200 text-[11px] font-bold">
                    [{t.sections[article.sectionId]}]
                  </span>
                  <span>{loc.title}</span>
                  <span className="text-red-300/70 mx-2">•</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
