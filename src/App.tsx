import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EXTENDED_UI } from './config/extendedUi';
import { LANGUAGE_OPTIONS } from './config/i18n';
import { ARTICLES as STATIC_ARTICLES, hydrateCustomArticle } from './data/articles';
import {
  Article,
  LanguageCode,
  LineSpacingMode,
  ReaderPreferences,
  ReadingComfortTheme,
  RoutePage,
  SiteOverrides,
  UserAccount,
} from './types/news';
import { AboutPage } from './components/AboutPage';
import { AccountCenterPage } from './components/AccountCenterPage';
import { AdvertisingPage } from './components/AdvertisingPage';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { ArticlePage } from './components/ArticlePage';
import { AuthModal } from './components/AuthModal';
import { BreakingTicker } from './components/BreakingTicker';
import { ContactPage } from './components/ContactPage';
import { DiplomaticDossierPage } from './components/DiplomaticDossierPage';
import { EditorialStudioPage } from './components/EditorialStudioPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingAiOrb } from './components/FloatingAiOrb';
import { Footer } from './components/Footer';
import { ForYouPage } from './components/ForYouPage';
import { GamesHubPage } from './components/GamesHubPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { InteractiveNewsMap } from './components/InteractiveNewsMap';
import { LiveBroadcastModal } from './components/LiveBroadcastModal';
import { MadarCinemaPage } from './components/MadarCinemaPage';
import { MadarLivePage } from './components/MadarLivePage';
import { NowLiveBar } from './components/NowLiveBar';
import { PublishArticlePage } from './components/PublishArticlePage';
import { ReadingListDrawer } from './components/ReadingListDrawer';
import {
  isSeasonalDismissedForSession,
  isWithinSeasonalWindow,
  SeasonalCelebrationOverlay,
  SeasonalErrorBoundary,
} from './components/SeasonalCelebrationOverlay';
import {
  fetchUserAccountFromSupabase,
  isSupabaseConfigured,
  supabase,
} from './lib/supabase';
import {
  safeGetHash,
  safeJsonFetch,
  safeSetHash,
  safeStorage,
} from './utils/safeBrowser';

const DEFAULT_SITE_OVERRIDES: SiteOverrides = {
  deletedArticleIds: [],
  economicOverrides: {},
  mapHotspotOverrides: {},
};

const DEFAULT_PREFS: ReaderPreferences = {
  followedSections: [],
  followedProvinces: [],
  followedAuthors: [],
};

function getSessionId(): string {
  const existing = safeStorage.getItem('madar_session_id');
  if (existing) return existing;
  const created = `sess-${Math.random().toString(36).slice(2, 10)}`;
  safeStorage.setItem('madar_session_id', created);
  return created;
}

function detectPasswordRecoveryInUrl(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const search = window.location.search || '';
    const hash = window.location.hash || '';
    const searchParams = new URLSearchParams(search);
    const hashBody = hash.startsWith('#') ? hash.slice(1) : hash;
    const hashParams = new URLSearchParams(hashBody);

    if (
      searchParams.get('recovery') === '1' ||
      searchParams.get('type') === 'recovery' ||
      hashParams.get('type') === 'recovery' ||
      hash.includes('type=recovery') ||
      search.includes('type=recovery')
    ) {
      return true;
    }

    if (
      (hashParams.has('access_token') || hash.includes('access_token=')) &&
      !hashParams.has('provider_token') &&
      !hash.includes('provider_token=')
    ) {
      return true;
    }

    if (searchParams.has('code')) {
      try {
        if (window.sessionStorage.getItem('madar_expect_recovery') === '1') {
          return true;
        }
      } catch {
        // ignore storage errors
      }
    }
    return false;
  } catch {
    return false;
  }
}

