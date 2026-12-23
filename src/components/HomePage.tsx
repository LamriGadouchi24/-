import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Film,
  Gamepad2,
  Globe2,
  Megaphone,
  Newspaper,
  PlaySquare,
  Smartphone,
  Sparkles,
  Tv,
} from 'lucide-react';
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
import { ExclusiveNewsDesk } from './ExclusiveNewsDesk';
import { InteractiveNewsMap } from './InteractiveNewsMap';
import { JournalismStudioSection } from './JournalismStudioSection';
import { NationalDevelopmentsSection } from './NationalDevelopmentsSection';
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
  const [archiveVisibleCount, setArchiveVisibleCount] = useState(9);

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
      {/* 0. Exclusive News Desk for Media Channels (Demo / Licensing Request Mode) */}
      <ExclusiveNewsDesk language={language} />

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

          {/* Sidebar Advertising Slot 1 */}
          <div className="bg-white dark:bg-slate-900 border border-dashed border-sky-400/70 dark:border-sky-700 p-4 space-y-2 text-center">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[10px] font-bold">
              <Megaphone className="w-3 h-3" />
              <span>
                {language === 'ar' ? 'مساحة إعلانية معتمدة · 01' : 'Sponsored Ad Slot · 01'}
              </span>
            </span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {language === 'ar'
                ? 'أعلن عبر شبكة «مدار برس» متعددة اللغات'
                : 'Advertise across Madar Press 8-language edition'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'ar'
                ? 'مساحة جانبية تجريبية لحجز الحملات الإعلامية والرعايات.'
                : 'Demo sidebar placement for institutional campaigns & sponsorships.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'advertising' })}
              className="w-full py-1.5 border border-sky-600 text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/50 text-[11px] font-bold cursor-pointer"
            >
              {t.advertising} →
            </button>
          </div>

          {/* Sidebar Advertising Slot 2 */}
          <div className="bg-slate-100 dark:bg-slate-900/70 border border-dashed border-amber-400/80 dark:border-amber-700 p-4 space-y-2 text-center">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
              <Megaphone className="w-3 h-3" />
              <span>
                {language === 'ar' ? 'مساحة إعلانية · 02' : 'Ad Slot · 02'}
              </span>
            </span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {language === 'ar'
                ? 'رعاية نشرات «الخبر حسب الطلب» و«مدار سينما»'
                : 'Sponsor News on Demand & Madar Cinema'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'advertising' })}
              className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              {language === 'ar' ? 'احجز مساحتك الإعلانية ←' : 'Reserve Ad Space →'}
            </button>
          </div>
        </aside>
      </section>

      {/* 1A. Key National Developments: Superior Council of Youth (2027–2032) & Bac 2027 */}
      <NationalDevelopmentsSection language={language} />

      {/* 1B. On-Demand Promotional Strip (News on Demand & Video on Demand) + Companion Ecosystem */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'for_you' })}
          className="text-start rounded-xl bg-slate-900 text-white border border-slate-700 hover:border-sky-500 p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-400">
            <Newspaper className="w-4 h-4" />
            <span>{language === 'ar' ? 'الخبر حسب الطلب' : 'News on Demand'}</span>
          </div>
          <h3 className="text-sm font-bold leading-snug">
            {language === 'ar'
              ? 'موجزك الإخباري المخصّص حسب الولاية والقسم'
              : 'Custom news feed tailored to your sections & wilayas'}
          </h3>
          <p className="text-[11px] text-slate-300">
            {language === 'ar' ? 'استكشف ←' : 'Explore →'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'channel', channelId: 'documentary' })}
          className="text-start rounded-xl bg-indigo-950 text-white border border-indigo-800 hover:border-sky-400 p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-300">
            <PlaySquare className="w-4 h-4" />
            <span>{language === 'ar' ? 'الفيديو حسب الطلب' : 'Video on Demand'}</span>
          </div>
          <h3 className="text-sm font-bold leading-snug">
            {language === 'ar'
              ? 'تقارير مصوّرة ووثائقيات متاحة للمشاهدة الفورية'
              : 'Video reports & documentaries ready on demand'}
          </h3>
          <p className="text-[11px] text-indigo-200">
            {language === 'ar' ? 'شاهد الآن ←' : 'Watch Now →'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'live_app' })}
          className="text-start rounded-xl bg-sky-950 text-white border border-sky-800 hover:border-sky-400 p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-300">
            <Smartphone className="w-4 h-4" />
            <span>{language === 'ar' ? 'تطبيق «مدار لايف»' : 'Madar Live App'}</span>
          </div>
          <h3 className="text-sm font-bold leading-snug">
            {language === 'ar'
              ? 'معاينة بيتا للتنبيهات العاجلة والقراءة دون انقطاع'
              : 'Beta preview: instant alerts & offline briefings'}
          </h3>
          <p className="text-[11px] text-sky-200">
            {language === 'ar' ? 'عرض التطبيق ←' : 'Open Preview →'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'cinema' })}
          className="text-start rounded-xl bg-amber-950 text-white border border-amber-800 hover:border-amber-400 p-5 space-y-2 transition-colors cursor-pointer"
        >
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
            <Film className="w-4 h-4" />
            <span>{language === 'ar' ? 'منصة «مدار سينما»' : 'Madar Cinema'}</span>
          </div>
          <h3 className="text-sm font-bold leading-snug">
            {language === 'ar'
              ? 'إنتاجات أصلية ووثائقيات شمال إفريقيا (كتالوج تجريبي)'
              : 'Originals & North Africa cinema showcase (Beta)'}
          </h3>
          <p className="text-[11px] text-amber-200">
            {language === 'ar' ? 'تصفح الكتالوج ←' : 'Browse Catalog →'}
          </p>
        </button>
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

      {/* 6. Full 2027 Editorial Archive Browser */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {language === 'ar'
                ? 'أرشيف «مدار برس» التحريري الشامل (2026–2027)'
                : 'Madar Press Expanded Editorial Archive (2026–2027)'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar'
                ? `${articles.length} مادة وتقرير عبر 13 قسماً و6 قوالب صحفية مع تصنيف شفاف للمصدر.`
                : `${articles.length} dispatches across 13 sections & 6 journalistic formats with transparent origin tags.`}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-xs font-bold text-sky-800 dark:text-sky-300">
            {articles.length} {t.articlesCountLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.slice(0, archiveVisibleCount).map((art) => (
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

        {archiveVisibleCount < articles.length && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setArchiveVisibleCount((c) => Math.min(c + 12, articles.length))}
              className="px-6 py-2.5 rounded-lg bg-slate-900 dark:bg-sky-600 hover:opacity-90 text-white text-xs font-bold cursor-pointer"
            >
              {language === 'ar'
                ? `عرض المزيد من الأرشيف (${articles.length - archiveVisibleCount} متبقٍ)`
                : `Load More Archive Articles (${articles.length - archiveVisibleCount} remaining)`}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
