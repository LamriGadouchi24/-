import { useState } from 'react';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';
import { NewsCard } from './NewsCard';

interface DiplomaticDossierPageProps {
  articles: Article[];
  language: LanguageCode;
  initialFocus?: 'uae' | 'morocco' | 'sahel';
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectArticle: (id: string) => void;
  onBackHome: () => void;
}

export function DiplomaticDossierPage({
  articles,
  language,
  initialFocus,
  savedIds,
  onToggleSave,
  onSelectArticle,
  onBackHome,
}: DiplomaticDossierPageProps) {
  const t = UI_TRANSLATIONS[language];
  const [focus, setFocus] = useState<'all' | 'uae' | 'morocco' | 'sahel'>(
    initialFocus || 'all'
  );

  const diplomaticArticles = articles.filter((a) => Boolean(a.diplomaticTag));
  const filtered =
    focus === 'all'
      ? diplomaticArticles
      : diplomaticArticles.filter((a) => a.diplomaticTag === focus);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{t.backHome}</span>
      </button>

      {/* Dossier Banner */}
      <div className="bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
          <Compass className="w-4 h-4" />
          <span>{t.dossierNav}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">{t.dossierTitle}</h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          {t.dossierSubtitle}
        </p>

        {/* Track Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-3">
          <button
            type="button"
            onClick={() => setFocus('all')}
            className={`px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer ${
              focus === 'all'
                ? 'bg-sky-600 text-white border-sky-500'
                : 'border-slate-700 text-slate-300 hover:border-sky-400'
            }`}
          >
            {t.allFormats}
          </button>
          <button
            type="button"
            onClick={() => setFocus('uae')}
            className={`px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer ${
              focus === 'uae'
                ? 'bg-sky-600 text-white border-sky-500'
                : 'border-slate-700 text-slate-300 hover:border-sky-400'
            }`}
          >
            {t.dossierUaeTitle}
          </button>
          <button
            type="button"
            onClick={() => setFocus('morocco')}
            className={`px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer ${
              focus === 'morocco'
                ? 'bg-sky-600 text-white border-sky-500'
                : 'border-slate-700 text-slate-300 hover:border-sky-400'
            }`}
          >
            {t.dossierMoroccoTitle}
          </button>
          <button
            type="button"
            onClick={() => setFocus('sahel')}
            className={`px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer ${
              focus === 'sahel'
                ? 'bg-sky-600 text-white border-sky-500'
                : 'border-slate-700 text-slate-300 hover:border-sky-400'
            }`}
          >
            {t.dossierSahelTitle}
          </button>
        </div>
      </div>

      {/* Diplomatic Pillars Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { key: 'uae' as const, title: t.dossierUaeTitle, artId: 'dz-diplomatic-uae-relations' },
          { key: 'morocco' as const, title: t.dossierMoroccoTitle, artId: 'dz-diplomatic-morocco-sovereignty' },
          { key: 'sahel' as const, title: t.dossierSahelTitle, artId: 'dz-diplomatic-sahel-security' },
        ].map((track) => {
          const matched = articles.find((a) => a.id === track.artId);
          const loc = matched ? getLocalizedArticle(matched, language) : null;
          return (
            <div
              key={track.key}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-blue-800 dark:text-sky-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{track.title}</span>
              </div>
              {loc && (
                <>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {loc.subheadline}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(track.artId)}
                    className="text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    {t.readMore} →
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Filtered Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            language={language}
            isSaved={savedIds.includes(article.id)}
            onToggleSave={onToggleSave}
            onOpenArticle={onSelectArticle}
          />
        ))}
      </div>
    </div>
  );
}