function parseHashToRoute(hash: string): RoutePage {
  const clean = hash.replace(/^#/, '');
  if (
    !clean ||
    clean === 'home' ||
    clean.includes('type=recovery') ||
    clean.includes('access_token=')
  ) {
    return { type: 'home' };
  }
  const [kind, param] = clean.split(':');
  if (kind === 'section' && param) {
    return { type: 'section', sectionId: param as any };
  }
  if (kind === 'format' && param) {
    return { type: 'format', format: decodeURIComponent(param) as any };
  }
  if (kind === 'channel' && param) {
    return { type: 'channel', channelId: param as any };
  }
  if (kind === 'article' && param) {
    return { type: 'article', articleId: param };
  }
  if (kind === 'map') {
    return { type: 'map', countryCode: param };
  }
  if (kind === 'dossier') {
    return { type: 'dossier', focus: param as any };
  }
  if (kind === 'for_you') return { type: 'for_you' };
  if (kind === 'studio') return { type: 'studio' };
  if (kind === 'games') return { type: 'games' };
  if (kind === 'about') return { type: 'about' };
  if (kind === 'contact') return { type: 'contact' };
  if (kind === 'advertising') return { type: 'advertising' };
  if (kind === 'publish') return { type: 'publish' };
  if (kind === 'live_app') return { type: 'live_app' };
  if (kind === 'cinema') return { type: 'cinema' };
  if (kind === 'account') return { type: 'account' };
  return { type: 'home' };
}

function serializeRouteToHash(route: RoutePage): string {
  switch (route.type) {
    case 'home':
      return '#home';
    case 'section':
      return `#section:${route.sectionId}`;
    case 'format':
      return `#format:${encodeURIComponent(route.format)}`;
    case 'channel':
      return `#channel:${route.channelId}`;
    case 'article':
      return `#article:${route.articleId}`;
    case 'map':
      return route.countryCode ? `#map:${route.countryCode}` : '#map';
    case 'dossier':
      return route.focus ? `#dossier:${route.focus}` : '#dossier';
    default:
      return `#${route.type}`;
  }
}

export function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = safeStorage.getItem('madar_lang') as LanguageCode | null;
    if (saved && LANGUAGE_OPTIONS.some((o) => o.code === saved)) {
      return saved;
    }
    return 'ar';
  });

  const [comfortTheme, setComfortTheme] = useState<ReadingComfortTheme>(() => {
    const saved = safeStorage.getItem('madar_comfort_theme');
    if (saved === 'dark' || saved === 'sepia' || saved === 'light') return saved;
    return safeStorage.getItem('madar_theme') === 'dark' ? 'dark' : 'light';
  });

  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>(() => {
    const saved = safeStorage.getItem('madar_font_scale');
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    return 'md';
  });
  const [lineSpacing, setLineSpacing] = useState<LineSpacingMode>(() => {
    const saved = safeStorage.getItem('madar_line_spacing');
    if (saved === 'compact' || saved === 'normal' || saved === 'relaxed') return saved;
    return 'normal';
  });
  const [focusMode, setFocusMode] = useState(false);

  const [route, setRoute] = useState<RoutePage>(() =>
    parseHashToRoute(safeGetHash())
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTriggerTick, setSearchTriggerTick] = useState(0);

  const [customArticles, setCustomArticles] = useState<Article[]>([]);
  const [articleOverrides, setArticleOverrides] = useState<
    Record<string, Partial<Article>>
  >({});
  const [siteOverrides, setSiteOverrides] = useState<SiteOverrides>(
    DEFAULT_SITE_OVERRIDES
  );

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = safeStorage.getItem('madar_saved_ids');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [readerPrefs, setReaderPrefs] = useState<ReaderPreferences>(() => {
    try {
      const raw = safeStorage.getItem('madar_reader_prefs');
      return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const [readProgress, setReadProgress] = useState<Record<string, number>>(() => {
    try {
      const raw = safeStorage.getItem('madar_read_progress');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [readingListOpen, setReadingListOpen] = useState(false);
  const [liveModalOpen, setLiveModalOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const initialRecovery = useRef<boolean>(detectPasswordRecoveryInUrl());
  const [recoveryActive, setRecoveryActive] = useState<boolean>(initialRecovery.current);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(initialRecovery.current);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'recovery'>(
    initialRecovery.current ? 'recovery' : 'login'
  );
  const [celebrationOpen, setCelebrationOpen] = useState(() => {
    try {
      return isWithinSeasonalWindow() && !isSeasonalDismissedForSession();
    } catch {
      return false;
    }
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [token, setToken] = useState<string | null>(() =>
    safeStorage.getItem('madar_auth_token')
  );
  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const raw = safeStorage.getItem('madar_auth_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const ext = EXTENDED_UI[language];

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    const duration = msg.length > 65 ? 7000 : 2800;
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, duration);
  }, []);

  const openAuth = useCallback((mode: 'login' | 'register' | 'recovery' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  // Real site-wide font-size scaling across homepage cards, UI, and article reader views
  useEffect(() => {
    safeStorage.setItem('madar_font_scale', fontScale);
    const rootPx = fontScale === 'sm' ? '14.5px' : fontScale === 'lg' ? '18.25px' : '16px';
    document.documentElement.style.fontSize = rootPx;
    document.documentElement.style.setProperty('--madar-font-scale', rootPx);
  }, [fontScale]);

  const refreshArticles = useCallback(() => {
    safeJsonFetch<{
      articles?: Parameters<typeof hydrateCustomArticle>[0][];
      overrides?: Record<string, Partial<Article>>;
      siteOverrides?: Partial<SiteOverrides>;
    }>('/api/articles').then((res) => {
      if (!res.ok || !res.data) return;
      const data = res.data;
      if (Array.isArray(data.articles)) {
        setCustomArticles(data.articles.map(hydrateCustomArticle));
      }
      if (data.overrides && typeof data.overrides === 'object') {
        setArticleOverrides(data.overrides);
      }
      if (data.siteOverrides && typeof data.siteOverrides === 'object') {
        setSiteOverrides({
          ...DEFAULT_SITE_OVERRIDES,
          ...data.siteOverrides,
        });
      }
    });
  }, []);

  // Merge custom + static articles with CMS overrides, deletion filters & hero pin
  const deletedSet = new Set(siteOverrides.deletedArticleIds || []);
  const combinedRaw: Article[] = [...customArticles, ...STATIC_ARTICLES];
  const dedupedMap = new Map<string, Article>();
  for (const item of combinedRaw) {
    if (!dedupedMap.has(item.id)) {
      dedupedMap.set(item.id, item);
    }
  }
  const allArticles: Article[] = Array.from(dedupedMap.values())
    .filter((art) => !deletedSet.has(art.id))
    .map((art) => {
      const ov = articleOverrides[art.id];
      const merged = ov
        ? {
            ...art,
            ...ov,
            ar: ov.ar ? { ...art.ar, ...ov.ar } : art.ar,
            translations: ov.translations
              ? { ...(art.translations || {}), ...ov.translations }
              : art.translations,
          }
        : art;
      if (siteOverrides.leadArticleId) {
        return {
          ...merged,
          isLead: merged.id === siteOverrides.leadArticleId,
        };
      }
      return merged;
    });

  // Sync HTML dir, lang
  useEffect(() => {
    const opt =
      LANGUAGE_OPTIONS.find((item) => item.code === language) ||
      LANGUAGE_OPTIONS[2];
    document.documentElement.setAttribute('dir', opt.dir);
    document.documentElement.setAttribute('lang', language);
    safeStorage.setItem('madar_lang', language);
  }, [language]);

  // Sync reading comfort theme classes (light / sepia / dark)
  useEffect(() => {
    document.documentElement.classList.remove('dark', 'comfort-sepia');
    if (comfortTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (comfortTheme === 'sepia') {
      document.documentElement.classList.add('comfort-sepia');
    }
    safeStorage.setItem('madar_comfort_theme', comfortTheme);
    safeStorage.setItem('madar_theme', comfortTheme === 'dark' ? 'dark' : 'light');
  }, [comfortTheme]);

  useEffect(() => {
    safeStorage.setItem('madar_line_spacing', lineSpacing);
  }, [lineSpacing]);

  // Listen to browser Back/Forward hash navigation
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHashToRoute(safeGetHash()));
      setFocusMode(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Load articles & CMS overrides on boot
  useEffect(() => {
    refreshArticles();
  }, [refreshArticles]);

  // Sync real Supabase Auth sessions (handles Google OAuth redirects & Email OTP logins)
  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      if (!token) return;
      safeJsonFetch<{ user?: UserAccount }>('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => {
        if (res.ok && res.data?.user) {
          setUser(res.data.user);
          safeStorage.setItem('madar_auth_user', JSON.stringify(res.data.user));
        } else if (res.status === 401 || res.status === 403) {
          setToken(null);
          setUser(null);
          safeStorage.removeItem('madar_auth_token');
          safeStorage.removeItem('madar_auth_user');
        }
      });
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      if (data.session?.user) {
        const acc = await fetchUserAccountFromSupabase(data.session.user);
        if (!mounted) return;
        setUser(acc);
        setToken(data.session.access_token);
        safeStorage.setItem('madar_auth_user', JSON.stringify(acc));
        safeStorage.setItem('madar_auth_token', data.session.access_token);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;
        if (event === 'PASSWORD_RECOVERY') {
          setRecoveryActive(true);
          setAuthModalMode('recovery');
          setAuthModalOpen(true);
          if (session?.user) {
            const acc = await fetchUserAccountFromSupabase(session.user);
            if (!mounted) return;
            setUser(acc);
            setToken(session.access_token);
            safeStorage.setItem('madar_auth_user', JSON.stringify(acc));
            safeStorage.setItem('madar_auth_token', session.access_token);
          }
          return;
        }
        if (event === 'SIGNED_OUT' || !session?.user) {
          setUser(null);
          setToken(null);
          safeStorage.removeItem('madar_auth_user');
          safeStorage.removeItem('madar_auth_token');
          return;
        }
        const acc = await fetchUserAccountFromSupabase(session.user);
        if (!mounted) return;
        setUser(acc);
        setToken(session.access_token);
        safeStorage.setItem('madar_auth_user', JSON.stringify(acc));
        safeStorage.setItem('madar_auth_token', session.access_token);
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const navigate = useCallback((nextPage: RoutePage) => {
    setRoute(nextPage);
    if (nextPage.type !== 'article') {
      setFocusMode(false);
    }
    const nextHash = serializeRouteToHash(nextPage);
    safeSetHash(nextHash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Global keyboard shortcuts (/, Alt+H, Alt+F, Alt+S, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (e.key === 'Escape') {
        setReadingListOpen(false);
        setLiveModalOpen(false);
        setAiChatOpen(false);
        if (!recoveryActive) {
          setAuthModalOpen(false);
        }
        setFocusMode(false);
        return;
      }

      if (isInput) return;

      if (e.key === '/') {
        e.preventDefault();
        setFocusMode(false);
        setSearchTriggerTick((c) => c + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        navigate({ type: 'home' });
      } else if (e.altKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        navigate({ type: 'for_you' });
      } else if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (user && (user.role === 'editor' || user.role === 'admin')) {
          navigate({ type: 'studio' });
        } else {
          openAuth('login');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, user, recoveryActive]);

  // Track article views in backend analytics
  useEffect(() => {
    if (route.type !== 'article' || !route.articleId) return;
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'view',
        articleId: route.articleId,
        sessionId: getSessionId(),
      }),
    }).catch(() => {});
  }, [route]);

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setLanguage(nextLang);
    notify(EXTENDED_UI[nextLang].toastLangChanged);
  };

  const cycleComfortTheme = () => {
    setComfortTheme((prev) => {
      const next: ReadingComfortTheme =
        prev === 'light' ? 'sepia' : prev === 'sepia' ? 'dark' : 'light';
      return next;
    });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const removing = prev.includes(id);
      const next = removing
        ? prev.filter((item) => item !== id)
        : [id, ...prev];
      safeStorage.setItem('madar_saved_ids', JSON.stringify(next));
      notify(removing ? ext.toastRemoved : ext.toastSaved);
      if (!removing) {
        fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'bookmark', sessionId: getSessionId() }),
        }).catch(() => {});
      }
      return next;
    });
  };

  const clearSaved = () => {
    setSavedIds([]);
    safeStorage.setItem('madar_saved_ids', '[]');
  };

  const handleUpdatePrefs = (next: ReaderPreferences) => {
    setReaderPrefs(next);
    safeStorage.setItem('madar_reader_prefs', JSON.stringify(next));
    notify(ext.toastFollowUpdated);
  };

  const handleToggleFollowAuthor = (authorName: string) => {
    const exists = readerPrefs.followedAuthors.includes(authorName);
    const next: ReaderPreferences = {
      ...readerPrefs,
      followedAuthors: exists
        ? readerPrefs.followedAuthors.filter((a) => a !== authorName)
        : [...readerPrefs.followedAuthors, authorName],
    };
    handleUpdatePrefs(next);
  };

  const handleSaveReadProgress = useCallback((articleId: string, pct: number) => {
    setReadProgress((prev) => {
      if ((prev[articleId] || 0) >= pct && pct < 100) return prev;
      const next = { ...prev, [articleId]: pct };
      safeStorage.setItem('madar_read_progress', JSON.stringify(next));
      return next;
    });
  }, []);

  const handleClearReadHistory = useCallback(() => {
    setReadProgress({});
    safeStorage.setItem('madar_read_progress', '{}');
  }, []);

  const handleUpdateUser = useCallback((updated: UserAccount) => {
    setUser(updated);
    safeStorage.setItem('madar_auth_user', JSON.stringify(updated));
  }, []);

  const handleAuthenticated = (acc: UserAccount, authToken: string) => {
    setUser(acc);
    setToken(authToken);
    safeStorage.setItem('madar_auth_user', JSON.stringify(acc));
    safeStorage.setItem('madar_auth_token', authToken);
  };

  const handleLocalSignOut = useCallback(() => {
    setUser(null);
    setToken(null);
    safeStorage.removeItem('madar_auth_user');
    safeStorage.removeItem('madar_auth_token');
    if (route.type === 'publish' || route.type === 'studio' || route.type === 'account') {
      navigate({ type: 'home' });
    }
  }, [route.type, navigate]);

  const handleLogout = () => {
    if (supabase && isSupabaseConfigured) {
      supabase.auth.signOut().catch(() => {});
    }
    handleLocalSignOut();
  };

  const handleRecoveryComplete = useCallback(() => {
    try {
      window.sessionStorage.removeItem('madar_expect_recovery');
    } catch {
      // ignore storage errors
    }
    setRecoveryActive(false);
    setAuthModalMode('login');
    setAuthModalOpen(false);
    try {
      window.history.replaceState(null, '', `${window.location.pathname}#home`);
    } catch {
      // ignore history errors
    }
  }, []);

  const activeArticle =
    route.type === 'article'
      ? allArticles.find((a) => a.id === route.articleId) || allArticles[0]
      : null;

  const savedArticlesList = allArticles.filter((a) => savedIds.includes(a.id));
  const hideChromeForFocus = focusMode && route.type === 'article';

  return (
    <div
      className={`min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors lang-font-${language}`}
    >
      {!hideChromeForFocus && (
        <>
          <Header
            language={language}
            onChangeLanguage={handleLanguageChange}
            comfortTheme={comfortTheme}
            onCycleComfortTheme={cycleComfortTheme}
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
            route={route}
            onNavigate={navigate}
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              if (
                route.type !== 'home' &&
                route.type !== 'section' &&
                route.type !== 'format' &&
                route.type !== 'channel'
              ) {
                navigate({ type: 'home' });
              }
            }}
            searchTriggerTick={searchTriggerTick}
            savedCount={savedIds.length}
            onOpenReadingList={() => setReadingListOpen(true)}
            onOpenLive={() => setLiveModalOpen(true)}
            user={user}
            onOpenAuth={openAuth}
            onLogout={handleLogout}
          />

          <BreakingTicker
            articles={allArticles}
            language={language}
            onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
          />

          <NowLiveBar
            articles={allArticles}
            language={language}
            onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
          />
        </>
      )}

      <main className="flex-1">
        {route.type === 'article' && activeArticle ? (
          <ArticlePage
            article={activeArticle}
            allArticles={allArticles}
            language={language}
            fontScale={fontScale}
            onChangeFontScale={setFontScale}
            lineSpacing={lineSpacing}
            onChangeLineSpacing={setLineSpacing}
            comfortTheme={comfortTheme}
            onChangeComfortTheme={setComfortTheme}
            focusMode={focusMode}
            onToggleFocusMode={() => setFocusMode((f) => !f)}
            isSaved={savedIds.includes(activeArticle.id)}
            onToggleSave={toggleSave}
            isAuthorFollowed={readerPrefs.followedAuthors.includes(
              activeArticle.ar.author
            )}
            onToggleFollowAuthor={handleToggleFollowAuthor}
            savedProgressPct={readProgress[activeArticle.id] || 0}
            onSaveReadProgress={handleSaveReadProgress}
            onNotify={notify}
            onOpenArticle={(id) => navigate({ type: 'article', articleId: id })}
            onNavigateSection={(sectionId) =>
              navigate({ type: 'section', sectionId })
            }
            onNavigateFormat={(format) => navigate({ type: 'format', format })}
            onBackHome={() => navigate({ type: 'home' })}
            user={user}
          />
        ) : route.type === 'for_you' ? (
          <ForYouPage
            language={language}
            articles={allArticles}
            prefs={readerPrefs}
            onUpdatePrefs={handleUpdatePrefs}
            savedIds={savedIds}
            readProgress={readProgress}
            onToggleSave={toggleSave}
            onOpenArticle={(id) => navigate({ type: 'article', articleId: id })}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'studio' ? (
          <EditorialStudioPage
            language={language}
            user={user}
            token={token}
            articles={allArticles}
            siteOverrides={siteOverrides}
            onOpenAuth={() => setAuthModalOpen(true)}
            onRefreshData={refreshArticles}
            onUpdateSiteOverrides={(next) => setSiteOverrides(next)}
            onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'dossier' ? (
          <DiplomaticDossierPage
            articles={allArticles}
            language={language}
            initialFocus={route.focus}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'map' ? (
          <InteractiveNewsMap
            articles={allArticles}
            language={language}
            initialCountryCode={route.countryCode}
            isStandalonePage
            hotspotOverrides={siteOverrides.mapHotspotOverrides}
            onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'games' ? (
          <GamesHubPage
            language={language}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'live_app' ? (
          <MadarLivePage
            language={language}
            onBackHome={() => navigate({ type: 'home' })}
            onOpenCinema={() => navigate({ type: 'cinema' })}
          />
        ) : route.type === 'cinema' ? (
          <MadarCinemaPage
            language={language}
            onBackHome={() => navigate({ type: 'home' })}
            onOpenLiveApp={() => navigate({ type: 'live_app' })}
          />
        ) : route.type === 'about' ? (
          <AboutPage
            language={language}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'contact' ? (
          <ContactPage
            language={language}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'advertising' ? (
          <AdvertisingPage
            language={language}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : route.type === 'account' ? (
          <ErrorBoundary variant="widget">
            <AccountCenterPage
              language={language}
              user={user}
              articles={allArticles}
              savedIds={savedIds}
              readProgress={readProgress}
              fontScale={fontScale}
              comfortTheme={comfortTheme}
              onChangeLanguage={handleLanguageChange}
              onChangeFontScale={setFontScale}
              onChangeComfortTheme={setComfortTheme}
              onToggleSave={toggleSave}
              onClearReadHistory={handleClearReadHistory}
              onUpdateUser={handleUpdateUser}
              onLogout={handleLogout}
              onLocalSignOut={handleLocalSignOut}
              onOpenAuth={openAuth}
              onNavigate={navigate}
              onNotify={notify}
            />
          </ErrorBoundary>
        ) : route.type === 'publish' ? (
          <PublishArticlePage
            language={language}
            user={user}
            token={token}
            onOpenAuth={() => setAuthModalOpen(true)}
            onPublished={(art) => {
              setCustomArticles((prev) => [hydrateCustomArticle(art), ...prev]);
              refreshArticles();
            }}
            onBackHome={() => navigate({ type: 'home' })}
          />
        ) : (
          <HomePage
            articles={allArticles}
            language={language}
            route={route}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            savedIds={savedIds}
            siteOverrides={siteOverrides}
            onToggleSave={toggleSave}
            onNavigate={navigate}
          />
        )}
      </main>

      {!hideChromeForFocus && (
        <Footer
          language={language}
          user={user}
          onNavigate={navigate}
          onOpenCelebration={() => setCelebrationOpen(true)}
        />
      )}

      <ReadingListDrawer
        open={readingListOpen}
        onClose={() => setReadingListOpen(false)}
        language={language}
        articles={savedArticlesList}
        onOpenArticle={(id) => navigate({ type: 'article', articleId: id })}
        onRemoveArticle={toggleSave}
        onClearAll={clearSaved}
      />

      <LiveBroadcastModal
        open={liveModalOpen}
        onClose={() => setLiveModalOpen(false)}
        language={language}
        articles={allArticles}
        onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
      />

      <ErrorBoundary variant="widget" fallback={null}>
        <AiAssistantDrawer
          open={aiChatOpen}
          onClose={() => setAiChatOpen(false)}
          language={language}
          articles={allArticles}
          onSelectArticle={(id) => navigate({ type: 'article', articleId: id })}
          onNavigate={navigate}
        />
      </ErrorBoundary>

      <ErrorBoundary variant="widget" fallback={null}>
        <AuthModal
          open={authModalOpen}
          initialMode={recoveryActive ? 'recovery' : authModalMode}
          onClose={() => {
            if (!recoveryActive) setAuthModalOpen(false);
          }}
          onRecoveryComplete={handleRecoveryComplete}
          language={language}
          onAuthenticated={handleAuthenticated}
          onNotify={notify}
        />
      </ErrorBoundary>

      {!hideChromeForFocus && !aiChatOpen && (
        <ErrorBoundary variant="widget" fallback={null}>
          <FloatingAiOrb
            language={language}
            onOpen={() => setAiChatOpen(true)}
          />
        </ErrorBoundary>
      )}

      <SeasonalErrorBoundary>
        <SeasonalCelebrationOverlay
          open={celebrationOpen}
          language={language}
          onClose={() => setCelebrationOpen(false)}
        />
      </SeasonalErrorBoundary>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 end-4 sm:end-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-sky-600 text-white text-xs font-bold shadow-xl border border-slate-700 dark:border-sky-400"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-white shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
