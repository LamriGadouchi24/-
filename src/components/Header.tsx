import { useState, useEffect, useRef } from 'react';
import {
  Bookmark,
  ChevronDown,
  Compass,
  FilePlus2,
  Film,
  Gamepad2,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Printer,
  Radio,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Tv,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {
  JOURNALISTIC_FORMATS,
  NAV_SECTIONS,
  NETWORK_CHANNELS,
} from '../config/site';
import { AUTH_COPY, EditorialDeskId } from '../config/authCopy';
import { EXTENDED_UI } from '../config/extendedUi';
import { FEATURES_2027_COPY } from '../config/features2027';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import {
  LanguageCode,
  ReadingComfortTheme,
  RoutePage,
  UserAccount,
} from '../types/news';
import { EmblemsBar } from './EmblemsBar';
import { getInitials } from '../lib/identity';
import { LogoMark } from './LogoMark';
import { TripleCalendarBar } from './TripleCalendarBar';

interface HeaderProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  comfortTheme: ReadingComfortTheme;
  onCycleComfortTheme: () => void;
  fontScale: 'sm' | 'md' | 'lg';
  onChangeFontScale: (scale: 'sm' | 'md' | 'lg') => void;
  route: RoutePage;
  onNavigate: (page: RoutePage) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchTriggerTick: number;
  savedCount: number;
  onOpenReadingList: () => void;
  onOpenLive: () => void;
  user: UserAccount | null;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onLogout: () => void;
}

