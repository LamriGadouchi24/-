import { useState } from 'react';
import { ArrowRight, Compass, Gamepad2, Globe2, Sparkles, Tv } from 'lucide-react';
import { JOURNALISTIC_FORMATS } from '../config/site';
import { EXTENDED_UI } from '../config/extendedUi';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import {
  Article,
  JournalisticFormat,
  LanguageCode,
  NetworkChannelId,
  RoutePage,
  SectionId,
  SiteOverrides,
} from '../types/news';
import { EconomicIndicatorsPanel } from './EconomicIndicatorsPanel';
import { InteractiveNewsMap } from './InteractiveNewsMap';
import { JournalismStudioSection } from './JournalismStudioSection';
import { NewsCard } from './NewsCard';

interface HomePageProps {
  articles: Article[];
  language: LanguageCode;
  route: RoutePage;
  searchQuery: string;
  onClearSearch: () => void;
  savedIds: string[];
  siteOverrides?: SiteOverrides;
  onToggleSave: (id: string) => void;
  onNavigate: (page: RoutePage) => void;
}

export function HomePage({
  articles,
  language,
  route,
  searchQuery,
  onClearSearch,
  savedIds,
  siteOverrides,
  onToggleSave,
  onNavigate,
}: HomePageProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const [sectionFormatFilter, setSectionFormatFilter] = useState<
    JournalisticFormat | 'all'
  >('all');

  const query = searchQuery.trim().toLowerCase();

  // Search filtering helper
  const matchesQuery = (art: Article) => {
    if (!query) return true;
    const loc = getLocalizedArticle(art, language);
    const haystack = [
      loc.title,
      loc.subheadline,
      loc.excerpt,
      loc.location,
      loc.countryName,
      loc.author,
      t.sections[art.sectionId],
      t.formats[art.format],
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  };

  // Dedicated Filtered Views: Section, Format, Channel, or Active Search
  const isDedicatedListing =
    route.type === 'section' ||
    route.type === 'format' ||
    route.type === 'channel' ||
    query.length > 0;

  if (isDedicatedListing) {
    let heading = t.sections.home;
    let subtitle = t.tagline;
    let badge = t.siteName;
    let list = articles;

    if (route.type === 'section') {
      const secId: Exclude<SectionId, 'home'> = route.sectionId;
      heading = t.sections[secId];
      subtitle = t.topVisualsSubtitle;
      badge = t.sections[secId];
      list = articles.filter((a) => a.sectionId === secId);
      if (sectionFormatFilter !== 'all') {
        list = list.filter((a) => a.format === sectionFormatFilter);
      }
    } else if (route.type === 'format') {
      const fmt: JournalisticFormat = route.format;
      heading = t.formats[fmt];
      subtitle = t.formatDetails[fmt].desc;
      badge = t.formatDetails[fmt].structure;
      list = articles.filter((a) => a.format === fmt);
    } else if (route.type === 'channel') {
      const chId: NetworkChannelId = route.channelId;
      heading = t.channels[chId].name;
      subtitle = t.channels[chId].tagline;
      badge = t.networkTitle;
      list = articles.filter((a) => a.channelId === chId);
    }

    list = list.filter(matchesQuery);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClearSearch();
              onNavigate({ type: 'home' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{t.backHome}</span>
          </button>
          <span className="text-xs font-bold text-slate-500">
            {list.length} {t.articlesCountLabel}
          </span>
        </div>

        {/* Dedicated Page Header Banner */}
        <div className="bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
            <Tv className="w-4 h-4" />
            <span>{badge}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {query ? `${t.searchLabel}: «${searchQuery}»` : heading}
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
            {subtitle}
          </p>

          {route.type === 'section' && (
            <div className="flex flex-wrap gap-2 pt-3">
              <button
                type="button"
                onClick={() => setSectionFormatFilter('all')}
                className={`px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                  sectionFormatFilter === 'all'
                    ? 'bg-sky-600 text-white border-sky-500'
                    : 'border-slate-700 text-slate-300 hover:border-sky-400'
                }`}
              >
                {t.allFormats}
              </button>
              {JOURNALISTIC_FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setSectionFormatFilter(fmt.id)}
                  className={`px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                    sectionFormatFilter === fmt.id
                      ? 'bg-sky-600 text-white border-sky-500'
                      : 'border-slate-700 text-slate-300 hover:border-sky-400'
                  }`}
                >
                  {t.formats[fmt.id]}
                </button>
              ))}
            </div>
          )}
        </div>

        {list.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.noResultsTitle}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                setSectionFormatFilter('all');
                onClearSearch();
                onNavigate({ type: 'home' });
              }}
              className="px-4 py-2 bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              {t.resetView}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((art) => (
              <NewsCard
                key={art.id}
                article={art}
                language={language}
                isSaved={savedIds.includes(art.id)}
                onToggleSave={onToggleSave}
                onOpenArticle={(id) => onNavigate({ type: 'article', articleId: id })}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Flagship Clean Homepage
  const leadArticle = articles.find((a) => a.isLead) || articles[0];
  const featuredList = articles
    .filter((a) => a.id !== leadArticle.id && a.isFeatured)
    .slice(0, 4);
  const dispatchesSidebar = articles
    .filter((a) => a.id !== leadArticle.id && !featuredList.includes(a))
    .slice(0, 5);
  const heritageHighlights = articles.filter((a) =>
    [
      'dz-culture-zellige-caftan',
      'dz-religion-djamaa-moderation',
      'dz-history-november-archives',
      'dz-amazigh-tifinagh-yennayer',
      'dz-women-digital-leadership',
      'dz-sports-stadium-night-academy',
    ].includes(a.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* 1. Hero Editorial Grid: Lead Story + 4 Top Dispatches + Side Column */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {leadArticle && (
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 dark:text-red-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.leadStoryBadge}</span>
              </div>
              <NewsCard
                article={leadArticle}
                language={language}
                variant="lead"
                isSaved={savedIds.includes(leadArticle.id)}
                onToggleSave={onToggleSave}
                onOpenArticle={(id) =>
                  onNavigate({ type: 'article', articleId: id })
                }
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredList.map((art) => (
              <NewsCard
                key={art.id}
                article={art}
                language={language}
                isSaved={savedIds.includes(art.id)}
                onToggleSave={onToggleSave}
                onOpenArticle={(id) =>
                  onNavigate({ type: 'article', articleId: id })
                }
              />
            ))}
          </div>
        </div>

        {/* Right/End Editorial Rail: Dispatches + Special Dossier CTA + Games CTA */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2.5">
              {t.dispatchesTitle}
            </h2>
            <div className="space-y-3.5">
              {dispatchesSidebar.map((art) => (
                <NewsCard
                  key={art.id}
                  article={art}
                  language={language}
                  variant="compact"
                  isSaved={savedIds.includes(art.id)}
                  onToggleSave={onToggleSave}
                  onOpenArticle={(id) =>
                    onNavigate({ type: 'article', articleId: id })
                  }
                />
              ))}
            </div>
          </div>

          {/* Entry Card -> Personalized Reading Hub ("لأجلك") */}
          <div className="bg-blue-950 text-white border border-blue-800 p-5 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-300">
              <Sparkles className="w-4 h-4" />
              <span>{ext.forYouNav}</span>
            </div>
            <h3 className="text-base font-bold leading-snug">{ext.forYouTitle}</h3>
            <p className="text-xs text-blue-100/80 line-clamp-2">
              {ext.forYouSubtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'for_you' })}
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
            >
              {ext.forYouNav} →
            </button>
          </div>

          {/* Entry Card -> Special Diplomatic Dossier */}
          <div className="bg-slate-950 text-white border border-slate-800 p-5 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
              <Compass className="w-4 h-4" />
              <span>{t.dossierNav}</span>
            </div>
            <h3 className="text-base font-bold leading-snug">
              {t.dossierTitle}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
              {t.dossierSubtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'dossier' })}
              className="w-full py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
            >
              {t.dossierNav} →
            </button>
          </div>

          {/* Entry Card -> Fun Facts & Games Hub */}
          <div className="bg-emerald-950 text-white border border-emerald-800 p-5 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300">
              <Gamepad2 className="w-4 h-4" />
              <span>{t.funGamesNav}</span>
            </div>
            <h3 className="text-base font-bold">{t.gamesPageTitle}</h3>
            <p className="text-xs text-emerald-100/80 line-clamp-2">
              {t.gamesPageSubtitle}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'games' })}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              {t.funGamesNav} →
            </button>
          </div>
        </aside>
      </section>

      {/* 2. Economic Indicators Panel */}
      <EconomicIndicatorsPanel
        language={language}
        overrides={siteOverrides?.economicOverrides}
      />

      {/* 3. Heritage, Sovereignty, Society & Sports Showcase */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {t.topVisualsTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.topVisualsSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'map' })}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <Globe2 className="w-4 h-4" />
            <span>{t.mapNav} →</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {heritageHighlights.map((art) => (
            <NewsCard
              key={art.id}
              article={art}
              language={language}
              isSaved={savedIds.includes(art.id)}
              onToggleSave={onToggleSave}
              onOpenArticle={(id) =>
                onNavigate({ type: 'article', articleId: id })
              }
            />
          ))}
        </div>
      </section>

      {/* 4. Interactive News Map */}
      <InteractiveNewsMap
        articles={articles}
        language={language}
        hotspotOverrides={siteOverrides?.mapHotspotOverrides}
        onSelectArticle={(id) => onNavigate({ type: 'article', articleId: id })}
      />

      {/* 5. Journalism Editing Studio, Traits, Principles, Poll & Newsletter */}
      <JournalismStudioSection
        language={language}
        onSelectFormat={(format) => onNavigate({ type: 'format', format })}
      />
    </div>
  );
}
