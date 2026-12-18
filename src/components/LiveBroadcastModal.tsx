import { useEffect, useState } from 'react';
import { Film, Pause, Play, Radio, Volume2, VolumeX, X } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode } from '../types/news';

interface LiveBroadcastModalProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  articles: Article[];
  onSelectArticle: (id: string) => void;
}

export function LiveBroadcastModal({
  open,
  onClose,
  language,
  articles,
  onSelectArticle,
}: LiveBroadcastModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [brokenImg, setBrokenImg] = useState<Record<string, boolean>>({});

  const dispatches = articles
    .filter((a) => a.isBreaking || a.isNowUpdate || a.channelId === 'live')
    .slice(0, 6);

  useEffect(() => {
    if (!open || !isPlaying || dispatches.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % dispatches.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [open, isPlaying, dispatches.length]);

  if (!open) return null;
  const t = UI_TRANSLATIONS[language];
  const currentArt = dispatches[activeIdx % Math.max(1, dispatches.length)];
  const currentLoc = currentArt ? getLocalizedArticle(currentArt, language) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-5 py-3.5 bg-red-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>{t.liveStudioTitle}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-red-100 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Playable Live Studio Video Bulletin */}
          {currentArt && currentLoc && (
            <div className="border border-slate-800 bg-black overflow-hidden">
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                {currentArt.imageUrl && !brokenImg[currentArt.id] ? (
                  <img
                    src={currentArt.imageUrl}
                    alt={currentLoc.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImg((p) => ({ ...p, [currentArt.id]: true }))
                    }
                    className={`w-full h-full object-cover transition-transform duration-1000 ${
                      isPlaying ? 'scale-105' : 'scale-100'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900">
                    <Film className="w-10 h-10 text-sky-400/60" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/45" />

                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 bg-red-700 text-white uppercase">
                    LIVE · {t.siteName}
                  </span>
                  <span className="px-2.5 py-0.5 bg-slate-950/80 border border-slate-700 text-sky-300">
                    {t.sections[currentArt.sectionId]} · {currentArt.publishedTime}
                  </span>
                </div>

                <div className="absolute bottom-3 inset-x-3 bg-slate-950/90 border-s-2 border-red-500 px-3.5 py-2 space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-white line-clamp-2">
                    {currentLoc.title}
                  </p>
                  <p className="text-[11px] text-slate-300 line-clamp-1">
                    {currentLoc.subheadline}
                  </p>
                </div>
              </div>

              <div className="px-3.5 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="px-2.5 py-1 bg-blue-700 hover:bg-blue-600 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label="Toggle sound"
                    className="p-1.5 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5 text-red-400" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-sky-400" />
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-300 truncate">
                  {t.liveStudioDesc}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(currentArt.id);
                    onClose();
                  }}
                  className="text-[11px] font-bold text-sky-400 hover:underline shrink-0 cursor-pointer"
                >
                  {t.readMore} →
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="text-xs font-bold text-sky-400 uppercase">
              {t.liveDispatchesTitle}
            </h3>
            <div className="space-y-2 max-h-52 overflow-y-auto">
              {dispatches.map((art, idx) => {
                const loc = getLocalizedArticle(art, language);
                const selected = idx === activeIdx;
                return (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      onSelectArticle(art.id);
                      onClose();
                    }}
                    className={`w-full text-start p-3 border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-slate-900 border-sky-500'
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-800'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-red-400">
                      {art.publishedTime} · {t.sections[art.sectionId]}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      {loc.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
