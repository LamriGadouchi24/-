import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AmazighRegionId,
  CelebrationStageId,
  SEASONAL_COPY,
} from '../config/seasonalCopy';
import { SITE_CONFIG } from '../config/site';
import { LANGUAGE_OPTIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';
import { LogoMark } from './LogoMark';

const SESSION_KEY = 'madar_seasonal_2027_dismissed';
const STAGE_ORDER: CelebrationStageId[] = ['new_year', 'yennayer', 'ramadan'];
const AUTO_ADVANCE_MS = 8000;
const YENNAYER_TARGET_MS = Date.parse('2027-01-12T00:00:00+01:00');
const SEASON_START_MS = Date.parse('2026-12-20T00:00:00+01:00');
const SEASON_END_MS = Date.parse('2027-03-15T00:00:00+01:00');

const memorySessionFallback = new Map<string, string>();

export function isSeasonalDismissedForSession(): boolean {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    }
  } catch {
    // Restricted iframe fallback
  }
  return memorySessionFallback.get(SESSION_KEY) === '1';
}

function setSeasonalDismissedForSession(dismissed: boolean): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      if (dismissed) {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } else {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
      return;
    }
  } catch {
    // Restricted iframe fallback
  }
  if (dismissed) {
    memorySessionFallback.set(SESSION_KEY, '1');
  } else {
    memorySessionFallback.delete(SESSION_KEY);
  }
}

export function isWithinSeasonalWindow(nowMs: number = Date.now()): boolean {
  return nowMs >= SEASON_START_MS && nowMs < SEASON_END_MS;
}

/**
 * Isolated ErrorBoundary that fails silently (renders null) so the celebration
 * overlay can never crash or block the main Madar Press application.
 */
