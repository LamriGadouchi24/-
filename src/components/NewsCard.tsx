import { Bookmark, Clock, Film, Headphones } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';
import { ArticleMedia } from './ArticleMedia';
import { VerificationBadge } from './JournalismVerificationPanel';

interface NewsCardProps {
  article: Article;
  language: LanguageCode;
  variant?: 'standard' | 'compact' | 'lead';
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenArticle: (id: string) => void;
}

export function NewsCard({
  article,
  language,
  variant = 'standard',
  isSaved,
  onToggleSave,
  onOpenArticle,
}: NewsCardProps) {
  const t = UI_TRANSLATIONS[language];
  const loc = getLocalizedArticle(article, language);
  const sectionLabel = t.sections[article.sectionId];
  const formatLabel = t.formats[article.format];

  if (variant === 'compact') {
    return (
      <article className="group border-b border-slate-200 dark:border-slate-800 pb-3.5 last:border-b-0">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-blue-800 dark:text-sky-400 mb-1">
          <span>
            {sectionLabel} · {formatLabel}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {article.publishedTime}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpenArticle(article.id)}
          className="text-start w-full cursor-pointer"
        >
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-300 leading-snug transition-colors line-clamp-2">
            {loc.title}
          </h3>
        </button>
        <div className="flex items-center justify-between mt-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="truncate">{loc.countryName}</span>
            <VerificationBadge article={article} language={language} />
          </div>
          <button
            type="button"
            onClick={() => onToggleSave(article.id)}
            aria-label={isSaved ? t.savedBtn : t.saveBtn}
            className={`inline-flex items-center gap-1 cursor-pointer ${
              isSaved
                ? 'text-blue-700 dark:text-sky-400 font-semibold'
                : 'hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-hidden hover:border-blue-700/60 dark:hover:border-sky-500/50 transition-colors">
      <div>
        <button
          type="button"
          onClick={() => onOpenArticle(article.id)}
          className="block w-full text-start cursor-pointer"
        >
          <ArticleMedia
            src={article.imageUrl}
            alt={loc.title}
            aspectClass={variant === 'lead' ? 'aspect-[16/9]' : 'aspect-[16/10]'}
            categoryLabel={sectionLabel}
            location={loc.location}
          />
        </button>

        <div className="p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-blue-800 dark:text-sky-400 uppercase tracking-tight">
                {sectionLabel} — {formatLabel}
              </span>
              <VerificationBadge article={article} language={language} />
            </div>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {loc.countryName}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenArticle(article.id)}
            className="block text-start w-full cursor-pointer"
          >
            <h3
              className={`font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-300 leading-snug transition-colors ${
                variant === 'lead' ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {loc.title}
            </h3>
          </button>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
            {loc.excerpt}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2 truncate">
          <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">
            {loc.author}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Clock className="w-3 h-3" />
            {article.readTimeMinutes} {t.minutesRead}
          </span>
          <span className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 shrink-0" title="Audio & Video">
            <Headphones className="w-3 h-3" />
            <Film className="w-3 h-3" />
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(article.id)}
          className={`inline-flex items-center gap-1 font-semibold shrink-0 cursor-pointer ${
            isSaved
              ? 'text-blue-700 dark:text-sky-400'
              : 'hover:text-blue-700 dark:hover:text-sky-300'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          <span>{isSaved ? t.savedBtn : t.saveBtn}</span>
        </button>
      </div>
    </article>
  );
}
