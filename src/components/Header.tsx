import { useState, useRef, useEffect } from 'react';
import {
  Bookmark,
  Compass,
  FilePlus2,
  Gamepad2,
  Globe,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Printer,
  Radio,
  Search,
  Sparkles,
  Sun,
  Tv,
  UserCheck,
  X,
} from 'lucide-react';
import {
  JOURNALISTIC_FORMATS,
  NAV_SECTIONS,
  NETWORK_CHANNELS,
} from '../config/site';
import { EXTENDED_UI } from '../config/extendedUi';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import {
  LanguageCode,
  ReadingComfortTheme,
  RoutePage,
  UserAccount,
} from '../types/news';
import { EmblemsBar } from './EmblemsBar';
import { LogoMark } from './LogoMark';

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
  onOpenAiChat: () => void;
  user: UserAccount | null;
  onOpenAuth: () => void;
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
  onOpenAiChat,
  user,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (searchTriggerTick > 0) {
      setSearchOpen(true);
    }
  }, [searchTriggerTick]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentLangOption =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ||
    LANGUAGE_OPTIONS[2];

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
      {/* Row 1: Top Identity, Emblems, Standalone Pages, Globe Selector & Reader Toolbar */}
      <div className="bg-slate-950 text-slate-100 dark:bg-black border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Start side: National Emblems + Date + Live + Standalone links */}
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-3.5">
            <EmblemsBar />
            <span className="hidden md:inline-block text-slate-300 font-medium">
              {t.foundedDate}
            </span>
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

          {/* End side: Compact Globe Lang Selector, Comfort Theme, Font Size, Auth/CMS Studio, Reading List, Circular ⵣ AI */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Viewport-Safe Organized Grid Language Selector (Zero Clipping) */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setLangDropdownOpen((prev) => !prev)}
                aria-expanded={langDropdownOpen}
                aria-label="Select interface language"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-slate-700 hover:border-sky-400 text-slate-100 hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="font-semibold text-[11px] sm:text-xs">
                  {currentLangOption.label}
                </span>
              </button>

              {langDropdownOpen && (
                <>
                  {/* Mobile & Small Tablet Backdrop + Centered Viewport Modal */}
                  <div
                    className="sm:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
                    onClick={() => setLangDropdownOpen(false)}
                  >
                    <div
                      className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-4 space-y-3 text-slate-900 dark:text-slate-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-xs font-bold flex items-center gap-1.5">
                          <Globe className="w-4 h-4 text-sky-500" />
                          <span>8 Languages</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setLangDropdownOpen(false)}
                          className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                          aria-label="Close"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {LANGUAGE_OPTIONS.map((opt, idx) => (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => {
                              onChangeLanguage(opt.code);
                              setLangDropdownOpen(false);
                            }}
                            className={`text-start px-3 py-2.5 text-xs border transition-colors cursor-pointer flex items-center justify-between gap-1 ${
                              language === opt.code
                                ? 'bg-sky-600 text-white border-sky-600 font-bold'
                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-sky-500'
                            }`}
                          >
                            <span className="truncate">{opt.label}</span>
                            <span className="text-[10px] opacity-70 shrink-0">
                              {idx + 1}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Desktop Organized 2x4 Grid Popover */}
                  <div className="hidden sm:grid grid-cols-2 gap-1.5 p-2.5 absolute end-0 mt-1.5 w-[340px] max-w-[92vw] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl z-50 text-slate-900 dark:text-slate-100">
                    {LANGUAGE_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          onChangeLanguage(opt.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`text-start px-2.5 py-2 text-xs border flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                          language === opt.code
                            ? 'bg-sky-600 text-white border-sky-600 font-bold'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-sky-500'
                        }`}
                      >
                        <span className="truncate">{opt.nativeName}</span>
                        <span className="text-[10px] opacity-65 shrink-0">
                          {idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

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
            <div className="hidden xl:inline-flex items-center border border-slate-700 divide-x divide-slate-700">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangeFontScale(sz)}
                  title={t.fontSizeLabel}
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

            {/* Auth / CMS Studio / Contributor Publish */}
            {user ? (
              <div className="inline-flex items-center gap-1">
                {isEditorOrAdmin && (
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ type: 'studio' })}
                    className={`inline-flex items-center gap-1 px-2 py-1 font-semibold transition-colors cursor-pointer ${
                      route.type === 'studio'
                        ? 'bg-amber-600 text-white'
                        : 'bg-sky-600 hover:bg-sky-500 text-white'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{ext.studioNavBtn}</span>
                  </button>
                )}
                {user.role === 'contributor' && (
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ type: 'publish' })}
                    className="inline-flex items-center gap-1 px-2 py-1 border border-sky-500 text-sky-300 hover:bg-sky-900/40 font-semibold transition-colors cursor-pointer"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onLogout}
                  title={`${user.name} (${t.signOut})`}
                  className="inline-flex items-center gap-1 px-2 py-1 border border-slate-700 hover:border-red-400 text-slate-200 hover:text-red-300 transition-colors cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden md:inline max-w-[85px] truncate">
                    {user.name}
                  </span>
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1 px-2 py-1 border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-300 transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.signIn}</span>
              </button>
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

            {/* Circular AI Chat Assistant Button with Centered ⵣ Symbol */}
            <button
              type="button"
              onClick={onOpenAiChat}
              title={t.aiAssistantTitle}
              aria-label={t.aiAssistantTitle}
              className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 hover:from-sky-400 hover:to-blue-600 text-white font-bold flex items-center justify-center shadow-md ring-2 ring-sky-400/50 transition-transform hover:scale-105 cursor-pointer text-sm leading-none"
            >
              <span aria-hidden="true">ⵣ</span>
            </button>
          </div>
        </div>
      </div>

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
          <LogoMark variant="header" />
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
