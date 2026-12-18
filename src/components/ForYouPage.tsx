import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  MapPin,
  Radio,
  RotateCcw,
  Sliders,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { NAV_SECTIONS, NETWORK_CHANNELS } from '../config/site';
import { EXTENDED_UI } from '../config/extendedUi';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import {
  Article,
  LanguageCode,
  NetworkChannelId,
  ReaderPreferences,
  SectionId,
} from '../types/news';
import { NewsCard } from './NewsCard';

interface ForYouPageProps {
  language: LanguageCode;
  articles: Article[];
  prefs: ReaderPreferences;
  onUpdatePrefs: (next: ReaderPreferences) => void;
  savedIds: string[];
  readProgress: Record<string, number>;
  onToggleSave: (id: string) => void;
  onOpenArticle: (id: string) => void;
  onBackHome: () => void;
}

const ALGERIA_PROVINCE_TAGS: {
  id: string;
  matchKeys: string[];
  labels: Record<LanguageCode, string>;
}[] = [
  {
    id: 'قسنطينة',
    matchKeys: ['قسنطينة', 'constantine', 'qsenṭina', 'ⵇⵙⵏⵟⵉⵏⴰ'],
    labels: {
      ar: 'قسنطينة',
      zgh_tifinagh: 'ⵇⵙⵏⵟⵉⵏⴰ',
      zgh_latin: 'Qsenṭina',
      en: 'Constantine',
      fr: 'Constantine',
      zh: '君士坦丁',
      es: 'Constantina',
      tr: 'Konstantin',
    },
  },
  {
    id: 'الجزائر',
    matchKeys: ['الجزائر', 'algiers', 'alger', 'lezzayer', 'ⴷⵣⴰⵢⵔ'],
    labels: {
      ar: 'الجزائر العاصمة',
      zgh_tifinagh: 'ⴷⵣⴰⵢⵔ',
      zgh_latin: 'Lezzayer',
      en: 'Algiers',
      fr: 'Alger',
      zh: '阿尔及尔',
      es: 'Argel',
      tr: 'Cezayir',
    },
  },
  {
    id: 'تيزي وزو',
    matchKeys: ['تيزي', 'tizi', 'ⵜⵉⵣⵉ'],
    labels: {
      ar: 'تيزي وزو',
      zgh_tifinagh: 'ⵜⵉⵣⵉ ⵓⵣⵣⵓ',
      zgh_latin: 'Tizi Wezzu',
      en: 'Tizi Ouzou',
      fr: 'Tizi Ouzou',
      zh: '提济乌祖',
      es: 'Tizi Ouzou',
      tr: 'Tizi Ouzou',
    },
  },
  {
    id: 'وهران',
    matchKeys: ['وهران', 'oran', 'wehran', 'ⵡⵀⵔⴰⵏ'],
    labels: {
      ar: 'وهران',
      zgh_tifinagh: 'ⵡⵀⵔⴰⵏ',
      zgh_latin: 'Wehran',
      en: 'Oran',
      fr: 'Oran',
      zh: '奥兰',
      es: 'Orán',
      tr: 'Oran',
    },
  },
  {
    id: 'تلمسان',
    matchKeys: ['تلمسان', 'tlemcen', 'tlemsan', 'ⵜⵍⵎⵙⴰⵏ'],
    labels: {
      ar: 'تلمسان',
      zgh_tifinagh: 'ⵜⵍⵎⵙⴰⵏ',
      zgh_latin: 'Tlemsan',
      en: 'Tlemcen',
      fr: 'Tlemcen',
      zh: '特莱姆森',
      es: 'Tremecén',
      tr: 'Tlemcen',
    },
  },
  {
    id: 'باتنة',
    matchKeys: ['باتنة', 'batna', 'tbatent', 'ⵜⴱⴰⵜⵏⵜ'],
    labels: {
      ar: 'باتنة والأوراس',
      zgh_tifinagh: 'ⵜⴱⴰⵜⵏⵜ',
      zgh_latin: 'Tbatent',
      en: 'Batna / Aurès',
      fr: 'Batna / Aurès',
      zh: '巴特纳 / 奥雷斯',
      es: 'Batna / Aurés',
      tr: 'Batna / Evres',
    },
  },
  {
    id: 'تمنراست',
    matchKeys: ['تمنراست', 'أدرار', 'إيليزي', 'tamanrasset', 'tamenɣast'],
    labels: {
      ar: 'تمنراست والجنوب الكبير',
      zgh_tifinagh: 'ⵜⴰⵎⵏⵖⴰⵙⵜ',
      zgh_latin: 'Tamenɣast',
      en: 'Tamanrasset & Sahara',
      fr: 'Tamanrasset & Sahara',
      zh: '塔曼拉塞特与撒哈拉',
      es: 'Tamanrasset y Sahara',
      tr: 'Tamanrasset ve Büyük Sahra',
    },
  },
  {
    id: 'غرداية',
    matchKeys: ['غرداية', 'بجاية', 'ghardaïa', 'béjaïa', 'bgayet', 'taɣerdayt'],
    labels: {
      ar: 'غرداية وبجاية',
      zgh_tifinagh: 'ⵜⴰⵖⵔⴷⴰⵢⵜ / ⴱⴳⴰⵢⵜ',
      zgh_latin: 'Taɣerdayt / Bgayet',
      en: 'Ghardaïa & Béjaïa',
      fr: 'Ghardaïa & Béjaïa',
      zh: '盖尔达耶与贝贾亚',
      es: 'Ghardaïa y Bujía',
      tr: 'Gardaya ve Becaye',
    },
  },
];

