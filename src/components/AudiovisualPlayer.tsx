import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Captions,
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

const COMPLEMENTARY_REELS: Record<string, string[]> = {
  documentary: [
    '/src/assets/images/algeria_digital_newsroom_studio_1797586035363.jpg',
    '/src/assets/images/algiers_casbah_culture_books_1797539066468.jpg',
  ],
  live: [
    '/src/assets/images/algeria_digital_newsroom_studio_1797586035363.jpg',
    '/src/assets/images/diplomatic_summit_hall_1797539065917.jpg',
  ],
  science_tech: [
    '/src/assets/images/algiers_university_research_lab_1797539065836.jpg',
    '/src/assets/images/algeria_solar_sahara_energy_1797539065042.jpg',
  ],
  health: [
    '/src/assets/images/algiers_university_research_lab_1797539065836.jpg',
    '/src/assets/images/algiers_white_city_morning_1797539064826.jpg',
  ],
  algeria_amazigh: [
    '/src/assets/images/amazigh_tassili_tifinagh_heritage_1797586033657.jpg',
    '/src/assets/images/algeria_zellige_caftan_heritage_1797586033262.jpg',
  ],
  comedy: [
    '/src/assets/images/constantine_bridges_malouf_heritage_1797586033413.jpg',
    '/src/assets/images/algerian_cuisine_couscous_table_1797586036078.jpg',
  ],
};

const DEFAULT_REELS = [
  '/src/assets/images/algeria_digital_newsroom_studio_1797586035363.jpg',
  '/src/assets/images/algiers_white_city_morning_1797539064826.jpg',
];

const AV_LABELS: Record<
  LanguageCode,
  {
    audioTitle: string;
    audioSubtitle: string;
    videoTitle: string;
    videoReportBadge: string;
    videoSubtitle: string;
    play: string;
    pause: string;
    liveCaption: string;
    bulletinPrefix: string;
    chaptersLabel: string;
    captionsBtn: string;
    studioFallbackBtn: string;
  }
