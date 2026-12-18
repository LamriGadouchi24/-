import { useState } from 'react';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode, SiteOverrides } from '../types/news';

interface InteractiveNewsMapProps {
  articles: Article[];
  language: LanguageCode;
  initialCountryCode?: string;
  isStandalonePage?: boolean;
  hotspotOverrides?: SiteOverrides['mapHotspotOverrides'];
  onSelectArticle: (id: string) => void;
  onBackHome?: () => void;
}

interface MapPinItem {
  code: string;
  x: number;
  y: number;
  region: 'mena' | 'world';
  isFlashpoint?: boolean;
}

const MAP_PINS: MapPinItem[] = [
  { code: 'DZ', x: 46, y: 46, region: 'mena' },
  { code: 'MA', x: 35, y: 47, region: 'mena', isFlashpoint: true },
  { code: 'TN', x: 52, y: 45, region: 'mena' },
  { code: 'NE', x: 50, y: 58, region: 'mena', isFlashpoint: true },
  { code: 'SD', x: 64, y: 58, region: 'mena', isFlashpoint: true },
  { code: 'PS', x: 66, y: 47, region: 'mena', isFlashpoint: true },
  { code: 'SY', x: 68, y: 42, region: 'mena', isFlashpoint: true },
  { code: 'IQ', x: 72, y: 45, region: 'mena' },
  { code: 'SA', x: 72, y: 53, region: 'mena' },
  { code: 'AE', x: 77, y: 52, region: 'mena', isFlashpoint: true },
  { code: 'FR', x: 46, y: 31, region: 'world' },
  { code: 'EU', x: 55, y: 27, region: 'world', isFlashpoint: true },
  { code: 'US', x: 20, y: 36, region: 'world' },
  { code: 'CN', x: 82, y: 35, region: 'world' },
];

export function InteractiveNewsMap({
  articles,
  language,
  initialCountryCode,
  isStandalonePage = false,
  hotspotOverrides,
  onSelectArticle,
  onBackHome,
}: InteractiveNewsMapProps) {
  const t = UI_TRANSLATIONS[language];
  const [regionFilter, setRegionFilter] = useState<'all' | 'mena' | 'world'>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>(
    initialCountryCode || 'DZ'
  );

  const visiblePins = MAP_PINS.map((pin) => {
    const ov = hotspotOverrides?.[pin.code];
    return ov && typeof ov.isFlashpoint === 'boolean'
      ? { ...pin, isFlashpoint: ov.isFlashpoint }
      : pin;
  }).filter((pin) => (regionFilter === 'all' ? true : pin.region === regionFilter));

  const countryArticles = articles.filter(
    (a) => a.countryCode === selectedCountry
  );
  const selectedLabel = t.countries[selectedCountry] || selectedCountry;
  const selectedNote = hotspotOverrides?.[selectedCountry]?.customNote;

  return (
    <section
      className={
        isStandalonePage ? 'max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6' : ''
      }
    >
      {isStandalonePage && onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>{t.backHome}</span>
        </button>
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-blue-700 dark:text-sky-400" />
              <span>{t.mapTitle}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.mapSubtitle}
            </p>
          </div>

          <div className="inline-flex border border-slate-200 dark:border-slate-700 divide-x divide-slate-200 dark:divide-slate-700 text-xs font-bold">
            <button
              type="button"
              onClick={() => setRegionFilter('all')}
              className={`px-3 py-1.5 cursor-pointer ${
                regionFilter === 'all'
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.mapWorldBtn}
            </button>
            <button
              type="button"
              onClick={() => setRegionFilter('mena')}
              className={`px-3 py-1.5 cursor-pointer ${
                regionFilter === 'mena'
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.mapMenaBtn}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-7 bg-slate-950 text-white border border-slate-800 relative overflow-hidden aspect-[16/10] p-4">
            {/* Subtle Stylized Geopolitical Grid SVG */}
            <svg
              viewBox="0 0 100 70"
              className="w-full h-full opacity-35"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="mapGrid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="0.25"
                  />
                </pattern>
              </defs>
              <rect width="100" height="70" fill="url(#mapGrid)" />
              {/* Simplified Stylized Continents */}
              <path
                d="M 10,20 L 28,22 L 26,42 L 18,45 Z"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="0.3"
              />
              <path
                d="M 38,16 L 62,18 L 60,34 L 40,34 Z"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="0.3"
              />
              <path
                d="M 32,38 L 66,38 L 70,66 L 45,66 L 34,54 Z"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="0.35"
              />
              <path
                d="M 65,36 L 86,25 L 92,48 L 72,56 Z"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="0.3"
              />
            </svg>

            {/* Interactive Pin Overlay */}
            {visiblePins.map((pin) => {
              const isSelected = pin.code === selectedCountry;
              const pinLabel = t.countries[pin.code] || pin.code;
              return (
                <button
                  key={pin.code}
                  type="button"
                  onClick={() => setSelectedCountry(pin.code)}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold transition-transform cursor-pointer border ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 border-white scale-110 z-20 shadow-lg'
                      : pin.isFlashpoint
                        ? 'bg-red-900/90 text-white border-red-400/70 hover:bg-red-700 z-10'
                        : 'bg-slate-900/90 text-slate-100 border-slate-600 hover:border-sky-400 z-10'
                  }`}
                >
                  <MapPin className="w-2.5 h-2.5 shrink-0" />
                  <span>{pinLabel}</span>
                </button>
              );
            })}

            <div className="absolute bottom-2.5 start-3 text-[10px] text-slate-400 bg-slate-950/80 px-2 py-1 border border-slate-800">
              {t.mapFlashpointsLabel} · {t.mapFooterHint}
            </div>
          </div>

          {/* Country Dispatches Drawer */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.mapCoveragePrefix}:{' '}
                <span className="text-blue-700 dark:text-sky-400">
                  {selectedLabel}
                </span>
              </h3>
              <span className="text-xs font-bold text-slate-500">
                {countryArticles.length}
              </span>
            </div>

            {selectedNote && (
              <div className="p-2.5 text-xs bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-900 dark:text-red-200 font-semibold">
                {selectedNote}
              </div>
            )}

            {/* Quick Country Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {visiblePins.map((pin) => (
                <button
                  key={pin.code}
                  type="button"
                  onClick={() => setSelectedCountry(pin.code)}
                  className={`px-2 py-1 text-[11px] font-semibold border transition-colors cursor-pointer ${
                    selectedCountry === pin.code
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-500'
                  }`}
                >
                  {t.countries[pin.code] || pin.code}
                </button>
              ))}
            </div>

            {/* Article Results */}
            <div className="space-y-3 max-h-[300px] overflow-y-auto pe-1">
              {countryArticles.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 py-4">
                  {t.mapEmpty}
                </p>
              ) : (
                countryArticles.map((art) => {
                  const loc = getLocalizedArticle(art, language);
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onSelectArticle(art.id)}
                      className="w-full text-start p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-sky-500 transition-colors cursor-pointer space-y-1"
                    >
                      <div className="text-[10px] font-bold text-blue-700 dark:text-sky-400">
                        {t.formats[art.format]} · {art.publishedAt}
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {loc.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                        {loc.excerpt}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
