import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart2,
  Check,
  CheckCircle2,
  Edit3,
  EyeOff,
  FileText,
  Flame,
  Globe,
  ImagePlus,
  LayoutDashboard,
  Link2,
  Loader2,
  MessageSquare,
  Pin,
  Plus,
  Radio,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { JOURNALISTIC_FORMATS, NAV_SECTIONS, NETWORK_CHANNELS } from '../config/site';
import { EXTENDED_UI } from '../config/extendedUi';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { ECONOMIC_INDICATORS } from '../data/economicIndicators';
import {
  Article,
  ArticleStatus,
  JournalisticFormat,
  LanguageCode,
  LocalizedArticleTranslation,
  NetworkChannelId,
  SectionId,
  SiteOverrides,
  UserAccount,
} from '../types/news';
import { safeJsonFetch } from '../utils/safeBrowser';

interface EditorialStudioPageProps {
  language: LanguageCode;
  user: UserAccount | null;
  token: string | null;
  articles: Article[];
  siteOverrides: SiteOverrides;
  onOpenAuth: () => void;
  onRefreshData: () => void;
  onUpdateSiteOverrides: (next: SiteOverrides) => void;
  onSelectArticle: (id: string) => void;
  onBackHome: () => void;
}

type StudioTab =
  | 'articles'
  | 'editor'
  | 'workflow'
  | 'comments'
  | 'siteControls'
  | 'analytics';

interface CmsCommentRow {
  id: string;
  articleId: string;
  author: string;
  body: string;
  status: 'approved' | 'hidden';
  createdAt: string;
}

interface AnalyticsState {
  articleViews: Record<string, number>;
  bookmarkEvents: number;
  activeSessionIds: string[];
}

interface DraftLangFields {
  title: string;
  subheadline: string;
  excerpt: string;
  contentText: string;
}

const EMPTY_LANG_PACK: Record<LanguageCode, DraftLangFields> = {
  ar: { title: '', subheadline: '', excerpt: '', contentText: '' },
  zgh_tifinagh: { title: '', subheadline: '', excerpt: '', contentText: '' },
  zgh_latin: { title: '', subheadline: '', excerpt: '', contentText: '' },
  en: { title: '', subheadline: '', excerpt: '', contentText: '' },
  fr: { title: '', subheadline: '', excerpt: '', contentText: '' },
  zh: { title: '', subheadline: '', excerpt: '', contentText: '' },
  es: { title: '', subheadline: '', excerpt: '', contentText: '' },
  tr: { title: '', subheadline: '', excerpt: '', contentText: '' },
};

