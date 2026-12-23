import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  FileSearch,
  Link2,
  ListChecks,
  Loader2,
  Maximize2,
  MessageSquare,
  Minimize2,
  Printer,
  Share2,
  Sparkles,
  UserPlus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EXTENDED_UI } from '../config/extendedUi';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import {
  Article,
  LanguageCode,
  LineSpacingMode,
  ReadingComfortTheme,
  UserAccount,
} from '../types/news';
import { safeGetHref, safeJsonFetch } from '../utils/safeBrowser';
import { ArticleMedia } from './ArticleMedia';
import { AudiovisualPlayer } from './AudiovisualPlayer';
import { NewsroomBrief2027Panel } from './JournalismVerificationPanel';
import { NewsCard } from './NewsCard';

interface ArticlePageProps {
  article: Article;
  allArticles: Article[];
  language: LanguageCode;
  fontScale: 'sm' | 'md' | 'lg';
  onChangeFontScale: (s: 'sm' | 'md' | 'lg') => void;
  lineSpacing: LineSpacingMode;
  onChangeLineSpacing: (l: LineSpacingMode) => void;
  comfortTheme: ReadingComfortTheme;
  onChangeComfortTheme: (c: ReadingComfortTheme) => void;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  isAuthorFollowed: boolean;
  onToggleFollowAuthor: (authorName: string) => void;
  savedProgressPct: number;
  onSaveReadProgress: (articleId: string, pct: number) => void;
  onNotify: (msg: string) => void;
  onOpenArticle: (id: string) => void;
  onNavigateSection: (sectionId: Exclude<Article['sectionId'], 'home'>) => void;
  onNavigateFormat: (format: Article['format']) => void;
  onBackHome: () => void;
  user: UserAccount | null;
}

interface CommentItem {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export function ArticlePage({
  article,
  allArticles,
  language,
  fontScale,
  onChangeFontScale,
  lineSpacing,
  onChangeLineSpacing,
  comfortTheme,
  onChangeComfortTheme,
  focusMode,
  onToggleFocusMode,
  isSaved,
  onToggleSave,
  isAuthorFollowed,
  onToggleFollowAuthor,
  savedProgressPct,
  onSaveReadProgress,
  onNotify,
  onOpenArticle,
  onNavigateSection,
  onNavigateFormat,
  onBackHome,
  user,
}: ArticlePageProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const loc = getLocalizedArticle(article, language);

  const [progress, setProgress] = useState(0);
  const [showResumeBanner, setShowResumeBanner] = useState(false);
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [audioRate, setAudioRate] = useState<number>(1);
  const [anatomyOpen, setAnatomyOpen] = useState(false);

  // AI Quick Summary state
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryText, setSummaryText] = useState('');

  // Comments state
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [commentAuthor, setCommentAuthor] = useState(user?.name || '');
  const [commentBody, setCommentBody] = useState('');
  const [postingComment, setPostingComment] = useState(false);