const EXTRA_LABELS: Record<
  LanguageCode,
  {
    channelsLabel: string;
    resetPrefs: string;
    presetHeritage: string;
    presetTechEcon: string;
    resultsCount: string;
  }
> = {
  ar: {
    channelsLabel: 'متابعة قنوات شبكة مدار برس',
    resetPrefs: 'إعادة ضبط الاختيارات',
    presetHeritage: 'باقة الثقافة والهوية',
    presetTechEcon: 'باقة الاقتصاد والذكاء الاصطناعي',
    resultsCount: 'مقالاً مخصصاً لاهتماماتك',
  },
  zgh_tifinagh: {
    channelsLabel: 'ⵉⵙⴰⵔⵓⵜⵏ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
    resetPrefs: 'ⴰⵍⵙ ⴰⵙⵜⴰⵢ',
    presetHeritage: 'ⵜⴰⴷⵍⵙⴰ ⴷ ⵜⴰⵢⵙⵉ',
    presetTechEcon: 'ⵜⴰⴷⴰⵎⵙⴰ ⴷ ⵜⵙⵏⴰⵜⵡⵉⵍⵜ',
    resultsCount: 'ⵉⵎⴰⴳⵔⴰⴷⵏ ⵉ ⴽⵢⵢⵉ',
  },
  zgh_latin: {
    channelsLabel: 'Tibbura n uẓeṭṭa Madar Press',
    resetPrefs: 'Wennez tikelt-nniḍen',
    presetHeritage: 'Idles d Tgemmi',
    presetTechEcon: 'Tadamsa d Tesnatwilt',
    resultsCount: 'imagraden yettwafernen i kečč',
  },
  en: {
    channelsLabel: 'Follow Madar Press Network Channels',
    resetPrefs: 'Reset Preferences',
    presetHeritage: 'Culture & Heritage Mix',
    presetTechEcon: 'Economy & AI Mix',
    resultsCount: 'curated stories matching your feed',
  },
  fr: {
    channelsLabel: 'Suivre les chaînes Madar Press',
    resetPrefs: 'Réinitialiser',
    presetHeritage: 'Sélection Culture & Patrimoine',
    presetTechEcon: 'Sélection Économie & IA',
    resultsCount: 'articles adaptés à vos centres d’intérêt',
  },
  zh: {
    channelsLabel: '关注马达尔新闻网专精频道',
    resetPrefs: '重置偏好',
    presetHeritage: '文化与遗产精选',
    presetTechEcon: '经济与科技精选',
    resultsCount: '篇为您精选的文章',
  },
  es: {
    channelsLabel: 'Seguir canales de Madar Press',
    resetPrefs: 'Restablecer',
    presetHeritage: 'Pack Cultura y Patrimonio',
    presetTechEcon: 'Pack Economía e IA',
    resultsCount: 'artículos seleccionados para ti',
  },
  tr: {
    channelsLabel: 'Madar Press Ağ Kanallarını Takip Et',
    resetPrefs: 'Seçimleri Sıfırla',
    presetHeritage: 'Kültür ve Miras Paketi',
    presetTechEcon: 'Ekonomi ve Yapay Zekâ Paketi',
    resultsCount: 'ilgi alanlarınıza göre seçilmiş haber',
  },
};

