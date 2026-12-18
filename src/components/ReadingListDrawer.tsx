import { Bookmark, Trash2, X } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';

interface ReadingListDrawerProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  articles: Article[];
  onOpenArticle: (id: string) => void;
  onRemoveArticle: (id: string) => void;
  onClearAll: () => void;
}

export function ReadingListDrawer({
  open,
  onClose,
  language,
  articles,
  onOpenArticle,
  onRemoveArticle,
  onClearAll,
}: ReadingListDrawerProps) {
  if (!open) return null;
  const t = UI_TRANSLATIONS[language];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-950 h-full flex flex-col border-s border-slate-200 dark:border-slate-800 shadow-2xl">
        <div className="px-4 py-3.5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-sky-400" />
            <h2 className="text-sm font-bold">
              {t.readingList} ({articles.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {articles.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {t.readingListEmptyTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                {t.readingListEmptyDesc}
              </p>
            </div>
          ) : (
            articles.map((art) => {
              const loc = getLocalizedArticle(art, language);
              return (
                <div
                  key={art.id}
                  className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-blue-700 dark:text-sky-400">
                    <span>{t.sections[art.sectionId]}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveArticle(art.id)}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenArticle(art.id);
                      onClose();
                    }}
                    className="text-start font-bold text-xs sm:text-sm text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-sky-300 cursor-pointer"
                  >
                    {loc.title}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
          {articles.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="w-full py-2 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 font-bold hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
            >
              {t.readingListClearAll}
            </button>
          )}
          <p className="text-[11px] text-slate-500 text-center">
            {t.readingListLocalNote}
          </p>
        </div>
      </div>
    </div>
  );
}