export function Header({
  language,
  onChangeLanguage,
  comfortTheme,
  onCycleComfortTheme,
  fontScale,
  onChangeFontScale,
  route,
  onNavigate,
  searchQuery,
  onSearchChange,
  searchTriggerTick,
  savedCount,
  onOpenReadingList,
  onOpenLive,
  user,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const fCopy = FEATURES_2027_COPY[language] || FEATURES_2027_COPY.ar;
  const authCopy = AUTH_COPY[language] || AUTH_COPY.ar;
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (searchTriggerTick > 0) {
      setSearchOpen(true);
    }
  }, [searchTriggerTick]);

  useEffect(() => {
    if (!profileMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProfileMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [profileMenuOpen]);

  const handlePrint = () => {
    window.print();
  };

  const navigateAndClose = (page: RoutePage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const isEditorOrAdmin =
    user && (user.role === 'admin' || user.role === 'editor');

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 print:hidden">
      {/* Row 0: Direct Single-Click Inline 8-Language Switcher Bar */}
      <nav
        aria-label="Language switcher"
        className="bg-slate-900 dark:bg-black text-slate-300 border-b border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar py-1 gap-0.5 text-[11px] sm:text-xs">
          {LANGUAGE_OPTIONS.map((opt, idx) => {
            const isActive = language === opt.code;
            return (
              <div key={opt.code} className="inline-flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`px-2 py-0.5 whitespace-nowrap transition-colors cursor-pointer rounded-[2px] ${
                    isActive
                      ? 'bg-sky-600 text-white font-bold shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium'
                  }`}
                >
                  {opt.label}
                </button>
                {idx < LANGUAGE_OPTIONS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-slate-600 dark:text-slate-700 select-none px-0.5 text-[10px]"
                  >
                    |
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Row 1: Top Identity, Emblems, Standalone Pages & Reader Toolbar */}
      <div className="bg-slate-950 text-slate-100 dark:bg-slate-950 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Start side: National Emblems + Date + Live + Standalone links */}
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-3.5">
            <EmblemsBar />
            <button
              type="button"
              onClick={onOpenLive}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-red-700 hover:bg-red-600 text-white font-semibold transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <Radio className="w-3 h-3" />
              <span>{t.liveBadge}</span>
            </button>

            <nav
              aria-label="Institutional links"
              className="hidden lg:flex items-center gap-3 text-slate-300 border-s border-slate-700/80 ps-3"
            >
              <button
                type="button"
                onClick={() => navigateAndClose({ type: 'about' })}
                className={`hover:text-white transition-colors cursor-pointer ${
                  route.type === 'about' ? 'text-sky-400 font-semibold' : ''
                }`}
              >
                {t.aboutUs}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose({ type: 'contact' })}
                className={`hover:text-white transition-colors cursor-pointer ${
                  route.type === 'contact' ? 'text-sky-400 font-semibold' : ''
                }`}
              >
                {t.contactUs}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose({ type: 'advertising' })}
                className={`hover:text-white transition-colors cursor-pointer ${
                  route.type === 'advertising' ? 'text-sky-400 font-semibold' : ''
                }`}
              >
                {t.advertising}
              </button>
            </nav>
          </div>

          {/* End side: Comfort Theme, Font Size, Search, Auth/CMS Studio, Reading List */}
          <div className="flex items-center gap-1.5 sm:gap-2">

            {/* Light / Warm Sepia / Dark Comfort Theme Toggle */}
            <button
              type="button"
              onClick={onCycleComfortTheme}
              title={
                comfortTheme === 'dark'
                  ? t.darkMode
                  : comfortTheme === 'sepia'
                    ? ext.sepiaModeLabel
                    : t.lightMode
              }
              aria-label="Cycle theme mode"
              className="px-1.5 py-1 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              {comfortTheme === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-sky-400" />
              ) : comfortTheme === 'sepia' ? (
                <Sun className="w-3.5 h-3.5 text-amber-300" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              )}
            </button>

            {/* Quick Font Size & Offline Print Tools */}
            <div className="hidden sm:inline-flex items-center border border-slate-700 divide-x divide-slate-700">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangeFontScale(sz)}
                  title={
                    sz === 'sm'
                      ? fCopy.fontDecreaseLabel
                      : sz === 'lg'
                        ? fCopy.fontIncreaseLabel
                        : fCopy.fontResetLabel
                  }
                  aria-label={
                    sz === 'sm'
                      ? fCopy.fontDecreaseLabel
                      : sz === 'lg'
                        ? fCopy.fontIncreaseLabel
                        : fCopy.fontResetLabel
                  }
                  className={`px-1.5 py-1 text-[11px] cursor-pointer ${
                    fontScale === sz
                      ? 'bg-sky-600 text-white font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                </button>
              ))}
              <button
                type="button"
                onClick={handlePrint}
                title={t.printOffline}
                aria-label={t.printOffline}
                className="px-1.5 py-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Search Toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={t.searchLabel}
              title={`${t.searchLabel} (/)`}
              className="p-1.5 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {/* Auth / CMS Studio / Contributor Publish / Profile Menu */}
            {user ? (
              <div className="relative inline-flex items-center gap-1" ref={profileMenuRef}>
                {isEditorOrAdmin && (
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ type: 'studio' })}
                    className={`hidden sm:inline-flex items-center gap-1 px-2 py-1 font-semibold transition-colors cursor-pointer ${
                      route.type === 'studio'
                        ? 'bg-amber-600 text-white'
                        : 'bg-sky-600 hover:bg-sky-500 text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>{ext.studioNavBtn}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((v) => !v)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 px-2 py-1 border border-slate-700 hover:border-sky-400 text-slate-100 transition-colors cursor-pointer"
                >
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.displayName || user.name}
                      className="w-4 h-4 rounded-full object-cover shrink-0 border border-slate-500"
                    />
                  ) : (
                    <span className="w-4 h-4 rounded-full bg-sky-600 text-white text-[9px] font-black flex items-center justify-center shrink-0">
                      {getInitials(user.displayName || user.name)}
                    </span>
                  )}
                  <span className="hidden md:inline max-w-[110px] truncate font-semibold">
                    {user.displayName || user.name}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
                </button>

                {profileMenuOpen && (
                  <div
                    role="menu"
                    className="absolute top-full end-0 mt-1.5 w-64 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-3.5 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2.5">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={user.displayName || user.name}
                          className="w-9 h-9 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                        />
                      ) : (
                        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-600 to-blue-800 text-white text-xs font-black flex items-center justify-center shrink-0">
                          {getInitials(user.displayName || user.name)}
                        </span>
                      )}
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-bold truncate">
                          {user.displayName || user.name}
                        </p>
                        {user.username && (
                          <p className="text-[11px] font-mono text-slate-600 dark:text-slate-300 truncate" dir="ltr">
                            @{user.username}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-sky-400">
                          <span>
                            {user.role === 'pending_contributor'
                              ? authCopy.profileMenu.rolePending
                              : ext.roleLabels[
                                  user.role === 'admin' || user.role === 'editor' || user.role === 'contributor'
                                    ? user.role
                                    : 'reader'
                                ]}
                          </span>
                          {user.deskInterest && user.deskInterest in authCopy.desks && (
                            <>
                              <span className="text-slate-300 dark:text-slate-600">•</span>
                              <span className="text-slate-600 dark:text-slate-300">
                                {authCopy.desks[user.deskInterest as EditorialDeskId]}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="py-1 text-xs">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          navigateAndClose({ type: 'account' });
                        }}
                        className="w-full px-3.5 py-2 text-start flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                        <span>{authCopy.profileMenu.profile}</span>
                      </button>

                      {(user.role === 'contributor' || user.role === 'pending_contributor') && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            navigateAndClose({ type: 'publish' });
                          }}
                          className="w-full px-3.5 py-2 text-start flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          <FilePlus2 className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" />
                          <span>{authCopy.profileMenu.contributorStudio}</span>
                        </button>
                      )}

                      {isEditorOrAdmin && (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            navigateAndClose({ type: 'studio' });
                          }}
                          className="w-full px-3.5 py-2 text-start flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span>{authCopy.profileMenu.editorialStudio}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          onOpenReadingList();
                        }}
                        className="w-full px-3.5 py-2 text-start flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Bookmark className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>{authCopy.profileMenu.savedBookmarks}</span>
                        </span>
                        <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                          {savedCount}
                        </span>
                      </button>

                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full px-3.5 py-2 text-start flex items-center gap-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 font-semibold transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{authCopy.profileMenu.signOut}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex items-center gap-1 px-2 py-1 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.signIn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-colors cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{fCopy.createAccountShort}</span>
                </button>
              </div>
            )}

            {/* Reading List */}
            <button
              type="button"
              onClick={onOpenReadingList}
              className="inline-flex items-center gap-1 px-2 py-1 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 transition-colors cursor-pointer"
              title={t.readingList}
            >
              <Bookmark className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-bold">{savedCount}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 1B: Live Real-Time Triple Calendar Bar (Gregorian | Hijri | Amazigh — Africa/Algiers) */}
      <TripleCalendarBar language={language} />

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              autoFocus
              className="flex-1 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 cursor-pointer"
              >
                {t.clearSearch}
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Row 2: Brand Logo + Primary Sections */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateAndClose({ type: 'home' })}
          className="cursor-pointer focus:outline-none shrink-0"
          aria-label={t.siteName}
        >
          <LogoMark variant="header" language={language} />
        </button>

        {/* Scrollable Primary Sections Nav */}
        <nav
          aria-label="Primary Sections"
          className="hidden lg:flex items-center gap-1 overflow-x-auto no-scrollbar py-1"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive =
              (sec.id === 'home' && route.type === 'home') ||
              (route.type === 'section' && route.sectionId === sec.id);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() =>
                  navigateAndClose(
                    sec.id === 'home'
                      ? { type: 'home' }
                      : { type: 'section', sectionId: sec.id }
                  )
                }
                className={`px-2.5 py-1.5 text-xs whitespace-nowrap font-semibold transition-colors border-b-2 cursor-pointer ${
                  isActive
                    ? 'border-blue-700 dark:border-sky-400 text-blue-800 dark:text-sky-300 bg-blue-50/70 dark:bg-sky-950/40'
                    : 'border-transparent text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                {t.sections[sec.id]}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Row 2B: Formats + For You + Diplomatic Dossier + Map + Games Strip (Desktop) */}
      <div className="hidden lg:block border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {JOURNALISTIC_FORMATS.map((fmt) => {
              const active = route.type === 'format' && route.format === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() =>
                    navigateAndClose({ type: 'format', format: fmt.id })
                  }
                  className={`px-2 py-0.5 whitespace-nowrap font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 dark:bg-sky-500 text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-300'
                  }`}
                >
                  {t.formats[fmt.id]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0 border-s border-slate-200 dark:border-slate-700 ps-3">
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'for_you' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 font-bold transition-colors cursor-pointer ${
                route.type === 'for_you'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-700 dark:text-amber-400 hover:underline'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{ext.forYouNav}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'dossier' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
                route.type === 'dossier'
                  ? 'bg-blue-700 text-white'
                  : 'text-blue-800 dark:text-sky-300 hover:underline'
              }`}
            >
              <Compass className="w-3 h-3" />
              <span>{t.dossierNav}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'map' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
                route.type === 'map'
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-sky-300'
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>{t.mapNav}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'games' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
                route.type === 'games'
                  ? 'bg-emerald-700 text-white'
                  : 'text-emerald-700 dark:text-emerald-400 hover:underline'
              }`}
            >
              <Gamepad2 className="w-3 h-3" />
              <span>{t.funGamesNav}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'live_app' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
                route.type === 'live_app'
                  ? 'bg-sky-700 text-white'
                  : 'text-sky-700 dark:text-sky-400 hover:underline'
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>{language === 'ar' ? 'مدار لايف' : 'Madar Live'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'cinema' })}
              className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
                route.type === 'cinema'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-700 dark:text-amber-400 hover:underline'
              }`}
            >
              <Film className="w-3 h-3" />
              <span>{language === 'ar' ? 'مدار سينما' : 'Madar Cinema'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Multi-Platform Network Strip */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar text-[11px]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-semibold shrink-0">
              <Tv className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>{t.networkTitle}:</span>
            </span>
            {NETWORK_CHANNELS.map((ch) => {
              const active =
                route.type === 'channel' && route.channelId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() =>
                    navigateAndClose({ type: 'channel', channelId: ch.id })
                  }
                  className={`px-2 py-0.5 whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-bold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500'
                  }`}
                >
                  {t.channels[ch.id].name}
                </button>
              );
            })}
          </div>
          <span className="hidden xl:inline text-[10px] text-slate-400 shrink-0">
            {ext.shortcutsHint}
          </span>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'for_you' })}
              className="px-3 py-2 text-xs font-bold bg-amber-600 text-white text-start"
            >
              {ext.forYouNav}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'dossier' })}
              className="px-3 py-2 text-xs font-semibold bg-blue-700 text-white text-start"
            >
              {t.dossierNav}
            </button>
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-2">
              {t.footerSectionsTitle}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() =>
                    navigateAndClose(
                      sec.id === 'home'
                        ? { type: 'home' }
                        : { type: 'section', sectionId: sec.id }
                    )
                  }
                  className="text-start px-2.5 py-2 text-xs font-semibold bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100"
                >
                  {t.sections[sec.id]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'map' })}
              className="px-3 py-2 text-xs font-semibold bg-slate-900 dark:bg-slate-800 text-white text-start"
            >
              {t.mapNav}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'games' })}
              className="px-3 py-2 text-xs font-semibold bg-emerald-700 text-white text-start"
            >
              {t.funGamesNav}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'live_app' })}
              className="px-3 py-2 text-xs font-semibold bg-sky-700 text-white text-start"
            >
              {language === 'ar' ? 'تطبيق مدار لايف' : 'Madar Live'}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'cinema' })}
              className="px-3 py-2 text-xs font-semibold bg-amber-600 text-white text-start"
            >
              {language === 'ar' ? 'مدار سينما' : 'Madar Cinema'}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'about' })}
              className="px-3 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 text-start"
            >
              {t.aboutUs}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'contact' })}
              className="px-3 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 text-start"
            >
              {t.contactUs}
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ type: 'advertising' })}
              className="px-3 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 text-start"
            >
              {t.advertising}
            </button>
            {isEditorOrAdmin && (
              <button
                type="button"
                onClick={() => navigateAndClose({ type: 'studio' })}
                className="px-3 py-2 text-xs font-bold bg-sky-700 text-white text-start"
              >
                {ext.studioNavBtn}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