export function ForYouPage({
  language,
  articles,
  prefs,
  onUpdatePrefs,
  savedIds,
  readProgress,
  onToggleSave,
  onOpenArticle,
  onBackHome,
}: ForYouPageProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const labels = EXTRA_LABELS[language];

  const [followedChannels, setFollowedChannels] = useState<NetworkChannelId[]>([]);
  const [showPicker, setShowPicker] = useState(
    prefs.followedSections.length === 0 &&
      prefs.followedProvinces.length === 0 &&
      prefs.followedAuthors.length === 0
  );

  const uniqueAuthors = Array.from(
    new Set(articles.map((a) => getLocalizedArticle(a, language).author))
  ).slice(0, 14);

  const toggleSection = (sec: Exclude<SectionId, 'home'>) => {
    const exists = prefs.followedSections.includes(sec);
    onUpdatePrefs({
      ...prefs,
      followedSections: exists
        ? prefs.followedSections.filter((s) => s !== sec)
        : [...prefs.followedSections, sec],
    });
  };

  const toggleProvince = (provId: string) => {
    const exists = prefs.followedProvinces.includes(provId);
    onUpdatePrefs({
      ...prefs,
      followedProvinces: exists
        ? prefs.followedProvinces.filter((p) => p !== provId)
        : [...prefs.followedProvinces, provId],
    });
  };

  const toggleAuthor = (author: string) => {
    const exists = prefs.followedAuthors.includes(author);
    onUpdatePrefs({
      ...prefs,
      followedAuthors: exists
        ? prefs.followedAuthors.filter((a) => a !== author)
        : [...prefs.followedAuthors, author],
    });
  };

  const toggleChannel = (cid: NetworkChannelId) => {
    setFollowedChannels((prev) =>
      prev.includes(cid) ? prev.filter((c) => c !== cid) : [...prev, cid]
    );
  };

  const hasPrefs =
    prefs.followedSections.length > 0 ||
    prefs.followedProvinces.length > 0 ||
    prefs.followedAuthors.length > 0 ||
    followedChannels.length > 0;

  const personalizedArticles = hasPrefs
    ? articles.filter((art) => {
        const loc = getLocalizedArticle(art, language);
        const matchSection = prefs.followedSections.includes(art.sectionId);
        const matchAuthor = prefs.followedAuthors.includes(loc.author);
        const matchChannel = Boolean(art.channelId && followedChannels.includes(art.channelId));
        const matchProvince = prefs.followedProvinces.some((p) => {
          const provTag = ALGERIA_PROVINCE_TAGS.find((item) => item.id === p);
          const keys = provTag ? provTag.matchKeys : [p];
          return keys.some(
            (k) =>
              art.ar.location.toLowerCase().includes(k.toLowerCase()) ||
              loc.location.toLowerCase().includes(k.toLowerCase())
          );
        });
        return matchSection || matchAuthor || matchProvince || matchChannel;
      })
    : articles.slice(0, 12);

  const inProgressArticles = articles.filter(
    (a) => (readProgress[a.id] ?? 0) >= 10 && (readProgress[a.id] ?? 0) < 95
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>{t.backHome}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onUpdatePrefs({
                followedSections: ['culture', 'amazigh_identity', 'history'],
                followedProvinces: ['قسنطينة', 'تلمسان'],
                followedAuthors: [],
              })
            }
            className="px-3 py-1.5 border border-emerald-600/50 text-emerald-800 dark:text-emerald-300 text-xs font-bold cursor-pointer hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
          >
            {labels.presetHeritage}
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdatePrefs({
                followedSections: ['economy', 'education', 'international'],
                followedProvinces: ['الجزائر', 'قسنطينة'],
                followedAuthors: [],
              })
            }
            className="px-3 py-1.5 border border-blue-600/50 text-blue-800 dark:text-sky-300 text-xs font-bold cursor-pointer hover:bg-blue-50 dark:hover:bg-sky-950/40"
          >
            {labels.presetTechEcon}
          </button>
          <button
            type="button"
            onClick={() => setShowPicker((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-blue-600 cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{ext.customizeFeed}</span>
          </button>
        </div>
      </div>

      {/* Header Banner */}
      <div className="bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
          <Sparkles className="w-4 h-4" />
          <span>{ext.forYouNav}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">{ext.forYouTitle}</h1>
        <p className="text-sm text-slate-300 max-w-3xl">{ext.forYouSubtitle}</p>
        <div className="pt-2 text-xs font-bold text-sky-300">
          {personalizedArticles.length} {labels.resultsCount}
        </div>
      </div>

      {/* Customization Panel */}
      {showPicker && (
        <div className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          {/* Topics */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold text-blue-800 dark:text-sky-400">
                {ext.followTopics}
              </h2>
              {hasPrefs && (
                <button
                  type="button"
                  onClick={() => {
                    onUpdatePrefs({
                      followedSections: [],
                      followedProvinces: [],
                      followedAuthors: [],
                    });
                    setFollowedChannels([]);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{labels.resetPrefs}</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {NAV_SECTIONS.filter((s) => s.id !== 'home').map((sec) => {
                const secId = sec.id as Exclude<SectionId, 'home'>;
                const active = prefs.followedSections.includes(secId);
                return (
                  <button
                    key={secId}
                    type="button"
                    onClick={() => toggleSection(secId)}
                    className={`px-3 py-1.5 text-xs font-semibold border inline-flex items-center gap-1 cursor-pointer ${
                      active
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" />}
                    <span>{t.sections[secId]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Network Channels */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1">
              <Radio className="w-3.5 h-3.5" />
              <span>{labels.channelsLabel}</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {NETWORK_CHANNELS.map((ch) => {
                const active = followedChannels.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChannel(ch.id)}
                    className={`px-3 py-1.5 text-xs font-semibold border inline-flex items-center gap-1 cursor-pointer ${
                      active
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" />}
                    <span>{t.channels[ch.id].name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Provinces & Regions */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{ext.followProvinces}</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALGERIA_PROVINCE_TAGS.map((prov) => {
                const active = prefs.followedProvinces.includes(prov.id);
                return (
                  <button
                    key={prov.id}
                    type="button"
                    onClick={() => toggleProvince(prov.id)}
                    className={`px-3 py-1.5 text-xs font-semibold border inline-flex items-center gap-1 cursor-pointer ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" />}
                    <span>{prov.labels[language]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Authors */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
              <UserPlus className="w-3.5 h-3.5" />
              <span>{ext.followAuthors}</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {uniqueAuthors.map((auth) => {
                const active = prefs.followedAuthors.includes(auth);
                return (
                  <button
                    key={auth}
                    type="button"
                    onClick={() => toggleAuthor(auth)}
                    className={`px-3 py-1.5 text-xs font-semibold border inline-flex items-center gap-1 cursor-pointer ${
                      active
                        ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" />}
                    <span>{auth}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* In-Progress Resume Reading Bar */}
      {inProgressArticles.length > 0 && (
        <div className="bg-blue-50/80 dark:bg-sky-950/30 border border-blue-200 dark:border-sky-800 p-4 space-y-2">
          <div className="text-xs font-bold text-blue-800 dark:text-sky-300 flex items-center gap-1.5">
            <Bookmark className="w-3.5 h-3.5" />
            <span>{ext.resumeReading}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {inProgressArticles.map((art) => {
              const loc = getLocalizedArticle(art, language);
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onOpenArticle(art.id)}
                  className="text-start p-3 bg-white dark:bg-slate-900 border border-blue-200 dark:border-sky-800 hover:border-blue-600 cursor-pointer space-y-1.5"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                    {loc.title}
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full bg-blue-700 dark:bg-sky-400"
                      style={{ width: `${readProgress[art.id]}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Personalized Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {personalizedArticles.map((art) => (
          <NewsCard
            key={art.id}
            article={art}
            language={language}
            isSaved={savedIds.includes(art.id)}
            onToggleSave={onToggleSave}
            onOpenArticle={onOpenArticle}
          />
        ))}
      </div>
    </div>
  );
}