export function EditorialStudioPage({
  language,
  user,
  token,
  articles,
  siteOverrides,
  onOpenAuth,
  onRefreshData,
  onUpdateSiteOverrides,
  onSelectArticle,
  onBackHome,
}: EditorialStudioPageProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];

  const [activeTab, setActiveTab] = useState<StudioTab>('articles');
  const [cmsQueue, setCmsQueue] = useState<any[]>([]);
  const [comments, setComments] = useState<CmsCommentRow[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsState>({
    articleViews: {},
    bookmarkEvents: 0,
    activeSessionIds: [],
  });
  const [newsletterCount, setNewsletterCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Rich Editor & 8-Language Sync state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editorLangTab, setEditorLangTab] = useState<LanguageCode>('ar');
  const [langPack, setLangPack] =
    useState<Record<LanguageCode, DraftLangFields>>(EMPTY_LANG_PACK);
  const [sectionId, setSectionId] =
    useState<Exclude<SectionId, 'home'>>('national');
  const [format, setFormat] = useState<JournalisticFormat>('التقرير الإلكتروني');
  const [channelId, setChannelId] = useState<NetworkChannelId>('live');
  const [countryCode, setCountryCode] = useState('DZ');
  const [locationText, setLocationText] = useState('قسنطينة / الجزائر');
  const [factSource, setFactSource] = useState('مخبر التحرير — مدار برس');
  const [imageUrl, setImageUrl] = useState(
    '/src/assets/images/algiers_white_city_morning_1797539064826.jpg'
  );
  const [imageCaption, setImageCaption] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [isBreaking, setIsBreaking] = useState(false);
  const [isNowUpdate, setIsNowUpdate] = useState(true);
  const [isLead, setIsLead] = useState(false);
  const [scheduledFor, setScheduledFor] = useState('2026-12-17T16:00');
  const [articleStatus, setArticleStatus] =
    useState<ArticleStatus>('published');
  const [syncingLangs, setSyncingLangs] = useState(false);
  const [savingArticle, setSavingArticle] = useState(false);

  const isStaff = Boolean(user && (user.role === 'admin' || user.role === 'editor'));
  const isAuthorized = isStaff;

  const loadCmsState = () => {
    if (!token || !isAuthorized) return;
    safeJsonFetch<{
      communityArticles?: any[];
      comments?: CmsCommentRow[];
      analytics?: AnalyticsState;
      newsletterCount?: number;
    }>('/api/cms/state', {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => {
      if (!res.ok || !res.data) {
        if (res.error) {
          setErrorMsg(
            language === 'ar'
              ? 'تعذّر تحديث بيانات غرفة التحرير مؤقتاً.'
              : 'Could not refresh newsroom data right now.'
          );
        }
        return;
      }
      setErrorMsg('');
      const data = res.data;
      if (Array.isArray(data.communityArticles)) {
        setCmsQueue(data.communityArticles);
      }
      if (Array.isArray(data.comments)) {
        setComments(data.comments);
      }
      if (data.analytics) {
        setAnalytics(data.analytics);
      }
      if (typeof data.newsletterCount === 'number') {
        setNewsletterCount(data.newsletterCount);
      }
    });
  };

  useEffect(() => {
    loadCmsState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, user?.role]);

  if (!user || !isAuthorized) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center space-y-4">
        <LayoutDashboard className="w-10 h-10 text-blue-700 dark:text-sky-400 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {ext.studioTitle}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {ext.studioSubtitle}
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-5 py-2.5 bg-blue-700 text-white text-sm font-bold cursor-pointer"
          >
            {t.signIn}
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="px-5 py-2.5 border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer"
          >
            {t.backHome}
          </button>
        </div>
      </div>
    );
  }

  const updateCurrentLangField = (
    field: keyof DraftLangFields,
    val: string
  ) => {
    setLangPack((prev) => ({
      ...prev,
      [editorLangTab]: {
        ...prev[editorLangTab],
        [field]: val,
      },
    }));
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const loadArticleIntoEditor = (art: Article) => {
    setEditingId(art.id);
    setSectionId(art.sectionId);
    setFormat(art.format);
    setChannelId(art.channelId || 'live');
    setCountryCode(art.countryCode);
    setImageUrl(art.imageUrl || '');
    setVideoUrl(art.videoUrl || '');
    setAudioUrl(art.audioUrl || '');
    setIsBreaking(Boolean(art.isBreaking));
    setIsNowUpdate(Boolean(art.isNowUpdate));
    setIsLead(Boolean(art.isLead));
    setArticleStatus(art.status || 'published');
    setLocationText(art.ar.location);
    setFactSource(art.ar.factCheck.sourceName);
    setImageCaption(art.ar.imageCaption || '');

    const nextPack = { ...EMPTY_LANG_PACK };
    LANGUAGE_OPTIONS.forEach((opt) => {
      const loc = getLocalizedArticle(art, opt.code);
      const bodyStr = loc.content
        .map((blk) => {
          if (blk.type === 'paragraph') {
            return blk.segments.map((s) => s.text).join(' ');
          }
          if (blk.type === 'subheading') return `## ${blk.text}`;
          if (blk.type === 'quote') return `> ${blk.text}`;
          return '';
        })
        .filter(Boolean)
        .join('\n\n');
      nextPack[opt.code] = {
        title: loc.title,
        subheadline: loc.subheadline,
        excerpt: loc.excerpt,
        contentText: bodyStr,
      };
    });
    setLangPack(nextPack);
    setActiveTab('editor');
  };

  const handleAutoSync7Languages = async () => {
    const src = langPack[editorLangTab];
    if (!src.title.trim()) return;
    setSyncingLangs(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      const res = await safeJsonFetch<{
        translations?: Partial<Record<LanguageCode, DraftLangFields>>;
      }>('/api/cms/translate-article', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: src.title,
          subheadline: src.subheadline,
          excerpt: src.excerpt,
          contentText: src.contentText,
          sourceLang: editorLangTab,
        }),
      });
      if (res.ok && res.data?.translations) {
        setLangPack((prev) => ({
          ...prev,
          ...res.data!.translations,
        }));
        setStatusMsg(ext.syncDone);
      } else {
        setErrorMsg(
          res.error ||
            (language === 'ar'
              ? 'تعذّرت المزامنة الآلية للغات حالياً.'
              : 'Automatic language sync is temporarily unavailable.')
        );
      }
    } finally {
      setSyncingLangs(false);
    }
  };

  const buildTranslationBlock = (
    fields: DraftLangFields
  ): LocalizedArticleTranslation => {
    const lines = fields.contentText
      .split('\n\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const contentBlocks: LocalizedArticleTranslation['content'] = lines.map(
      (line) => {
        if (line.startsWith('## ')) {
          return { type: 'subheading', text: line.slice(3).trim() };
        }
        if (line.startsWith('> ')) {
          return {
            type: 'quote',
            text: line.slice(2).trim(),
            attribution: user.name,
          };
        }
        return {
          type: 'paragraph',
          segments: [{ type: 'text', text: line }],
        };
      }
    );

    return {
      title: fields.title || langPack.ar.title || langPack[editorLangTab].title,
      subheadline:
        fields.subheadline ||
        langPack.ar.subheadline ||
        langPack[editorLangTab].subheadline,
      excerpt:
        fields.excerpt ||
        langPack.ar.excerpt ||
        langPack[editorLangTab].excerpt,
      location: locationText,
      countryName: t.countries[countryCode] || countryCode,
      author: user.name,
      authorRole: user.titleOrAffiliation,
      imageCaption,
      sourceLabel: factSource,
      factCheck: {
        status: ext.statusPublished,
        sourceName: factSource,
        verifiedAt: scheduledFor.replace('T', ' '),
        editingNotes: 'CMS Studio verified multi-block dispatch.',
      },
      editorialAnatomy: {
        headlineRule: 'Digital inverted pyramid headline.',
        leadStructure: 'Concise digital lead.',
        hyperlinksCount: 0,
        scannabilityNote: 'Structured subheadings & quotes.',
        keyTakeaways: [
          fields.subheadline || fields.title || 'Editorial summary highlight.',
        ],
      },
      content: contentBlocks,
    };
  };

  const handleSaveEditorArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingArticle(true);
    setStatusMsg('');

    const arEntry = buildTranslationBlock(
      langPack.ar.title ? langPack.ar : langPack[editorLangTab]
    );
    const translations: Record<string, LocalizedArticleTranslation> = {};
    LANGUAGE_OPTIONS.forEach((opt) => {
      if (opt.code !== 'ar' && langPack[opt.code].title.trim()) {
        translations[opt.code] = buildTranslationBlock(langPack[opt.code]);
      }
    });

    const payload = {
      sectionId,
      format,
      channelId,
      countryCode,
      imageUrl,
      videoUrl: videoUrl.trim() || undefined,
      audioUrl: audioUrl.trim() || undefined,
      isBreaking,
      isNowUpdate,
      isLead,
      scheduledFor,
      publishedAt: scheduledFor.slice(0, 10),
      publishedTime: scheduledFor.slice(11, 16) || '12:00',
      status: isStaff ? articleStatus : 'under_review',
      readTimeMinutes: 4,
      relatedIds: ['dz-constantine3-journalism-lab'],
      ar: arEntry,
      translations,
    };

    try {
      setErrorMsg('');
      const url = editingId
        ? `/api/cms/articles/${editingId}`
        : '/api/articles';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatusMsg(ext.statusPublished);
        setEditingId(null);
        setLangPack(EMPTY_LANG_PACK);
        loadCmsState();
        onRefreshData();
        setActiveTab('articles');
      } else {
        setErrorMsg(
          language === 'ar'
            ? 'تعذّر حفظ المقال حالياً.'
            : 'Could not save the article right now.'
        );
      }
    } catch {
      setErrorMsg(
        language === 'ar'
          ? 'خطأ في الاتصال أثناء حفظ المقال.'
          : 'Network error while saving the article.'
      );
    } finally {
      setSavingArticle(false);
    }
  };

  const showActionError = () => {
    setErrorMsg(
      language === 'ar'
        ? 'تعذّر إتمام الإجراء بسبب انقطاع الاتصال بالخادم.'
        : 'Action could not be completed due to a connection issue.'
    );
  };

  const quickToggleArticleFlag = async (
    art: Article,
    flag: 'isBreaking' | 'isNowUpdate' | 'isLead'
  ) => {
    if (!token) return;
    try {
      setErrorMsg('');
      const res =
        flag === 'isLead'
          ? await fetch('/api/cms/site-controls', {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ leadArticleId: art.id }),
            })
          : await fetch(`/api/cms/articles/${art.id}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ [flag]: !art[flag] }),
            });
      if (!res.ok) {
        showActionError();
        return;
      }
      onRefreshData();
    } catch {
      showActionError();
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!token || !isStaff) return;
    try {
      setErrorMsg('');
      const res = await fetch(`/api/cms/articles/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        showActionError();
        return;
      }
      loadCmsState();
      onRefreshData();
    } catch {
      showActionError();
    }
  };

  const handleWorkflowStatus = async (id: string, status: ArticleStatus) => {
    if (!token || !isStaff) return;
    try {
      setErrorMsg('');
      const res = await fetch(`/api/cms/articles/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        showActionError();
        return;
      }
      loadCmsState();
      onRefreshData();
    } catch {
      showActionError();
    }
  };

  const handleCommentAction = async (
    articleId: string,
    commentId: string,
    action: 'approve' | 'hide' | 'delete'
  ) => {
    if (!token || !isStaff) return;
    try {
      setErrorMsg('');
      const res = await fetch(`/api/cms/comments/${articleId}/${commentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action }),
      });
      if (!res.ok) {
        showActionError();
        return;
      }
      loadCmsState();
    } catch {
      showActionError();
    }
  };

  const handleUpdateEcon = async (
    indicatorId: string,
    valueDisplay: string,
    changeDisplay: string
  ) => {
    if (!token || !isStaff) return;
    const nextOverrides: SiteOverrides = {
      ...siteOverrides,
      economicOverrides: {
        ...siteOverrides.economicOverrides,
        [indicatorId]: {
          valueDisplay,
          changeDisplay,
          isPositive: !changeDisplay.startsWith('-'),
        },
      },
    };
    onUpdateSiteOverrides(nextOverrides);
    try {
      setErrorMsg('');
      const res = await fetch('/api/cms/site-controls', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          economicOverrides: nextOverrides.economicOverrides,
        }),
      });
      if (!res.ok) showActionError();
    } catch {
      showActionError();
    }
  };

  const handleToggleHotspot = async (country: string) => {
    if (!token || !isStaff) return;
    const curr = siteOverrides.mapHotspotOverrides[country]?.isFlashpoint ?? false;
    const nextOverrides: SiteOverrides = {
      ...siteOverrides,
      mapHotspotOverrides: {
        ...siteOverrides.mapHotspotOverrides,
        [country]: {
          ...(siteOverrides.mapHotspotOverrides[country] || {}),
          isFlashpoint: !curr,
        },
      },
    };
    onUpdateSiteOverrides(nextOverrides);
    try {
      setErrorMsg('');
      const res = await fetch('/api/cms/site-controls', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mapHotspotOverrides: nextOverrides.mapHotspotOverrides,
        }),
      });
      if (!res.ok) showActionError();
    } catch {
      showActionError();
    }
  };

  const topViewedArticles = [...articles]
    .map((a) => ({
      article: a,
      views: analytics.articleViews[a.id] || 420,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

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

        <span className="text-xs font-bold px-3 py-1 bg-slate-900 text-sky-400 border border-slate-700">
          {user.name} ·{' '}
          {user.role === 'pending_contributor'
            ? ext.roleLabels.contributor
            : ext.roleLabels[user.role]}
        </span>
      </div>

      {/* CMS Header Banner */}
      <div className="bg-slate-950 text-white border border-slate-800 p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
          <LayoutDashboard className="w-4 h-4" />
          <span>{ext.studioNavBtn}</span>
        </div>
        <h1 className="text-2xl font-bold">{ext.studioTitle}</h1>
        <p className="text-xs sm:text-sm text-slate-300">{ext.studioSubtitle}</p>

        {/* Studio Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-3">
          {(
            [
              { id: 'articles', icon: FileText, label: ext.studioTabs.articles },
              { id: 'editor', icon: Edit3, label: ext.studioTabs.editor },
              { id: 'workflow', icon: ShieldCheck, label: ext.studioTabs.workflow },
              { id: 'comments', icon: MessageSquare, label: ext.studioTabs.comments },
              { id: 'siteControls', icon: Sliders, label: ext.studioTabs.siteControls },
              { id: 'analytics', icon: BarChart2, label: ext.studioTabs.analytics },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-sky-600 text-white border-sky-500'
                    : 'border-slate-700 text-slate-300 hover:border-sky-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {statusMsg && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{statusMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs font-bold text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2"
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg('')}
            className="text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
          >
            {language === 'ar' ? 'إغلاق' : 'Dismiss'}
          </button>
        </div>
      )}

      {/* TAB 1: Live Articles & Breaking Ticker Manager */}
      {activeTab === 'articles' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {ext.studioTabs.articles} ({articles.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setLangPack(EMPTY_LANG_PACK);
                setActiveTab('editor');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.publishArticleBtn}</span>
            </button>
          </div>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto">
            {articles.map((art) => {
              const loc = getLocalizedArticle(art, language);
              const isHero =
                siteOverrides.leadArticleId === art.id ||
                (!siteOverrides.leadArticleId && art.isLead);
              return (
                <div
                  key={art.id}
                  className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="text-blue-700 dark:text-sky-400">
                        {t.sections[art.sectionId]}
                      </span>
                      <span>·</span>
                      <span className="text-slate-500">
                        {t.formats[art.format]}
                      </span>
                      {art.isBreaking && (
                        <span className="px-1.5 py-0.5 bg-red-700 text-white text-[10px]">
                          {ext.toggleBreaking}
                        </span>
                      )}
                      {isHero && (
                        <span className="px-1.5 py-0.5 bg-amber-600 text-white text-[10px]">
                          {ext.pinnedHero}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(art.id)}
                      className="text-start font-bold text-sm text-slate-900 dark:text-white hover:text-blue-700 cursor-pointer"
                    >
                      {loc.title}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => quickToggleArticleFlag(art, 'isLead')}
                      className={`px-2 py-1 border cursor-pointer inline-flex items-center gap-1 ${
                        isHero
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Pin className="w-3 h-3" />
                      <span>{ext.pinHero}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => quickToggleArticleFlag(art, 'isBreaking')}
                      className={`px-2 py-1 border cursor-pointer inline-flex items-center gap-1 ${
                        art.isBreaking
                          ? 'bg-red-700 text-white border-red-700'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Flame className="w-3 h-3" />
                      <span>{ext.toggleBreaking}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => quickToggleArticleFlag(art, 'isNowUpdate')}
                      className={`px-2 py-1 border cursor-pointer inline-flex items-center gap-1 ${
                        art.isNowUpdate
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Radio className="w-3 h-3" />
                      <span>{ext.toggleNow}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => loadArticleIntoEditor(art)}
                      className="px-2 py-1 border border-slate-300 dark:border-slate-700 hover:border-blue-600 text-slate-800 dark:text-slate-200 cursor-pointer inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>{ext.editArticle}</span>
                    </button>

                    {isStaff && (
                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art.id)}
                        className="px-2 py-1 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 hover:bg-red-50 cursor-pointer inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{ext.deleteArticle}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Rich Digital Editing Workspace & 8-Language Sync */}
      {activeTab === 'editor' && (
        <form
          onSubmit={handleSaveEditorArticle}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {editingId ? `${ext.editArticle}: ${editingId}` : t.publishArticleBtn}
            </h2>

            <button
              type="button"
              onClick={handleAutoSync7Languages}
              disabled={syncingLangs || !langPack[editorLangTab].title.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-700 to-sky-600 hover:from-blue-600 hover:to-sky-500 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {syncingLangs ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>{syncingLangs ? ext.syncingLangs : ext.autoSync7Langs}</span>
            </button>
          </div>

          {/* 8-Language Switcher Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {LANGUAGE_OPTIONS.map((opt) => {
              const hasContent = Boolean(langPack[opt.code].title.trim());
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setEditorLangTab(opt.code)}
                  className={`px-3 py-1.5 text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ${
                    editorLangTab === opt.code
                      ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Globe className="w-3 h-3" />
                  <span>{opt.label}</span>
                  {hasContent && <Check className="w-3 h-3 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          {/* Core Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-bold mb-1">
                {t.footerSectionsTitle}
              </label>
              <select
                value={sectionId}
                onChange={(e) =>
                  setSectionId(e.target.value as Exclude<SectionId, 'home'>)
                }
                className="w-full px-2.5 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {NAV_SECTIONS.filter((s) => s.id !== 'home').map((s) => (
                  <option key={s.id} value={s.id}>
                    {t.sections[s.id]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold mb-1">
                {t.footerFormatsTitle}
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as JournalisticFormat)}
                className="w-full px-2.5 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {JOURNALISTIC_FORMATS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {t.formats[f.id]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold mb-1">{t.networkTitle}</label>
              <select
                value={channelId}
                onChange={(e) =>
                  setChannelId(e.target.value as NetworkChannelId)
                }
                className="w-full px-2.5 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {NETWORK_CHANNELS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t.channels[c.id].name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold mb-1">Country / Status</label>
              <div className="flex gap-1.5">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-1/2 px-2 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {Object.entries(t.countries).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
                <select
                  value={articleStatus}
                  onChange={(e) =>
                    setArticleStatus(e.target.value as ArticleStatus)
                  }
                  className="w-1/2 px-2 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="published">{ext.statusPublished}</option>
                  <option value="under_review">{ext.statusUnderReview}</option>
                  <option value="draft">{ext.statusDraft}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Language Text Fields */}
          <div className="space-y-3">
            <input
              type="text"
              required
              value={langPack[editorLangTab].title}
              onChange={(e) => updateCurrentLangField('title', e.target.value)}
              placeholder={`Headline (${editorLangTab})...`}
              className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-bold text-sm"
            />
            <input
              type="text"
              value={langPack[editorLangTab].subheadline}
              onChange={(e) =>
                updateCurrentLangField('subheadline', e.target.value)
              }
              placeholder={`Subheadline (${editorLangTab})...`}
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            />
            <input
              type="text"
              value={langPack[editorLangTab].excerpt}
              onChange={(e) => updateCurrentLangField('excerpt', e.target.value)}
              placeholder={`Excerpt (${editorLangTab})...`}
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            />

            {/* Quick Formatting Bar */}
            <div className="flex flex-wrap gap-2 text-[11px] font-bold">
              <button
                type="button"
                onClick={() =>
                  updateCurrentLangField(
                    'contentText',
                    `${langPack[editorLangTab].contentText}\n\n## Subheading Title`
                  )
                }
                className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 cursor-pointer"
              >
                + ## Heading
              </button>
              <button
                type="button"
                onClick={() =>
                  updateCurrentLangField(
                    'contentText',
                    `${langPack[editorLangTab].contentText}\n\n> Pull quote text`
                  )
                }
                className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 cursor-pointer"
              >
                + &gt; Blockquote
              </button>
              <button
                type="button"
                onClick={() =>
                  updateCurrentLangField(
                    'contentText',
                    `${langPack[editorLangTab].contentText} [Read dossier]`
                  )
                }
                className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Link2 className="w-3 h-3" />
                <span>+ Hyperlink Ref</span>
              </button>
            </div>

            <textarea
              rows={8}
              value={langPack[editorLangTab].contentText}
              onChange={(e) =>
                updateCurrentLangField('contentText', e.target.value)
              }
              placeholder="Write structured paragraphs (separate with blank lines, use ## for headings, > for quotes)..."
              className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm leading-relaxed"
            />
          </div>

          {/* Multimedia, Fact Check, Schedule Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="font-bold flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4 text-blue-700 dark:text-sky-400" />
                <span>Featured Image, Caption & Video/Audio</span>
              </div>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Image URL"
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileUpload}
                className="w-full text-[11px]"
              />
              <input
                type="text"
                value={imageCaption}
                onChange={(e) => setImageCaption(e.target.value)}
                placeholder="Image Caption"
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="Video Embed URL (optional)"
                  className="px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
                <input
                  type="text"
                  value={audioUrl}
                  onChange={(e) => setAudioUrl(e.target.value)}
                  placeholder="Audio URL (optional)"
                  className="px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
            </div>

            <div className="space-y-2.5 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <input
                type="text"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                placeholder="Location (e.g., Constantine / Algeria)"
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              <input
                type="text"
                value={factSource}
                onChange={(e) => setFactSource(e.target.value)}
                placeholder="Fact-check Verified Source"
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              <input
                type="datetime-local"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
                className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              <div className="flex flex-wrap gap-4 pt-1 font-bold">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isLead}
                    onChange={(e) => setIsLead(e.target.checked)}
                  />
                  <span>{ext.pinHero}</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBreaking}
                    onChange={(e) => setIsBreaking(e.target.checked)}
                  />
                  <span>{ext.toggleBreaking}</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNowUpdate}
                    onChange={(e) => setIsNowUpdate(e.target.checked)}
                  />
                  <span>{ext.toggleNow}</span>
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={savingArticle}
            className="px-6 py-2.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            {savingArticle && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{t.publishArticleBtn}</span>
          </button>
        </form>
      )}

      {/* TAB 3: Contributor Workflow & Review Queue */}
      {activeTab === 'workflow' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {ext.studioTabs.workflow} ({cmsQueue.length})
          </h2>
          {cmsQueue.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">
              {t.noResultsTitle}
            </p>
          ) : (
            <div className="space-y-3">
              {cmsQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-bold text-blue-700 dark:text-sky-400">
                      {item.status || 'published'} · {item.author}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.ar?.title || item.title}
                    </h3>
                  </div>

                  {isStaff && (
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => handleWorkflowStatus(item.id, 'draft')}
                        className="px-2.5 py-1 border border-slate-300 dark:border-slate-700 cursor-pointer"
                      >
                        {ext.statusDraft}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleWorkflowStatus(item.id, 'under_review')
                        }
                        className="px-2.5 py-1 border border-amber-500 text-amber-700 dark:text-amber-400 cursor-pointer"
                      >
                        {ext.statusUnderReview}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleWorkflowStatus(item.id, 'published')}
                        className="px-2.5 py-1 bg-emerald-700 text-white cursor-pointer"
                      >
                        {ext.statusPublished}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Comment Moderation Panel */}
      {activeTab === 'comments' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {ext.studioTabs.comments} ({comments.length})
          </h2>
          {comments.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">
              {t.noResultsTitle}
            </p>
          ) : (
            <div className="space-y-2.5">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {c.author} · <span className="text-blue-700">{c.articleId}</span>{' '}
                      ({c.status})
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">{c.body}</p>
                  </div>
                  {isStaff && (
                    <div className="flex gap-1.5 font-bold">
                      <button
                        type="button"
                        onClick={() =>
                          handleCommentAction(c.articleId, c.id, 'approve')
                        }
                        className="px-2 py-1 bg-emerald-700 text-white cursor-pointer"
                      >
                        {ext.approveComment}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCommentAction(c.articleId, c.id, 'hide')
                        }
                        className="px-2 py-1 border border-slate-400 cursor-pointer inline-flex items-center gap-1"
                      >
                        <EyeOff className="w-3 h-3" />
                        <span>{ext.hideComment}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCommentAction(c.articleId, c.id, 'delete')
                        }
                        className="px-2 py-1 border border-red-400 text-red-600 cursor-pointer"
                      >
                        {ext.deleteComment}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: Site Controls (Economic Indicators + Map Hotspots) */}
      {activeTab === 'siteControls' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.econTitle}
            </h2>
            <div className="space-y-2.5 text-xs">
              {ECONOMIC_INDICATORS.map((ind) => {
                const ov = siteOverrides.economicOverrides[ind.id];
                const val = ov?.valueDisplay || ind.valueDisplay;
                const chg = ov?.changeDisplay || ind.changeDisplay;
                return (
                  <div
                    key={ind.id}
                    className="p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                  >
                    <span className="font-bold">{ind.shortNames[language]}</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        defaultValue={val}
                        onBlur={(e) => handleUpdateEcon(ind.id, e.target.value, chg)}
                        className="w-24 px-2 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
                      />
                      <input
                        type="text"
                        defaultValue={chg}
                        onBlur={(e) => handleUpdateEcon(ind.id, val, e.target.value)}
                        className="w-20 px-2 py-1 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.mapFlashpointsLabel}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {Object.entries(t.countries).map(([code, name]) => {
                const active =
                  siteOverrides.mapHotspotOverrides[code]?.isFlashpoint ?? false;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleToggleHotspot(code)}
                    className={`p-2 border font-bold text-start cursor-pointer ${
                      active
                        ? 'bg-red-800 text-white border-red-600'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: Basic Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: ext.studioTabs.articles, value: articles.length },
              {
                label: t.readingList,
                value: analytics.bookmarkEvents,
              },
              {
                label: t.newsletterTag,
                value: newsletterCount,
              },
              {
                label: ext.studioTabs.comments,
                value: comments.length,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4"
              >
                <div className="text-xs text-slate-500">{stat.label}</div>
                <div className="text-2xl font-extrabold text-blue-800 dark:text-sky-400 mt-1">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Top Read Stories
            </h2>
            <div className="space-y-2 text-xs">
              {topViewedArticles.map((row, idx) => {
                const loc = getLocalizedArticle(row.article, language);
                return (
                  <div
                    key={row.article.id}
                    className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2 font-bold">
                      <span className="text-blue-700 dark:text-sky-400">
                        #{idx + 1}
                      </span>
                      <span>{loc.title}</span>
                    </div>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-400 shrink-0">
                      {row.views.toLocaleString()} views
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