  useEffect(() => {
    setSummaryOpen(false);
    setSummaryText('');
    setAnatomyOpen(false);
    setShowResumeBanner(savedProgressPct >= 12 && savedProgressPct < 92);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }

    safeJsonFetch<{ comments?: CommentItem[] }>(`/api/comments/${article.id}`).then(
      (res) => {
        if (res.ok && Array.isArray(res.data?.comments)) {
          setComments(res.data.comments);
        }
      }
    );
  }, [article.id, savedProgressPct]);

  useEffect(() => {
    if (user?.name && !commentAuthor) {
      setCommentAuthor(user.name);
    }
  }, [user, commentAuthor]);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(100, Math.round((window.scrollY / total) * 100));
      setProgress(pct);
      if (pct > 5) {
        onSaveReadProgress(article.id, pct);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.id, onSaveReadProgress]);

  const handleResumeScroll = () => {
    const total =
      document.documentElement.scrollHeight - window.innerHeight;
    if (total > 0) {
      window.scrollTo({
        top: Math.round((savedProgressPct / 100) * total),
        behavior: 'smooth',
      });
    }
    setShowResumeBanner(false);
  };

  const handleCopyLink = () => {
    const url = safeGetHref();
    if (url) {
      navigator.clipboard?.writeText(url).catch(() => {});
    }
    setCopied(true);
    onNotify(ext.toastCopied);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: loc.title,
          text: loc.subheadline,
          url: safeGetHref(),
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopyLink();
  };

  const startSpeech = (rateVal: number) => {
    if (!('speechSynthesis' in window)) return;
    const plainBody = loc.content
      .map((b) => {
        if (b.type === 'paragraph') {
          return b.segments.map((s) => s.text).join(' ');
        }
        if (b.type === 'subheading') return b.text;
        if (b.type === 'quote') return b.text;
        if (b.type === 'qa') return `${b.question} ${b.answer}`;
        return '';
      })
      .join(' ');

    const utterance = new SpeechSynthesisUtterance(
      `${loc.title}. ${loc.subheadline}. ${plainBody}`
    );
    const voiceLangMap: Record<LanguageCode, string> = {
      ar: 'ar-SA',
      fr: 'fr-FR',
      en: 'en-US',
      es: 'es-ES',
      tr: 'tr-TR',
      zh: 'zh-CN',
      zgh_latin: 'fr-FR',
      zgh_tifinagh: 'ar-SA',
    };
    utterance.lang = voiceLangMap[language];
    utterance.rate = rateVal;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    startSpeech(audioRate);
  };

  const handleSpeedChange = (newRate: number) => {
    setAudioRate(newRate);
    if (speaking) {
      startSpeech(newRate);
    }
  };

  const toggleAiSummary = async () => {
    if (summaryOpen) {
      setSummaryOpen(false);
      return;
    }
    setSummaryOpen(true);
    if (summaryText) return;
    setSummaryLoading(true);

    const bodyText = loc.content
      .map((b) =>
        b.type === 'paragraph'
          ? b.segments.map((s) => s.text).join(' ')
          : b.type === 'subheading'
            ? b.text
            : ''
      )
      .join('\n');

    try {
      const res = await safeJsonFetch<{ summary?: string }>('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: loc.title,
          content: bodyText,
          language,
        }),
      });
      if (res.ok && res.data?.summary) {
        setSummaryText(res.data.summary);
      } else {
        setSummaryText(
          loc.editorialAnatomy.keyTakeaways.map((k) => `• ${k}`).join('\n') ||
            loc.subheadline
        );
      }
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentBody.trim() || postingComment) return;
    setPostingComment(true);
    try {
      const res = await safeJsonFetch<{ comment?: CommentItem }>(
        `/api/comments/${article.id}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            author: commentAuthor.trim() || user?.name || 'Madar Reader',
            body: commentBody.trim(),
          }),
        }
      );
      if (res.ok && res.data?.comment) {
        setComments((prev) => [res.data!.comment!, ...prev]);
        setCommentBody('');
      }
    } finally {
      setPostingComment(false);
    }
  };

  const sizeClass =
    fontScale === 'sm' ? 'text-sm' : fontScale === 'lg' ? 'text-lg' : 'text-base';
  const lineClass =
    lineSpacing === 'compact'
      ? 'leading-normal'
      : lineSpacing === 'relaxed'
        ? 'leading-loose'
        : 'leading-relaxed';

  const currentIdx = allArticles.findIndex((a) => a.id === article.id);
  const nextArticle =
    currentIdx !== -1
      ? allArticles[(currentIdx + 1) % allArticles.length]
      : allArticles[0];
  const nextLoc = nextArticle ? getLocalizedArticle(nextArticle, language) : null;

  const relatedArticles = allArticles.filter(
    (a) => article.relatedIds.includes(a.id) && a.id !== article.id
  );
  const moreInSection = allArticles
    .filter((a) => a.sectionId === article.sectionId && a.id !== article.id)
    .slice(0, 3);

  const isRtl =
    LANGUAGE_OPTIONS.find((item) => item.code === language)?.dir === 'rtl';

  return (
    <div className="relative">
      {/* Reading Progress Bar */}
      <div
        className="fixed top-0 inset-x-0 h-1 bg-slate-200 dark:bg-slate-800 z-50 print:hidden"
        aria-hidden="true"
      >
        <div
          className="h-full bg-blue-700 dark:bg-sky-400 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Focus Mode Exit Bar */}
      {focusMode && (
        <div className="fixed bottom-4 start-4 z-50 flex items-center gap-2 bg-slate-950/95 text-white px-4 py-2 border border-slate-700 shadow-2xl text-xs print:hidden">
          <button
            type="button"
            onClick={onToggleFocusMode}
            className="inline-flex items-center gap-1.5 font-bold text-sky-400 hover:text-white cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>{ext.focusModeExit}</span>
          </button>
          <span className="text-slate-600">|</span>
          <span>{progress}%</span>
        </div>
      )}

      {/* Smooth Back to Top Floating Button */}
      {progress > 20 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={ext.backToTop}
          title={ext.backToTop}
          className="fixed bottom-22 end-5 sm:bottom-24 sm:end-6 z-30 w-10 h-10 rounded-full flex items-center justify-center bg-blue-700 hover:bg-blue-600 text-white shadow-lg border border-sky-400/40 cursor-pointer print:hidden"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <article
        className={`mx-auto px-4 sm:px-6 py-8 space-y-6 transition-all ${
          focusMode ? 'max-w-3xl' : 'max-w-4xl'
        }`}
      >
        {/* Resume Reading Prompt */}
        {showResumeBanner && (
          <div className="bg-blue-50 dark:bg-sky-950/50 border border-blue-300 dark:border-sky-800 px-4 py-2.5 flex items-center justify-between gap-3 text-xs print:hidden">
            <span className="font-bold text-blue-900 dark:text-sky-200">
              {ext.resumeReading} ({savedProgressPct}%)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResumeScroll}
                className="px-3 py-1 bg-blue-700 text-white font-bold cursor-pointer"
              >
                {ext.resumeReading} →
              </button>
              <button
                type="button"
                onClick={() => setShowResumeBanner(false)}
                className="text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Top Breadcrumbs */}
        {!focusMode && (
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs print:hidden">
            <div className="flex items-center flex-wrap gap-2 font-bold">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
              >
                <ArrowRight
                  className={`w-4 h-4 ${isRtl ? '' : 'rotate-180'}`}
                />
                <span>{t.backHome}</span>
              </button>
              <span className="text-slate-400">/</span>
              <button
                type="button"
                onClick={() => onNavigateSection(article.sectionId)}
                className="text-slate-700 dark:text-slate-300 hover:text-blue-700 cursor-pointer"
              >
                {t.sections[article.sectionId]}
              </button>
              <span className="text-slate-400">/</span>
              <button
                type="button"
                onClick={() => onNavigateFormat(article.format)}
                className="text-blue-800 dark:text-sky-300 hover:underline cursor-pointer"
              >
                {t.formats[article.format]}
              </button>
            </div>

            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {loc.location}
            </span>
          </div>
        )}

        {/* Main Headline & Subheadline */}
        <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-blue-800 dark:text-sky-400">
            <span>{t.sections[article.sectionId]}</span>
            <span>·</span>
            <span>{t.formats[article.format]}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 font-normal">
              <Clock className="w-3.5 h-3.5" />
              {article.readTimeMinutes} {t.minutesRead}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            {loc.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {loc.subheadline}
          </p>

          {/* Author + Follow Author + Timestamp */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center flex-wrap gap-2">
              <span className="font-bold text-slate-900 dark:text-white">
                {loc.author}
              </span>
              <span>— {loc.authorRole}</span>
              <button
                type="button"
                onClick={() => onToggleFollowAuthor(loc.author)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 border font-bold cursor-pointer ${
                  isAuthorFollowed
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'border-slate-300 dark:border-slate-700 hover:border-blue-600'
                }`}
              >
                {isAuthorFollowed ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <UserPlus className="w-3 h-3" />
                )}
                <span>{ext.followAuthors}</span>
              </button>
            </div>
            <div>
              {t.publishedOn} {article.publishedAt} {t.atHour}{' '}
              {article.publishedTime}
            </div>
          </div>
        </header>

        {/* 2027 Journalism Brief, Verification Badge, Audio Trigger & Fact-Check Timeline */}
        <NewsroomBrief2027Panel
          article={article}
          language={language}
          keyTakeaways={loc.editorialAnatomy?.keyTakeaways || []}
          factSource={loc.factCheck?.sourceName || loc.sourceLabel || t.siteName}
          isSaved={isSaved}
          onToggleSave={() => onToggleSave(article.id)}
          onListenAudio={toggleSpeech}
          minutesReadLabel={t.minutesRead}
        />

        {/* Interactive Reader Comfort & Tools Bar */}
        <div className="bg-slate-50 dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-3 space-y-2.5 text-xs print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {/* AI Summary */}
              <button
                type="button"
                onClick={toggleAiSummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 hover:bg-blue-600 text-white font-bold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{summaryOpen ? t.aiSummaryHide : t.aiSummaryBtn}</span>
              </button>

              {/* Editorial Anatomy Inspector */}
              <button
                type="button"
                onClick={() => setAnatomyOpen((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-bold cursor-pointer ${
                  anatomyOpen
                    ? 'bg-slate-900 dark:bg-sky-500 text-white border-slate-900'
                    : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-600'
                }`}
              >
                <FileSearch className="w-3.5 h-3.5" />
                <span>
                  {anatomyOpen ? t.anatomyToggleClose : t.anatomyToggleOpen}
                </span>
              </button>

              {/* Focus Mode Toggle */}
              <button
                type="button"
                onClick={onToggleFocusMode}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-bold cursor-pointer ${
                  focusMode
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-600'
                }`}
              >
                {focusMode ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {focusMode ? ext.focusModeExit : ext.focusModeEnter}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onToggleSave(article.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 border font-bold cursor-pointer ${
                  isSaved
                    ? 'border-blue-700 bg-blue-50 dark:bg-sky-950/50 text-blue-700 dark:text-sky-300'
                    : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                />
                <span>{isSaved ? t.savedBtn : t.saveBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? t.linkCopied : t.copyLink}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label={t.share}
                className="p-1.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                title={t.printOffline}
                aria-label={t.printOffline}
                className="p-1.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Second Comfort Row: Font Size, Line Spacing, Light/Sepia/Dark, Audio Speed */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              {/* TTS Audio + Speed Pills */}
              <button
                type="button"
                onClick={toggleSpeech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
              >
                {speaking ? (
                  <VolumeX className="w-3.5 h-3.5 text-red-600" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" />
                )}
                <span>{speaking ? t.stopAudio : t.listenAudio}</span>
              </button>

              <div className="inline-flex items-center border border-slate-300 dark:border-slate-700 divide-x divide-slate-300 dark:divide-slate-700">
                {[0.75, 1, 1.25, 1.5].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => handleSpeedChange(spd)}
                    className={`px-1.5 py-1 text-[11px] font-bold cursor-pointer ${
                      audioRate === spd
                        ? 'bg-blue-700 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Font Size */}
              <div className="inline-flex border border-slate-300 dark:border-slate-700 divide-x divide-slate-300 dark:divide-slate-700">
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => onChangeFontScale(sz)}
                    className={`px-2 py-1 font-bold cursor-pointer ${
                      fontScale === sz
                        ? 'bg-blue-700 text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>

              {/* Line Spacing */}
              <div className="inline-flex border border-slate-300 dark:border-slate-700 divide-x divide-slate-300 dark:divide-slate-700">
                {(
                  [
                    { id: 'compact', label: ext.spacingCompact },
                    { id: 'normal', label: ext.spacingNormal },
                    { id: 'relaxed', label: ext.spacingRelaxed },
                  ] as const
                ).map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onChangeLineSpacing(sp.id)}
                    className={`px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                      lineSpacing === sp.id
                        ? 'bg-slate-900 dark:bg-sky-500 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>

              {/* Surface Tint: Light / Sepia / Dark */}
              <div className="inline-flex border border-slate-300 dark:border-slate-700 divide-x divide-slate-300 dark:divide-slate-700">
                <button
                  type="button"
                  onClick={() => onChangeComfortTheme('light')}
                  className={`px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                    comfortTheme === 'light'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t.lightMode}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeComfortTheme('sepia')}
                  className={`px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                    comfortTheme === 'sepia'
                      ? 'bg-amber-700 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {ext.sepiaModeLabel}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeComfortTheme('dark')}
                  className={`px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                    comfortTheme === 'dark'
                      ? 'bg-slate-950 text-sky-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t.darkMode}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Summary Drawer Card */}
        {summaryOpen && (
          <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-300 dark:border-sky-800 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-800 dark:text-sky-300">
              <Sparkles className="w-4 h-4" />
              <span>{t.aiSummaryHeading}</span>
            </div>
            {summaryLoading ? (
              <div className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.aiSummaryLoading}</span>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {summaryText}
              </p>
            )}
          </div>
        )}

        {/* Editorial Anatomy & Editing Standards Inspector */}
        {anatomyOpen && (
          <div className="bg-slate-950 text-slate-100 border border-sky-700 p-5 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-bold text-sky-400">
              <Eye className="w-4 h-4" />
              <span>{t.anatomyTitle}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-slate-900 border border-slate-800">
                <div className="text-sky-400 font-bold mb-1">
                  {t.formats[article.format]}
                </div>
                <p className="text-slate-300">
                  {loc.editorialAnatomy.headlineRule}
                </p>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800">
                <div className="text-sky-400 font-bold mb-1">Lead & Structure</div>
                <p className="text-slate-300">
                  {loc.editorialAnatomy.leadStructure}
                </p>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800">
                <div className="text-sky-400 font-bold mb-1">
                  Scannability & Hyperlinks ({loc.editorialAnatomy.hyperlinksCount})
                </div>
                <p className="text-slate-300">
                  {loc.editorialAnatomy.scannabilityNote}
                </p>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800">
                <div className="text-sky-400 font-bold mb-1">{t.factCheckTitle}</div>
                <p className="text-slate-300">{loc.factCheck.editingNotes}</p>
              </div>
            </div>
          </div>
        )}

        {/* Featured Media */}
        <figure className="space-y-2">
          <ArticleMedia
            src={article.imageUrl}
            alt={loc.title}
            aspectClass="aspect-[16/9]"
            categoryLabel={t.sections[article.sectionId]}
            location={loc.location}
          />
          {loc.imageCaption && (
            <figcaption className="text-xs text-slate-500 dark:text-slate-400 border-s-2 border-blue-700 ps-2">
              {loc.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Playable Audio Bulletin & Visual Broadcast Newsreel on every article */}
        <AudiovisualPlayer article={article} loc={loc} language={language} />

        {/* Quick TL;DR Highlights Box + Fact Check Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <h2 className="text-xs font-bold text-blue-800 dark:text-sky-400 flex items-center gap-1.5">
              <ListChecks className="w-4 h-4" />
              <span>{ext.tldrTitle}</span>
            </h2>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
              {loc.editorialAnatomy.keyTakeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 space-y-1.5 text-xs">
            <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.factCheckTitle}</span>
            </div>
            <p className="font-bold text-slate-900 dark:text-white">
              {loc.factCheck.status}
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              {loc.factCheck.sourceName}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t.verifiedDate}: {loc.factCheck.verifiedAt}
            </p>
          </div>
        </div>

        {/* Chronological Live Updates Timeline (if present) */}
        {loc.liveUpdates && loc.liveUpdates.length > 0 && (
          <div className="bg-red-50/60 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60 p-4 space-y-3">
            <div className="text-xs font-bold text-red-700 dark:text-red-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span>{t.timelineUpdatesTitle}</span>
            </div>
            <div className="space-y-2.5 border-s-2 border-red-300 dark:border-red-800 ps-4">
              {loc.liveUpdates.map((up) => (
                <div
                  key={`${up.time}-${up.headline}`}
                  className="text-xs space-y-0.5"
                >
                  <span className="font-bold text-red-700 dark:text-red-400">
                    {up.time} — {up.headline}
                  </span>
                  <p className="text-slate-700 dark:text-slate-300">{up.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full Article Body */}
        <div
          className={`space-y-5 text-slate-800 dark:text-slate-200 ${sizeClass} ${lineClass}`}
        >
          {loc.content.map((block, idx) => {
            if (block.type === 'paragraph') {
              return (
                <p key={idx}>
                  {block.segments.map((seg, sIdx) =>
                    seg.type === 'internal-link' ? (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => onOpenArticle(seg.articleId)}
                        className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 font-bold underline decoration-blue-400 hover:text-blue-900 dark:hover:text-sky-300 mx-1 cursor-pointer"
                      >
                        <Link2 className="w-3.5 h-3.5 inline" />
                        <span>{seg.text}</span>
                      </button>
                    ) : (
                      <span key={sIdx}>{seg.text}</span>
                    )
                  )}
                </p>
              );
            }
            if (block.type === 'subheading') {
              return (
                <h2
                  key={idx}
                  className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white pt-2 border-b border-slate-200 dark:border-slate-800 pb-1.5"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'quote') {
              return (
                <blockquote
                  key={idx}
                  className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-900 sepia-card border-s-4 border-blue-700 dark:border-sky-400 italic space-y-1.5"
                >
                  <p className="text-slate-900 dark:text-white font-semibold">
                    «{block.text}»
                  </p>
                  {block.attribution && (
                    <footer className="text-xs not-italic font-bold text-blue-800 dark:text-sky-400">
                      — {block.attribution}
                    </footer>
                  )}
                </blockquote>
              );
            }
            if (block.type === 'qa') {
              return (
                <div
                  key={idx}
                  className="p-4 bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <p className="font-bold text-blue-800 dark:text-sky-400 text-sm">
                    {block.question}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm">
                    {block.answer}
                  </p>
                  {block.speaker && (
                    <p className="text-[11px] font-bold text-slate-500">
                      {block.speaker}
                    </p>
                  )}
                </div>
              );
            }
            if (block.type === 'investigation_evidence') {
              return (
                <div
                  key={idx}
                  className="p-5 bg-slate-950 text-white border border-slate-800 space-y-3"
                >
                  <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>{block.title}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {block.items.map((ev) => (
                      <div
                        key={ev.label}
                        className="p-3 bg-slate-900 border border-slate-800"
                      >
                        <div className="text-base font-extrabold text-amber-400">
                          {ev.label}
                        </div>
                        <p className="text-xs text-slate-300 mt-1">{ev.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Next Article Progression Box */}
        {nextArticle && nextLoc && (
          <div className="bg-slate-950 text-white border border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <div className="space-y-1 max-w-xl">
              <span className="text-[11px] font-bold text-sky-400">
                {ext.nextArticleBtn}
              </span>
              <h3 className="text-base font-bold">{nextLoc.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenArticle(nextArticle.id)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              {t.readMore} →
            </button>
          </div>
        )}

        {/* Reading Path & Related Dossiers */}
        {!focusMode && relatedArticles.length > 0 && (
          <section className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 print:hidden">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.readingPathTitle} — {t.relatedArticles}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((rel) => (
                <NewsCard
                  key={rel.id}
                  article={rel}
                  language={language}
                  variant="standard"
                  isSaved={false}
                  onToggleSave={onToggleSave}
                  onOpenArticle={onOpenArticle}
                />
              ))}
            </div>
          </section>
        )}

        {/* More in Section */}
        {!focusMode && moreInSection.length > 0 && (
          <section className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 print:hidden">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.moreInSection} ({t.sections[article.sectionId]})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {moreInSection.map((rel) => (
                <NewsCard
                  key={rel.id}
                  article={rel}
                  language={language}
                  variant="compact"
                  isSaved={false}
                  onToggleSave={onToggleSave}
                  onOpenArticle={onOpenArticle}
                />
              ))}
            </div>
          </section>
        )}

        {/* Reader Comments Section */}
        {!focusMode && (
          <section className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 print:hidden">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-700 dark:text-sky-400" />
              <span>
                {t.commentsTitle} ({comments.length})
              </span>
            </h2>

            <form
              onSubmit={handleCommentSubmit}
              className="bg-slate-50 dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-sm"
            >
              <input
                type="text"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                placeholder={t.commentNamePlaceholder}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm"
              />
              <textarea
                required
                rows={3}
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                placeholder={t.commentBodyPlaceholder}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm"
              />
              <button
                type="submit"
                disabled={postingComment}
                className="px-4 py-2 bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold cursor-pointer"
              >
                {t.commentSubmit}
              </button>
            </form>

            <div className="space-y-2.5">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                    <span>{c.author}</span>
                    <span className="text-slate-400 font-normal">
                      {c.createdAt.slice(0, 10)}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
