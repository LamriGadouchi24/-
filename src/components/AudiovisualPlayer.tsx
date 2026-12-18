import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Radio,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import { Article, LanguageCode, LocalizedArticleTranslation } from '../types/news';

interface AudiovisualPlayerProps {
  article: Article;
  loc: LocalizedArticleTranslation;
  language: LanguageCode;
}

const VOICE_LANG_MAP: Record<LanguageCode, string> = {
  ar: 'ar-SA',
  fr: 'fr-FR',
  en: 'en-US',
  es: 'es-ES',
  tr: 'tr-TR',
  zh: 'zh-CN',
  zgh_latin: 'fr-FR',
  zgh_tifinagh: 'ar-SA',
};

const AV_LABELS: Record<
  LanguageCode,
  {
    audioTitle: string;
    audioSubtitle: string;
    videoTitle: string;
    videoSubtitle: string;
    play: string;
    pause: string;
    speed: string;
    liveCaption: string;
    bulletinPrefix: string;
    durationLabel: string;
  }
> = {
  ar: {
    audioTitle: 'النشرة الصوتية التفاعلية للمقال',
    audioSubtitle: 'استماع صوتي مباشر مع تحكم بالمسار الزمني والسرعة',
    videoTitle: 'المجلة البصرية والبث التفاعلي (Reels)',
    videoSubtitle: 'مقاطع بصرية إخبارية مصاحبة بتعليق نصي مباشر',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    speed: 'السرعة',
    liveCaption: 'الخلاصة المباشرة',
    bulletinPrefix: 'راديو مدار برس',
    durationLabel: 'المدة التقديرية',
  },
  zgh_tifinagh: {
    audioTitle: 'ⵜⴰⵖⵓⵔⵉ ⵜⴰⵎⵙⵍⵉⵜ ⵏ ⵓⵎⴰⴳⵔⴰⴷ',
    audioSubtitle: 'ⴰⵙⴼⵍⴷ ⵙ ⵓⵙⴱⴷⴷ ⴷ ⵜⵣⵣⵍⴰ',
    videoTitle: 'ⴰⵙⴼⵉⵍⵎ ⴰⵎⴰⵏⴰⵡ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
    videoSubtitle: 'ⴰⵙⴼⵙⵔ ⴰⵎⴰⵏⴰⵡ ⵙ ⵉⵣⵡⵍⵏ',
    play: 'ⵙⴽⵔ',
    pause: 'ⵙⴱⴷⴷ',
    speed: 'ⵜⴰⵣⵣⵍⴰ',
    liveCaption: 'ⵜⵉⵏⴰⵡⵜ ⵜⵓⵙⵔⵉⴷⵜ',
    bulletinPrefix: 'ⵕⴰⴷⵢⵓ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
    durationLabel: 'ⴰⴽⵓⴷ',
  },
  zgh_latin: {
    audioTitle: 'Taɣuri tameslit n umagrad',
    audioSubtitle: 'Asfelḍ usrid s usenqed n wakud d tazzla',
    videoTitle: 'Asaru amezwaru n Madar Press',
    videoSubtitle: 'Askan usrid s tezrawin n tmaziɣt',
    play: 'Bdu',
    pause: 'Ḥbes',
    speed: 'Tazzla',
    liveCaption: 'Agzul usrid',
    bulletinPrefix: 'Radyu Madar Press',
    durationLabel: 'Akud',
  },
  en: {
    audioTitle: 'Interactive Audio Dispatch',
    audioSubtitle: 'Listen to this report with scrubber timeline and speed control',
    videoTitle: 'Visual Newsreel & Broadcast Preview',
    videoSubtitle: 'Synchronized newsroom storyboard & live headline captions',
    play: 'Play',
    pause: 'Pause',
    speed: 'Speed',
    liveCaption: 'Live Caption',
    bulletinPrefix: 'Madar Press Audio',
    durationLabel: 'Duration',
  },
  fr: {
    audioTitle: 'Bulletin Audio Interactif',
    audioSubtitle: 'Écoute directe avec barre de progression et vitesse réglable',
    videoTitle: 'Journal Visuel & Aperçu Vidéo',
    videoSubtitle: 'Séquence éditoriale synchronisée avec bande-titre en direct',
    play: 'Lire',
    pause: 'Pause',
    speed: 'Vitesse',
    liveCaption: 'Sous-titre en direct',
    bulletinPrefix: 'Radio Madar Press',
    durationLabel: 'Durée',
  },
  zh: {
    audioTitle: '交互式新闻语音播报',
    audioSubtitle: '支持进度条拖拽与倍速调节的实时有声新闻',
    videoTitle: '新闻视听短片与图文播报',
    videoSubtitle: '同步新闻画面运镜与底部实时新闻字幕',
    play: '播放',
    pause: '暂停',
    speed: '倍速',
    liveCaption: '实时字幕',
    bulletinPrefix: '马达尔新闻广播',
    durationLabel: '时长',
  },
  es: {
    audioTitle: 'Boletín de Audio Interactivo',
    audioSubtitle: 'Escucha directa con línea de tiempo y control de velocidad',
    videoTitle: 'Resumen Audiovisual de Noticias',
    videoSubtitle: 'Secuencia informativa con subtítulos sincronizados en vivo',
    play: 'Reproducir',
    pause: 'Pausar',
    speed: 'Velocidad',
    liveCaption: 'Subtítulo en vivo',
    bulletinPrefix: 'Radio Madar Press',
    durationLabel: 'Duración',
  },
  tr: {
    audioTitle: 'Etkileşimli Sesli Haber Bülteni',
    audioSubtitle: 'Zaman çubuğu ve oynatma hızı kontrollü canlı dinleme',
    videoTitle: 'Görsel Haber Akışı ve Video Önizleme',
    videoSubtitle: 'Senkronize alt yazı bandı ile haber merkezi görsel yayını',
    play: 'Oynat',
    pause: 'Duraklat',
    speed: 'Hız',
    liveCaption: 'Canlı Altyazı',
    bulletinPrefix: 'Madar Press Radyo',
    durationLabel: 'Süre',
  },
};

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function AudiovisualPlayer({
  article,
  loc,
  language,
}: AudiovisualPlayerProps) {
  const t = UI_TRANSLATIONS[language];
  const labels = AV_LABELS[language] || AV_LABELS.ar;
  const dir = LANGUAGE_OPTIONS.find((l) => l.code === language)?.dir || 'rtl';

  const totalAudioDuration = Math.max(65, article.readTimeMinutes * 26);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioSpeed, setAudioSpeed] = useState(1);
  const [audioMuted, setAudioMuted] = useState(false);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoExpanded, setVideoExpanded] = useState(false);

  const speechSegments = useMemo(() => {
    const body = loc.content
      .map((b) => {
        if (b.type === 'paragraph') return b.segments.map((s) => s.text).join(' ');
        if (b.type === 'subheading') return b.text;
        if (b.type === 'quote') return b.text;
        if (b.type === 'qa') return `${b.question}. ${b.answer}`;
        return '';
      })
      .filter(Boolean);
    return [loc.title, loc.subheadline, ...body];
  }, [loc]);

  const captions = useMemo(() => {
    const items = [
      loc.title,
      loc.subheadline,
      ...loc.editorialAnatomy.keyTakeaways,
    ].filter(Boolean);
    return items.length > 0 ? items : [loc.title];
  }, [loc]);

  const activeCaptionIdx =
    Math.floor((videoProgress / 100) * captions.length) % captions.length;

  useEffect(() => {
    setAudioPlaying(false);
    setAudioTime(0);
    setVideoPlaying(false);
    setVideoProgress(0);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [article.id, language]);

  // Timer engine for simulated / TTS-backed audio timeline
  useEffect(() => {
    if (!audioPlaying || article.audioUrl) return;
    const interval = window.setInterval(() => {
      setAudioTime((prev) => {
        const next = prev + audioSpeed * 0.5;
        if (next >= totalAudioDuration) {
          setAudioPlaying(false);
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          return 0;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(interval);
  }, [audioPlaying, audioSpeed, totalAudioDuration, article.audioUrl]);

  // Timer engine for visual newsreel video preview when no external videoUrl is embedded
  useEffect(() => {
    if (!videoPlaying || article.videoUrl) return;
    const interval = window.setInterval(() => {
      setVideoProgress((prev) => {
        const next = prev + 1.25;
        if (next >= 100) {
          return 0;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [videoPlaying, article.videoUrl]);

  const playTtsFromFraction = (fraction: number, rate: number, muted: boolean) => {
    if (muted || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const startSeg = Math.min(
        speechSegments.length - 1,
        Math.floor(fraction * speechSegments.length)
      );
      const text = speechSegments.slice(startSeg).join('. ');
      if (!text.trim()) return;
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = VOICE_LANG_MAP[language];
      utt.rate = rate;
      utt.onend = () => setAudioPlaying(false);
      window.speechSynthesis.speak(utt);
    } catch {
      // fallback silently to visual timer playback
    }
  };

  const playChimePulse = () => {
    try {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.24);
    } catch {
      // ignore if audio context blocked
    }
  };

  const toggleAudioPlay = () => {
    if (article.audioUrl && htmlAudioRef.current) {
      if (audioPlaying) {
        htmlAudioRef.current.pause();
        setAudioPlaying(false);
      } else {
        htmlAudioRef.current.playbackRate = audioSpeed;
        htmlAudioRef.current.play().catch(() => {});
        setAudioPlaying(true);
      }
      return;
    }

    if (audioPlaying) {
      setAudioPlaying(false);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } else {
      playChimePulse();
      setAudioPlaying(true);
      playTtsFromFraction(audioTime / totalAudioDuration, audioSpeed, audioMuted);
    }
  };

  const handleAudioScrub = (nextSec: number) => {
    setAudioTime(nextSec);
    if (article.audioUrl && htmlAudioRef.current) {
      htmlAudioRef.current.currentTime = nextSec;
      return;
    }
    if (audioPlaying) {
      playTtsFromFraction(nextSec / totalAudioDuration, audioSpeed, audioMuted);
    }
  };

  const handleSpeedSelect = (spd: number) => {
    setAudioSpeed(spd);
    if (article.audioUrl && htmlAudioRef.current) {
      htmlAudioRef.current.playbackRate = spd;
      return;
    }
    if (audioPlaying) {
      playTtsFromFraction(audioTime / totalAudioDuration, spd, audioMuted);
    }
  };

  const toggleMute = () => {
    const nextMuted = !audioMuted;
    setAudioMuted(nextMuted);
    if (article.audioUrl && htmlAudioRef.current) {
      htmlAudioRef.current.muted = nextMuted;
      return;
    }
    if (nextMuted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    } else if (!nextMuted && audioPlaying) {
      playTtsFromFraction(audioTime / totalAudioDuration, audioSpeed, false);
    }
  };

  const channelLabel =
    article.channelId && t.channels[article.channelId]
      ? t.channels[article.channelId].name
      : labels.bulletinPrefix;

  return (
    <section className="space-y-4 print:hidden" dir={dir}>
      {/* 1. Playable Audio Track / News Bulletin */}
      <div className="bg-slate-900 dark:bg-slate-950 text-white border border-slate-700/80 p-4 space-y-3">
        {article.audioUrl && (
          <audio
            ref={htmlAudioRef}
            src={article.audioUrl}
            onTimeUpdate={(e) => setAudioTime(e.currentTarget.currentTime)}
            onEnded={() => setAudioPlaying(false)}
          />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={toggleAudioPlay}
              aria-label={audioPlaying ? labels.pause : labels.play}
              className="w-10 h-10 bg-sky-600 hover:bg-sky-500 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              {audioPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-bold text-sky-400">
                <Radio className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{channelLabel}</span>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                {labels.audioTitle}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label="Mute toggle"
              className="p-1.5 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
            >
              {audioMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-red-400" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-sky-400" />
              )}
            </button>

            <div className="inline-flex items-center border border-slate-700 divide-x divide-slate-700">
              {[0.75, 1, 1.25, 1.5].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => handleSpeedSelect(spd)}
                  className={`px-2 py-1 text-[11px] font-bold cursor-pointer ${
                    audioSpeed === spd
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Audio Scrubber + Animated Waveform Bars */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-slate-300 shrink-0">
            {formatClock(audioTime)}
          </span>
          <input
            type="range"
            min={0}
            max={
              article.audioUrl && htmlAudioRef.current?.duration
                ? Math.floor(htmlAudioRef.current.duration)
                : totalAudioDuration
            }
            value={Math.floor(audioTime)}
            onChange={(e) => handleAudioScrub(Number(e.target.value))}
            aria-label={labels.audioSubtitle}
            className="flex-1 accent-sky-500 cursor-pointer h-1.5 bg-slate-800"
          />
          <span className="text-[11px] font-mono text-slate-400 shrink-0">
            {formatClock(
              article.audioUrl && htmlAudioRef.current?.duration
                ? htmlAudioRef.current.duration
                : totalAudioDuration
            )}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>{labels.audioSubtitle}</span>
          <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            {[45, 85, 60, 95, 50, 80, 65, 90, 55, 75].map((h, i) => (
              <span
                key={i}
                className={`w-1 bg-sky-400/80 transition-all duration-200 ${
                  audioPlaying ? 'animate-pulse' : 'opacity-40'
                }`}
                style={{
                  height: audioPlaying ? `${Math.max(30, (h + Math.floor(audioTime * 17 + i * 19)) % 100)}%` : `${Math.round(h * 0.45)}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 2. Visual Broadcast / Newsreel Video Player */}
      {article.videoUrl ? (
        <div className="aspect-video border border-slate-200 dark:border-slate-800 bg-black overflow-hidden">
          <iframe
            src={article.videoUrl}
            title={loc.title}
            className="w-full h-full"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          className={`border border-slate-200 dark:border-slate-800 bg-slate-950 text-white overflow-hidden transition-all ${
            videoExpanded ? 'fixed inset-4 z-50 flex flex-col shadow-2xl' : ''
          }`}
        >
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-100">
              <Film className="w-4 h-4 text-red-500 shrink-0" />
              <span>{labels.videoTitle}</span>
              <span className="text-[11px] font-semibold text-sky-400 hidden sm:inline">
                · {channelLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setVideoExpanded((v) => !v)}
              aria-label="Toggle broadcast expand"
              className="p-1 text-slate-300 hover:text-white cursor-pointer"
            >
              {videoExpanded ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>

          <div
            className={`relative overflow-hidden bg-slate-950 ${
              videoExpanded ? 'flex-1' : 'aspect-[16/8]'
            }`}
          >
            <img
              src={article.imageUrl}
              alt={loc.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-transform duration-700 ${
                videoPlaying ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/40" />

            {/* Top Broadcast Chyron */}
            <div className="absolute top-3 inset-x-4 flex items-center justify-between gap-2 text-[11px] font-bold">
              <span className="bg-red-700 text-white px-2.5 py-0.5 whitespace-nowrap">
                {channelLabel}
              </span>
              <span className="bg-slate-950/80 text-slate-200 px-2.5 py-0.5 border border-slate-700 truncate">
                {loc.location}
              </span>
            </div>

            {/* Center Play Button Overlay */}
            <button
              type="button"
              onClick={() => setVideoPlaying((p) => !p)}
              aria-label={videoPlaying ? labels.pause : labels.play}
              className="absolute inset-0 flex items-center justify-center group cursor-pointer"
            >
              <span
                className={`w-14 h-14 flex items-center justify-center border border-white/40 transition-transform group-hover:scale-105 ${
                  videoPlaying ? 'bg-slate-950/60 opacity-0 group-hover:opacity-100' : 'bg-blue-700/90'
                }`}
              >
                {videoPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-current" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-current" />
                )}
              </span>
            </button>

            {/* Lower-Third Caption Chyron */}
            <div className="absolute bottom-3 inset-x-4 bg-slate-950/85 border-s-2 border-sky-400 px-3.5 py-2 space-y-0.5">
              <div className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">
                {labels.liveCaption} · {loc.countryName}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2">
                {captions[activeCaptionIdx]}
              </p>
            </div>
          </div>

          {/* Video Scrubber Controls */}
          <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setVideoPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-700 hover:bg-blue-600 text-white font-bold cursor-pointer shrink-0"
            >
              {videoPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              <span>{videoPlaying ? labels.pause : labels.play}</span>
            </button>

            <input
              type="range"
              min={0}
              max={100}
              value={Math.floor(videoProgress)}
              onChange={(e) => setVideoProgress(Number(e.target.value))}
              aria-label={labels.videoSubtitle}
              className="flex-1 accent-sky-500 cursor-pointer h-1.5"
            />

            <span className="text-[11px] font-mono text-slate-400 shrink-0">
              {Math.floor(videoProgress)}%
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