export class SeasonalErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Fail silently — never block main app preview
  }

  render(): React.ReactNode {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Faithful inline SVG Amazigh cultural flag with upright native Tifinagh Yaz (ⵣ)
 * visible clearly in both Light and Dark modes.
 */
function AmazighFlagBadge({ alt, className }: { alt: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden rounded-[3px] ring-1 ring-black/15 dark:ring-white/25 shadow-sm flex flex-col ${className || 'w-14 h-9'}`}
    >
      <div className="flex-1 bg-[#0071BC]" />
      <div className="flex-1 bg-[#009A49]" />
      <div className="flex-1 bg-[#FCD116]" />
      <span
        dir="ltr"
        style={{
          transform: 'none',
          fontFamily: '"Noto Sans Tifinagh", "Plus Jakarta Sans", sans-serif',
          unicodeBidi: 'isolate',
        }}
        className="absolute inset-0 flex items-center justify-center text-[#D21034] font-extrabold text-[1.15em] leading-none select-none drop-shadow-[0_1px_1px_rgba(255,255,255,0.65)]"
        aria-hidden="true"
      >
        ⵣ
      </span>
    </div>
  );
}

/**
 * Subtle, lightweight Ramadan lantern + crescent illustration (pure SVG/CSS).
 */
function RamadanCrescentArtwork() {
  return (
    <div className="relative flex items-center justify-center gap-5 py-2 select-none" aria-hidden="true">
      {/* Left gentle lantern */}
      <svg
        width="34"
        height="54"
        viewBox="0 0 34 54"
        className="text-amber-500 dark:text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.45)] animate-pulse"
        style={{ animationDuration: '4.2s' }}
      >
        <line x1="17" y1="0" x2="17" y2="12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 15 Q17 8 24 15 Z" fill="currentColor" />
        <rect x="9" y="15" width="16" height="22" rx="4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17" cy="26" r="4.2" fill="#fde68a" />
        <path d="M11 37 L23 37 L19 45 L15 45 Z" fill="currentColor" />
      </svg>

      {/* Center crescent + star */}
      <div className="relative flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-amber-400/20 dark:bg-amber-400/15 blur-xl absolute" />
        <Moon className="w-16 h-16 text-amber-500 dark:text-amber-300 fill-amber-400/80 drop-shadow-[0_0_18px_rgba(251,191,36,0.5)] relative" />
        <Sparkles className="w-5 h-5 text-sky-500 dark:text-amber-200 absolute top-1.5 end-1 animate-pulse" />
      </div>

      {/* Right gentle lantern */}
      <svg
        width="34"
        height="54"
        viewBox="0 0 34 54"
        className="text-emerald-600 dark:text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.35)] animate-pulse"
        style={{ animationDuration: '5s' }}
      >
        <line x1="17" y1="0" x2="17" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 19 Q17 12 23 19 Z" fill="currentColor" />
        <rect x="10" y="19" width="14" height="20" rx="4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17" cy="29" r="3.8" fill="#fef08a" />
        <path d="M12 39 L22 39 L19 46 L15 46 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

interface RollingYearProps {
  prefix: string;
  fromDigit: string;
  toDigit: string;
  flipped: boolean;
  accentClass: string;
  sizeClass: string;
}

function RollingYearDigit({
  prefix,
  fromDigit,
  toDigit,
  flipped,
  accentClass,
  sizeClass,
}: RollingYearProps) {
  return (
    <span
      dir="ltr"
      className={`inline-flex items-center tabular-nums font-editorial font-extrabold tracking-tight ${sizeClass}`}
    >
      <span>{prefix}</span>
      <span className="relative inline-block h-[1.15em] overflow-hidden align-bottom">
        <span
          className={`flex flex-col transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            flipped ? '-translate-y-1/2' : 'translate-y-0'
          }`}
        >
          <span className="h-[1.15em] leading-[1.15em] flex items-center justify-center opacity-70">
            {fromDigit}
          </span>
          <span
            className={`h-[1.15em] leading-[1.15em] flex items-center justify-center ${accentClass}`}
          >
            {toDigit}
          </span>
        </span>
      </span>
    </span>
  );
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
  gravity: number;
}

interface AmbientDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
  phase: number;
}

interface SeasonalCelebrationOverlayProps {
  open: boolean;
  language: LanguageCode;
  onClose: () => void;
}

export function SeasonalCelebrationOverlay({
  open,
  language,
  onClose,
}: SeasonalCelebrationOverlayProps) {
  const copy = SEASONAL_COPY[language] || SEASONAL_COPY.ar;
  const dir =
    LANGUAGE_OPTIONS.find((item) => item.code === language)?.dir || 'rtl';

  const [stageIndex, setStageIndex] = useState(0);
  const activeStage: CelebrationStageId = STAGE_ORDER[stageIndex];

  const [rememberSession, setRememberSession] = useState(true);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<AmazighRegionId>('chaoui');
  const [flagImgErr, setFlagImgErr] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [burstSeed, setBurstSeed] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<CelebrationStageId>(activeStage);
  stageRef.current = activeStage;

  // Detect prefers-reduced-motion safely
  useEffect(() => {
    try {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const apply = () => {
        setReducedMotion(mq.matches);
        if (mq.matches) {
          setEffectsEnabled(false);
          setAutoAdvance(false);
        }
      };
      apply();
      mq.addEventListener?.('change', apply);
      return () => mq.removeEventListener?.('change', apply);
    } catch {
      return undefined;
    }
  }, []);

  // Reset stage & trigger rolling transition when opened or stage changes
  useEffect(() => {
    if (!open) {
      setFlipped(false);
      return;
    }
    setFlipped(false);
    const t = window.setTimeout(() => setFlipped(true), reducedMotion ? 0 : 280);
    return () => window.clearTimeout(t);
  }, [open, stageIndex, reducedMotion]);

  // Reset to Stage 1 when freshly reopened
  useEffect(() => {
    if (open) {
      setStageIndex(0);
    }
  }, [open]);

  // Auto-advance between stages when enabled
  useEffect(() => {
    if (!open || !autoAdvance || reducedMotion) return;
    const id = window.setTimeout(() => {
      setStageIndex((prev) => (prev + 1) % STAGE_ORDER.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [open, autoAdvance, stageIndex, reducedMotion]);

  // Live 1-second countdown to Yennayer 2977
  useEffect(() => {
    if (!open || activeStage !== 'yennayer') return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [open, activeStage]);

  const handleDismiss = useCallback(() => {
    setSeasonalDismissedForSession(rememberSession);
    onClose();
  }, [rememberSession, onClose]);

  const goPrev = useCallback(() => {
    setStageIndex((prev) => (prev - 1 + STAGE_ORDER.length) % STAGE_ORDER.length);
  }, []);

  const goNext = useCallback(() => {
    setStageIndex((prev) => (prev + 1) % STAGE_ORDER.length);
  }, []);

  // Keyboard navigation (Escape closes, arrows switch stages)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleDismiss();
      } else if (e.key === 'ArrowRight') {
        if (dir === 'rtl') goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        if (dir === 'rtl') goNext();
        else goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleDismiss, goPrev, goNext, dir]);

  // Lightweight GPU-friendly Canvas: Fireworks on Stage 1, subtle ambient dust on Stages 2 & 3
  useEffect(() => {
    if (!open || !effectsEnabled || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stagePalettes: Record<CelebrationStageId, string[]> = {
      new_year: ['#38bdf8', '#fbbf24', '#10b981', '#f8fafc', '#fb7185'],
      yennayer: ['#0071BC', '#009A49', '#FCD116', '#38bdf8', '#D21034'],
      ramadan: ['#fbbf24', '#fde68a', '#34d399', '#e2e8f0', '#7dd3fc'],
    };

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastBurstTime = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sparks: FireworkSpark[] = [];
    const ambient: AmbientDot[] = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.14 - Math.random() * 0.28,
      r: 1.2 + Math.random() * 2.1,
      alpha: 0.25 + Math.random() * 0.45,
      color: stagePalettes.new_year[i % 5],
      phase: Math.random() * Math.PI * 2,
    }));

    const spawnBurst = (cx?: number, cy?: number) => {
      if (sparks.length > 90) return;
      const palette = stagePalettes[stageRef.current];
      const bx = cx ?? width * (0.18 + Math.random() * 0.64);
      const by = cy ?? height * (0.14 + Math.random() * 0.36);
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = 18;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.18;
        const speed = 1.4 + Math.random() * 2.2;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 48 + Math.floor(Math.random() * 26),
          r: 1.6 + Math.random() * 1.4,
          color: i % 3 === 0 ? '#ffffff' : color,
          gravity: 0.032,
        });
      }
    };

    // Initial welcoming burst on Stage 1
    if (stageRef.current === 'new_year') {
      spawnBurst(width * 0.28, height * 0.25);
      spawnBurst(width * 0.72, height * 0.24);
    }

    const tick = (ts: number) => {
      if (document.visibilityState === 'visible') {
        ctx.clearRect(0, 0, width, height);
        const currentStage = stageRef.current;
        const palette = stagePalettes[currentStage];

        // Gentle floating background dots in every stage
        for (let i = 0; i < ambient.length; i++) {
          const p = ambient[i];
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.025;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
          ctx.fillStyle = palette[i % palette.length];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Periodic lightweight firework bursts during Stage 1 (New Year 2027)
        if (currentStage === 'new_year' && ts - lastBurstTime > 1750) {
          lastBurstTime = ts;
          spawnBurst();
        }

        // Animate active firework sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += 1;
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          s.x += s.vx;
          s.y += s.vy;
          s.vy += s.gravity;
          s.vx *= 0.985;
          const alpha = 1 - s.life / s.maxLife;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [open, effectsEnabled, reducedMotion, burstSeed]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    setPointerOffset({
      x: Math.max(-16, Math.min(16, nx * 14)),
      y: Math.max(-12, Math.min(12, ny * 11)),
    });
  };

  const handleReplay = () => {
    setFlipped(false);
    setBurstSeed((c) => c + 1);
    window.setTimeout(() => setFlipped(true), 120);
  };

  const countdown = useMemo(() => {
    const diff = YENNAYER_TARGET_MS - nowMs;
    if (diff <= 0) return { arrived: true, d: 0, h: 0, m: 0, s: 0 };
    const totalSec = Math.floor(diff / 1000);
    return {
      arrived: false,
      d: Math.floor(totalSec / 86400),
      h: Math.floor((totalSec % 86400) / 3600),
      m: Math.floor((totalSec % 3600) / 60),
      s: totalSec % 60,
    };
  }, [nowMs]);

  const activeRegion =
    copy.regions.find((r) => r.id === selectedRegion) || copy.regions[0];
  const algeriaRegions = copy.regions.filter((r) => r.group === 'algeria');
  const variantRegions = copy.regions.filter((r) => r.group === 'variant');

  if (!open) return null;

  const topAccentGradient =
    activeStage === 'yennayer'
      ? 'from-[#0071BC] via-[#009A49] to-[#FCD116]'
      : activeStage === 'ramadan'
      ? 'from-emerald-700 via-amber-400 to-indigo-700'
      : 'from-sky-600 via-cyan-400 to-amber-400';

  const backdropTint =
    activeStage === 'ramadan'
      ? 'bg-slate-950/72 dark:bg-slate-950/82'
      : 'bg-slate-900/58 dark:bg-slate-950/76';

  return (
    <div
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-label={copy.ariaDialogLabel}
      onPointerMove={handlePointerMove}
      onClick={handleDismiss}
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 ${backdropTint} backdrop-blur-md overflow-y-auto seasonal-fade-in transition-colors duration-500`}
    >
      {/* Layer 1: Optional Lightweight Canvas Fireworks & Ambient Particles */}
      {effectsEnabled && !reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none"
        />
      )}

      {/* Layer 1B: Subtle Stage-Aware Parallax Aurora & Watermark */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden"
      >
        <div
          style={{
            transform: `translate3d(${pointerOffset.x * -1.1}px, ${pointerOffset.y * -0.9}px, 0)`,
          }}
          className={`absolute -top-24 -start-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-all duration-500 ${
            activeStage === 'ramadan'
              ? 'bg-amber-500/20 dark:bg-amber-500/18'
              : activeStage === 'yennayer'
              ? 'bg-[#0071BC]/22 dark:bg-[#0071BC]/20'
              : 'bg-sky-500/22 dark:bg-sky-500/18'
          }`}
        />
        <div
          style={{
            transform: `translate3d(${pointerOffset.x * 1.15}px, ${pointerOffset.y * 0.95}px, 0)`,
          }}
          className={`absolute -bottom-24 -end-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl transition-all duration-500 ${
            activeStage === 'ramadan'
              ? 'bg-emerald-600/22 dark:bg-emerald-500/18'
              : activeStage === 'yennayer'
              ? 'bg-[#009A49]/22 dark:bg-[#009A49]/18'
              : 'bg-emerald-500/18 dark:bg-emerald-500/14'
          }`}
        />

        {/* Upright Yaz watermark on Yennayer stage */}
        {activeStage === 'yennayer' && (
          <div
            style={{
              transform: `translate3d(${pointerOffset.x * 0.65}px, ${pointerOffset.y * 0.65}px, 0)`,
            }}
            className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
          >
            <span
              dir="ltr"
              style={{
                transform: 'none',
                fontFamily: '"Noto Sans Tifinagh", "Plus Jakarta Sans", sans-serif',
                unicodeBidi: 'isolate',
              }}
              className="text-[220px] sm:text-[320px] leading-none font-bold text-amber-400/12 dark:text-sky-300/10 select-none"
            >
              ⵣ
            </span>
          </div>
        )}
      </div>

      {/* Layer 2: Interactive Glassmorphic Sequential Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: reducedMotion
            ? undefined
            : `perspective(1100px) rotateX(${pointerOffset.y * -0.14}deg) rotateY(${pointerOffset.x * 0.14}deg)`,
        }}
        className="relative w-full max-w-2xl rounded-2xl border border-white/60 dark:border-slate-700/80 bg-white/94 dark:bg-slate-900/92 backdrop-blur-xl shadow-[0_25px_70px_-15px_rgba(2,132,199,0.28)] dark:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.8)] p-4 sm:p-6 transition-transform duration-200 ease-out overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        {/* Top stage-aware gradient hairline */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${topAccentGradient} transition-all duration-500`}
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={copy.closeBtn}
          className="absolute top-3 end-3 p-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-sky-400 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Row: Exact Localized LogoMark + Faithful Emblems */}
        <div className="flex flex-wrap items-center justify-between gap-3 pe-9 pb-3 border-b border-slate-200/80 dark:border-slate-800">
          <LogoMark variant="header" language={language} />

          <div className="flex items-center gap-2.5">
            {!flagImgErr && (
              <div className="flex flex-col items-center gap-0.5">
                <img
                  src={SITE_CONFIG.emblems.flag}
                  alt={copy.algeriaFlagAlt}
                  title={copy.algeriaFlagAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setFlagImgErr(true)}
                  className="h-6 w-10 object-cover rounded-[3px] ring-1 ring-black/15 dark:ring-white/25 shadow-xs"
                />
                <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400">
                  {copy.algeriaFlagCaption}
                </span>
              </div>
            )}
            <div className="flex flex-col items-center gap-0.5">
              <AmazighFlagBadge alt={copy.amazighFlagAlt} className="h-6 w-10" />
              <span className="text-[9px] font-bold text-amber-700 dark:text-amber-400">
                {copy.amazighFlagCaption}
              </span>
            </div>
          </div>
        </div>

        {/* Sequential Stage Tabs Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          {STAGE_ORDER.map((id, idx) => {
            const isCurrent = idx === stageIndex;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setStageIndex(idx)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                  isCurrent
                    ? id === 'yennayer'
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                      : id === 'ramadan'
                      ? 'bg-amber-600 text-white border-amber-500 shadow-xs'
                      : 'bg-sky-600 text-white border-sky-500 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-400'
                }`}
              >
                {copy.stageTabs[id]}
              </button>
            );
          })}
        </div>

        {/* Subtle Auto-Advance Progress Line */}
        {autoAdvance && !reducedMotion && (
          <div className="mt-2.5 h-0.5 w-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden rounded-full">
            <div
              key={`${activeStage}-${burstSeed}`}
              style={{ animationDuration: `${AUTO_ADVANCE_MS}ms` }}
              className="h-full bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 seasonal-progress-bar origin-left"
            />
          </div>
        )}

        {/* STAGE BODY */}
        <div className="mt-4 min-h-[265px] flex flex-col justify-center">
          {/* STAGE 1: End of 2026 / Welcome 2027 */}
          {activeStage === 'new_year' && (
            <div className="space-y-4 text-center seasonal-fade-in">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/80">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{copy.newYearBadge}</span>
              </span>

              <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-slate-50 via-white to-sky-50/70 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950/40 px-4 py-6">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  {copy.fromToLabel}
                </p>
                <div className="flex items-center justify-center gap-4">
                  <span className="text-base sm:text-lg font-bold text-slate-400 dark:text-slate-500 tabular-nums line-through decoration-sky-500/50">
                    2026
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-sky-500 dark:text-sky-400 font-bold"
                  >
                    {dir === 'rtl' ? '←' : '→'}
                  </span>
                  <RollingYearDigit
                    prefix="202"
                    fromDigit="6"
                    toDigit="7"
                    flipped={flipped}
                    accentClass="text-sky-600 dark:text-sky-400"
                    sizeClass="text-5xl sm:text-7xl text-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-editorial font-extrabold text-slate-950 dark:text-white">
                  {copy.newYearTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mx-auto">
                  {copy.newYearSubtitle}
                </p>
              </div>
            </div>
          )}

          {/* STAGE 2: Amazigh New Year (Yennayer 2977 — 12 January 2027) */}
          {activeStage === 'yennayer' && (
            <div className="space-y-3.5 text-center seasonal-fade-in">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/80">
                  <span
                    dir="ltr"
                    style={{ transform: 'none', unicodeBidi: 'isolate' }}
                    className="text-sm leading-none"
                    aria-hidden="true"
                  >
                    ⵣ
                  </span>
                  <span>{copy.yennayerBadge}</span>
                </span>
              </div>

              <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-sky-50/60 via-white to-amber-50/60 dark:from-slate-950 dark:via-slate-900 dark:to-amber-950/25 px-4 py-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {copy.amazighYearTransition}:
                  </span>
                  <RollingYearDigit
                    prefix="297"
                    fromDigit="6"
                    toDigit="7"
                    flipped={flipped}
                    accentClass="text-amber-600 dark:text-amber-400"
                    sizeClass="text-3xl sm:text-4xl text-slate-950 dark:text-white"
                  />
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                    {copy.yennayerDateLabel}
                  </span>
                </div>

                {/* Live Africa/Algiers Countdown */}
                {countdown.arrived ? (
                  <p className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    {copy.yennayerActiveMessage}
                  </p>
                ) : (
                  <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto tabular-nums pt-1">
                    {[
                      { val: countdown.d, label: copy.days },
                      { val: countdown.h, label: copy.hours },
                      { val: countdown.m, label: copy.minutes },
                      { val: countdown.s, label: copy.seconds },
                    ].map((cell) => (
                      <div
                        key={cell.label}
                        className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 py-1"
                      >
                        <div className="text-sm font-extrabold text-amber-700 dark:text-amber-400 leading-none">
                          {String(cell.val).padStart(2, '0')}
                        </div>
                        <div className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                          {cell.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Interactive Regional Badges (Algeria + Cultural Variants) */}
              <div className="space-y-2 text-start">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <span className="text-[10.5px] font-bold text-emerald-700 dark:text-emerald-400 me-1">
                    {copy.regionsAlgeriaHeading}
                  </span>
                  {algeriaRegions.map((reg) => {
                    const active = reg.id === activeRegion.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => {
                          setSelectedRegion(reg.id);
                          setAutoAdvance(false);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-700 text-white border-emerald-600 shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                        }`}
                      >
                        {reg.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <span className="text-[10.5px] font-bold text-amber-700 dark:text-amber-400 me-1">
                    {copy.regionsVariantHeading}
                  </span>
                  {variantRegions.map((reg) => {
                    const active = reg.id === activeRegion.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => {
                          setSelectedRegion(reg.id);
                          setAutoAdvance(false);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-600 text-white border-amber-500 shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                        }`}
                      >
                        {reg.label}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 px-3.5 py-2.5 text-center">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {activeRegion.greeting}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {activeRegion.note}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 3: Ramadan (8 February 2027) */}
          {activeStage === 'ramadan' && (
            <div className="space-y-3.5 text-center seasonal-fade-in">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80">
                <Moon className="w-3.5 h-3.5 text-amber-500" />
                <span>{copy.ramadanBadge}</span>
              </span>

              <div className="rounded-xl border border-amber-200/70 dark:border-amber-800/40 bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/70 dark:from-slate-950 dark:via-emerald-950/30 dark:to-amber-950/20 px-4 py-4">
                <RamadanCrescentArtwork />
                <p className="mt-1 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/80 dark:bg-slate-900/80 border border-amber-300/60 dark:border-amber-700/60 text-amber-800 dark:text-amber-300 text-xs font-bold">
                  {copy.ramadanDateLabel}
                </p>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-editorial font-extrabold text-slate-950 dark:text-white">
                  {copy.ramadanTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mx-auto">
                  {copy.ramadanSubtitle}
                </p>
              </div>

              <div className="rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/35 px-3 py-2 text-[11px] font-medium text-amber-900 dark:text-amber-200 leading-relaxed">
                {copy.ramadanMoonNote}
              </div>
            </div>
          )}
        </div>

        {/* Navigation + Effects + Auto-advance Toolbar */}
        <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            {/* Prev / Next Pills */}
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-400 font-bold cursor-pointer"
              >
                {dir === 'rtl' ? (
                  <ChevronRight className="w-3.5 h-3.5" />
                ) : (
                  <ChevronLeft className="w-3.5 h-3.5" />
                )}
                <span>{copy.prevStage}</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-400 font-bold cursor-pointer"
              >
                <span>{copy.nextStage}</span>
                {dir === 'rtl' ? (
                  <ChevronLeft className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Auto-advance, Fireworks toggle & Replay */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoAdvance((v) => !v)}
                disabled={reducedMotion}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                  autoAdvance
                    ? 'border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {autoAdvance ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3" />
                )}
                <span>{autoAdvance ? copy.autoAdvanceOn : copy.autoAdvanceOff}</span>
              </button>

              <button
                type="button"
                onClick={() => setEffectsEnabled((v) => !v)}
                disabled={reducedMotion}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                  effectsEnabled
                    ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                {effectsEnabled ? (
                  <Volume2 className="w-3 h-3" />
                ) : (
                  <VolumeX className="w-3 h-3" />
                )}
                <span>{effectsEnabled ? copy.effectsOn : copy.effectsOff}</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400 font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{copy.replayBtn}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300 font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberSession}
                onChange={(e) => setRememberSession(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600 accent-sky-600 cursor-pointer"
              />
              <span>{copy.rememberSession}</span>
            </label>

            <button
              type="button"
              onClick={handleDismiss}
              className="flex-1 sm:flex-none px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white text-xs sm:text-sm font-bold shadow-md shadow-sky-600/20 transition-all cursor-pointer"
            >
              {copy.continueBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