> = {
  ar: {
    audioTitle: 'النشرة الصوتية التفاعلية للمقال',
    audioSubtitle: 'استماع صوتي مباشر مع تحكم بالمسار الزمني والسرعة',
    videoTitle: 'التقرير المرئي والبث الإخباري (Video Report)',
    videoReportBadge: 'تقرير فيديو HD',
    videoSubtitle: 'فصول تقريرية مصورة مع ترجمة نصية متزامنة وتعليق صوتي',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    liveCaption: 'التعليق المتزامن',
    bulletinPrefix: 'راديو مدار برس',
    chaptersLabel: 'فصول التقرير',
    captionsBtn: 'الترجمة',
    studioFallbackBtn: 'مشغل الاستوديو التفاعلي',
  },
  zgh_tifinagh: {
    audioTitle: 'ⵜⴰⵖⵓⵔⵉ ⵜⴰⵎⵙⵍⵉⵜ ⵏ ⵓⵎⴰⴳⵔⴰⴷ',
    audioSubtitle: 'ⴰⵙⴼⵍⴷ ⵙ ⵓⵙⴱⴷⴷ ⴷ ⵜⵣⵣⵍⴰ',
    videoTitle: 'ⴰⵙⴼⵉⵍⵎ ⴰⵎⴰⵏⴰⵡ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
    videoReportBadge: 'ⴰⵙⴼⵉⵍⵎ HD',
    videoSubtitle: 'ⴰⵙⴼⵙⵔ ⴰⵎⴰⵏⴰⵡ ⵙ ⵉⵣⵡⵍⵏ',
    play: 'ⵙⴽⵔ',
    pause: 'ⵙⴱⴷⴷ',
    liveCaption: 'ⵜⵉⵏⴰⵡⵜ ⵜⵓⵙⵔⵉⴷⵜ',
    bulletinPrefix: 'ⵕⴰⴷⵢⵓ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
    chaptersLabel: 'ⵉⴳⵣⵎⴰⵏ',
    captionsBtn: 'ⵉⵣⵡⵍⵏ',
    studioFallbackBtn: 'ⴰⵙⴼⵙⵔ ⵏ ⵓⵙⵜⵓⴷⵢⵓ',
  },
  zgh_latin: {
    audioTitle: 'Taɣuri tameslit n umagrad',
    audioSubtitle: 'Asfelḍ usrid s usenqed n wakud d tazzla',
    videoTitle: 'Asaru n yisallen — Madar Press',
    videoReportBadge: 'Tavidyut HD',
    videoSubtitle: 'Askan usrid s tezrawin d yixfawen n usali',
    play: 'Bdu',
    pause: 'Ḥbes',
    liveCaption: 'Agzul usrid',
    bulletinPrefix: 'Radyu Madar Press',
    chaptersLabel: 'Ixfawen',
    captionsBtn: 'Izwilen',
    studioFallbackBtn: 'Aseɣẓan n uskan',
  },
  en: {
    audioTitle: 'Interactive Audio Dispatch',
    audioSubtitle: 'Listen to this report with scrubber timeline and speed control',
    videoTitle: 'Broadcast Video Report',
    videoReportBadge: 'HD Video Report',
    videoSubtitle: 'Multi-chapter newsroom video dispatch with synced captions & narration',
    play: 'Play',
    pause: 'Pause',
    liveCaption: 'Synced Caption',
    bulletinPrefix: 'Madar Press Audio',
    chaptersLabel: 'Report Chapters',
    captionsBtn: 'Captions',
    studioFallbackBtn: 'Studio Video Player',
  },
  fr: {
    audioTitle: 'Bulletin Audio Interactif',
    audioSubtitle: 'Écoute directe avec barre de progression et vitesse réglable',
    videoTitle: 'Reportage Vidéo & Édition Filmée',
    videoReportBadge: 'Vidéo HD',
    videoSubtitle: 'Reportage structuré en chapitres avec sous-titres synchronisés',
    play: 'Lire',
    pause: 'Pause',
    liveCaption: 'Sous-titre en direct',
    bulletinPrefix: 'Radio Madar Press',
    chaptersLabel: 'Chapitres',
    captionsBtn: 'Sous-titres',
    studioFallbackBtn: 'Lecteur Studio',
  },
  zh: {
    audioTitle: '交互式新闻语音播报',
    audioSubtitle: '支持进度条拖拽与倍速调节的实时有声新闻',
    videoTitle: '高清新闻视频报道',
    videoReportBadge: 'HD 视频报道',
    videoSubtitle: '支持分章节跳转、同步字幕与新闻室解说的高清报道',
    play: '播放',
    pause: '暂停',
    liveCaption: '同步字幕',
    bulletinPrefix: '马达尔新闻广播',
    chaptersLabel: '报道章节',
    captionsBtn: '字幕',
    studioFallbackBtn: '演播室播放器',
  },
  es: {
    audioTitle: 'Boletín de Audio Interactivo',
    audioSubtitle: 'Escucha directa con línea de tiempo y control de velocidad',
    videoTitle: 'Reportaje de Video Informativo',
    videoReportBadge: 'Video HD',
    videoSubtitle: 'Reportaje por capítulos con subtítulos sincronizados en vivo',
    play: 'Reproducir',
    pause: 'Pausar',
    liveCaption: 'Subtítulo en vivo',
    bulletinPrefix: 'Radio Madar Press',
    chaptersLabel: 'Capítulos',
    captionsBtn: 'Subtítulos',
    studioFallbackBtn: 'Reproductor de estudio',
  },
  tr: {
    audioTitle: 'Etkileşimli Sesli Haber Bülteni',
    audioSubtitle: 'Zaman çubuğu ve oynatma hızı kontrollü canlı dinleme',
    videoTitle: 'Görsel Haber Videosu ve Rapor',
    videoReportBadge: 'HD Video Raporu',
    videoSubtitle: 'Bölümlü video haber bülteni ve senkronize altyazı akışı',
    play: 'Oynat',
    pause: 'Duraklat',
    liveCaption: 'Canlı Altyazı',
    bulletinPrefix: 'Madar Press Radyo',
    chaptersLabel: 'Bölümler',
    captionsBtn: 'Altyazı',
    studioFallbackBtn: 'Stüdyo Oynatıcı',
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
  const totalVideoDuration = Math.max(95, article.readTimeMinutes * 22);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioSpeed, setAudioSpeed] = useState(1);
  const [audioMuted, setAudioMuted] = useState(false);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoExpanded, setVideoExpanded] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [videoVoiceEnabled, setVideoVoiceEnabled] = useState(false);
  const [externalVideoFailed, setExternalVideoFailed] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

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

  const videoChapters = useMemo(() => {
    const channelReels =
      (article.channelId && COMPLEMENTARY_REELS[article.channelId]) ||
      DEFAULT_REELS;
    const frames = [article.imageUrl, channelReels[0], channelReels[1]].filter(
      Boolean
    ) as string[];
    const takeaways = loc.editorialAnatomy.keyTakeaways;
    return [
      {
        idx: 0,
        startPct: 0,
        tag: '01',
        title: loc.title,
        caption: captions[0] || loc.title,
        img: frames[0] || DEFAULT_REELS[0],
      },
      {
        idx: 1,
        startPct: 34,
        tag: '02',
        title: takeaways[0] || loc.subheadline,
        caption: captions[1] || loc.subheadline,
        img: frames[1] || frames[0] || DEFAULT_REELS[1],
      },
      {
        idx: 2,
        startPct: 68,
        tag: '03',
        title: takeaways[1] || loc.editorialAnatomy.keyTakeaways[0] || loc.title,
        caption: captions[captions.length - 1] || loc.title,
        img: frames[2] || frames[0] || DEFAULT_REELS[0],
      },
    ];
  }, [article.channelId, article.imageUrl, captions, loc]);

  const activeChapterIdx =
    videoProgress >= 68 ? 2 : videoProgress >= 34 ? 1 : 0;
  const activeChapter = videoChapters[activeChapterIdx];
  const activeCaptionIdx =
    Math.floor((videoProgress / 100) * captions.length) % captions.length;

  const isPriorityVideoReport =
    article.channelId === 'documentary' ||
    article.channelId === 'live' ||
    article.format === 'التقرير الإلكتروني';

  useEffect(() => {
    setAudioPlaying(false);
    setAudioTime(0);
    setVideoPlaying(false);
    setVideoProgress(0);
    setExternalVideoFailed(false);
    setBrokenImages({});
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

  const shouldShowStudioVideo = !article.videoUrl || externalVideoFailed;
  const isDirectVideoFile =
    Boolean(article.videoUrl) &&
    /\.(mp4|webm|ogg)(\?.*)?$/i.test(article.videoUrl || '');

  // Timer engine for visual newsreel video report
  useEffect(() => {
    if (!videoPlaying || !shouldShowStudioVideo) return;
    const stepPerTick = (100 / totalVideoDuration) * 0.25;
    const interval = window.setInterval(() => {
      setVideoProgress((prev) => {
        const next = prev + stepPerTick;
        if (next >= 100) {
          setVideoPlaying(false);
          return 0;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [videoPlaying, shouldShowStudioVideo, totalVideoDuration]);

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
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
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

  const toggleVideoPlay = () => {
    const nextPlay = !videoPlaying;
    setVideoPlaying(nextPlay);
    if (nextPlay) {
      playChimePulse();
      if (videoVoiceEnabled) {
        playTtsFromFraction(videoProgress / 100, 1, false);
      }
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const toggleVideoVoice = () => {
    const next = !videoVoiceEnabled;
    setVideoVoiceEnabled(next);
    if (!next && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    } else if (next && videoPlaying) {
      playTtsFromFraction(videoProgress / 100, 1, false);
    }
  };

  const channelLabel =
    article.channelId && t.channels[article.channelId]
      ? t.channels[article.channelId].name
      : labels.bulletinPrefix;

  const elapsedVideoSec = (videoProgress / 100) * totalVideoDuration;
  const activeImgBroken = Boolean(brokenImages[activeChapter.img]);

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
          <span className="text-[11px] font-mono text-slate-300 shrink-0 tabular-nums">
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
          <span className="text-[11px] font-mono text-slate-400 shrink-0 tabular-nums">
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
                  height: audioPlaying
                    ? `${Math.max(30, (h + Math.floor(audioTime * 17 + i * 19)) % 100)}%`
                    : `${Math.round(h * 0.45)}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 2. Broadcast Video Report Player (Native MP4, Embedded Stream with Graceful Fallback, or Multi-Chapter Studio Report) */}
      {!shouldShowStudioVideo && article.videoUrl ? (
        <div className="border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden">
          <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 text-xs text-white">
            <span className="font-bold flex items-center gap-2">
              <Film className="w-4 h-4 text-red-500" />
              <span>{labels.videoTitle}</span>
            </span>
            <button
              type="button"
              onClick={() => setExternalVideoFailed(true)}
              className="text-[11px] font-semibold text-sky-400 hover:underline cursor-pointer"
            >
              {labels.studioFallbackBtn}
            </button>
          </div>
          <div className="aspect-video bg-black">
            {isDirectVideoFile ? (
              <video
                src={article.videoUrl}
                poster={article.imageUrl}
                controls
                playsInline
                onError={() => setExternalVideoFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <iframe
                src={article.videoUrl}
                title={loc.title}
                className="w-full h-full"
                allowFullScreen
                onError={() => setExternalVideoFailed(true)}
              />
            )}
          </div>
        </div>
      ) : (
        <div
          className={`border border-slate-200 dark:border-slate-800 bg-slate-950 text-white overflow-hidden transition-all ${
            videoExpanded ? 'fixed inset-4 z-50 flex flex-col shadow-2xl' : ''
          }`}
        >
          {/* Video Report Header */}
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-100 min-w-0">
              <Film className="w-4 h-4 text-red-500 shrink-0" />
              <span className="truncate">{labels.videoTitle}</span>
              {isPriorityVideoReport && (
                <span className="px-1.5 py-0.5 bg-red-700 text-white text-[10px] font-bold shrink-0">
                  {labels.videoReportBadge}
                </span>
              )}
              <span className="text-[11px] font-semibold text-sky-400 hidden sm:inline truncate">
                · {channelLabel}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleVideoVoice}
                aria-label="Toggle video narration"
                title={labels.audioTitle}
                className={`p-1 border text-[11px] cursor-pointer ${
                  videoVoiceEnabled
                    ? 'border-sky-500 text-sky-300 bg-sky-950/60'
                    : 'border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                {videoVoiceEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowCaptions((c) => !c)}
                aria-label={labels.captionsBtn}
                title={labels.captionsBtn}
                className={`p-1 border text-[11px] cursor-pointer ${
                  showCaptions
                    ? 'border-sky-500 text-sky-300 bg-sky-950/60'
                    : 'border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                <Captions className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setVideoExpanded((v) => !v)}
                aria-label="Toggle broadcast expand"
                className="p-1 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                {videoExpanded ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Video Viewport */}
          <div
            className={`relative overflow-hidden bg-slate-950 ${
              videoExpanded ? 'flex-1' : 'aspect-[16/9]'
            }`}
          >
            {!activeImgBroken ? (
              <img
                src={activeChapter.img}
                alt={loc.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setBrokenImages((prev) => ({
                    ...prev,
                    [activeChapter.img]: true,
                  }))
                }
                className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                  videoPlaying ? 'scale-110' : 'scale-100'
                }`}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <Film className="w-10 h-10 text-sky-400/70 mb-2" />
                <p className="text-sm font-bold text-white max-w-md">{loc.title}</p>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-slate-950/50" />

            {/* Top Broadcast Chyron */}
            <div className="absolute top-3 inset-x-4 flex items-center justify-between gap-2 text-[11px] font-bold">
              <div className="inline-flex items-center gap-1.5">
                <span className="bg-red-700 text-white px-2.5 py-0.5 whitespace-nowrap">
                  {channelLabel}
                </span>
                <span className="bg-slate-950/85 text-sky-300 px-2 py-0.5 border border-slate-700 tabular-nums">
                  {formatClock(elapsedVideoSec)} / {formatClock(totalVideoDuration)}
                </span>
              </div>
              <span className="bg-slate-950/80 text-slate-200 px-2.5 py-0.5 border border-slate-700 truncate">
                {loc.location}
              </span>
            </div>

            {/* Center Play Button Overlay */}
            <button
              type="button"
              onClick={toggleVideoPlay}
              aria-label={videoPlaying ? labels.pause : labels.play}
              className="absolute inset-0 flex items-center justify-center group cursor-pointer"
            >
              <span
                className={`w-14 h-14 flex items-center justify-center border border-white/40 transition-all group-hover:scale-105 ${
                  videoPlaying
                    ? 'bg-slate-950/60 opacity-0 group-hover:opacity-100'
                    : 'bg-blue-700/90 shadow-2xl'
                }`}
              >
                {videoPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-current" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-current" />
                )}
              </span>
            </button>

            {/* Lower-Third Synced Caption Chyron */}
            {showCaptions && (
              <div className="absolute bottom-3 inset-x-4 bg-slate-950/90 border-s-2 border-sky-400 px-3.5 py-2 space-y-0.5">
                <div className="text-[10px] font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between gap-2">
                  <span>
                    {labels.liveCaption} · {activeChapter.tag} · {loc.countryName}
                  </span>
                  <span className="text-slate-400 font-normal">
                    {t.formats[article.format]}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2">
                  {captions[activeCaptionIdx]}
                </p>
              </div>
            )}
          </div>

          {/* Interactive Chapters Strip */}
          <div className="px-4 py-2 bg-slate-900/90 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
            {videoChapters.map((ch) => {
              const active = activeChapterIdx === ch.idx;
              return (
                <button
                  key={ch.tag}
                  type="button"
                  onClick={() => {
                    setVideoProgress(ch.startPct);
                    setVideoPlaying(true);
                  }}
                  className={`text-start px-2.5 py-1.5 border text-[11px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-950/80 border-sky-500 text-white font-bold'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span className="text-sky-400 font-mono me-1.5">{ch.tag}</span>
                  <span className="line-clamp-1">{ch.title}</span>
                </button>
              );
            })}
          </div>

          {/* Video Scrubber Controls */}
          <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={toggleVideoPlay}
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

            <span className="text-[11px] font-mono text-slate-400 shrink-0 tabular-nums">
              {formatClock(elapsedVideoSec)} / {formatClock(totalVideoDuration)}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
