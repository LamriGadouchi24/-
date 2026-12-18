import { Radio, X } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';

interface LiveBroadcastModalProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  articles: Article[];
  onSelectArticle: (id: string) => void;
}

export function LiveBroadcastModal({
  open,
  onClose,
  language,
  articles,
  onSelectArticle,
}: LiveBroadcastModalProps) {
  if (!open) return null;
  const t = UI_TRANSLATIONS[language];
  const dispatches = articles.filter((a) => a.isBreaking || a.isNowUpdate).slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-red-800 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>{t.liveStudioTitle}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-red-100 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-slate-900 border border-slate-800 p-5 flex flex-col items-center text-center space-y-2">
            <span className="px-2.5 py-0.5 bg-red-700 text-xs font-bold uppercase">
              LIVE · {t.siteName}
            </span>
            <p className="text-sm text-slate-200 max-w-lg leading-relaxed">
              {t.liveStudioDesc}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold text-sky-400 uppercase">
              {t.liveDispatchesTitle}
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {dispatches.map((art) => {
                const loc = getLocalizedArticle(art, language);
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      onSelectArticle(art.id);
                      onClose();
                    }}
                    className="w-full text-start p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="text-[11px] font-bold text-red-400">
                      {art.publishedTime} · {t.sections[art.sectionId]}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      {loc.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
