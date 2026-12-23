import { useState } from 'react';
import {
  Baby,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
} from 'lucide-react';
import { LanguageCode } from '../types/news';

interface KidsUnder6AndChannelsProps {
  language: LanguageCode;
}

const COLOR_SHAPE_CHALLENGES = [
  { id: 'red-circle', colorHex: '#ef4444', shape: 'circle' as const, ar: 'الدائرة الحمراء', en: 'Red Circle', fr: 'Cercle rouge' },
  { id: 'blue-square', colorHex: '#2563eb', shape: 'square' as const, ar: 'المربع الأزرق', en: 'Blue Square', fr: 'Carré bleu' },
  { id: 'green-triangle', colorHex: '#16a34a', shape: 'triangle' as const, ar: 'المثلث الأخضر', en: 'Green Triangle', fr: 'Triangle vert' },
  { id: 'amber-star', colorHex: '#f59e0b', shape: 'star' as const, ar: 'النجمة الصفراء', en: 'Yellow Star', fr: 'Étoile jaune' },
];

const COUNT_ITEMS = [
  { count: 3, emoji: '🍎', ar: 'تفاحات', en: 'apples', fr: 'pommes', letter: 'أ / A / ⴰ' },
  { count: 5, emoji: '⭐', ar: 'نجوم', en: 'stars', fr: 'étoiles', letter: 'ب / B / ⴱ' },
  { count: 4, emoji: '🐢', ar: 'سلاحف', en: 'turtles', fr: 'tortues', letter: 'ت / T / ⵜ' },
  { count: 6, emoji: '🌸', ar: 'زهور', en: 'flowers', fr: 'fleurs', letter: 'ج / J / ⵊ' },
  { count: 2, emoji: '🐦', ar: 'طيور', en: 'birds', fr: 'oiseaux', letter: 'د / D / ⴷ' },
];

const KIDS_CHANNELS = [
  {
    id: 'cn_arabic',
    nameAr: 'كرتون نتورك بالعربية',
    nameEn: 'Cartoon Network Arabic',
    url: 'https://www.cartoonnetworkarabic.com',
    accent: 'bg-slate-950 text-white border-slate-700',
    badgeColor: 'text-sky-400',
    descAr: 'بوابة خارجية مرجعية لبرامج الأطفال والأنشطة الكرتونية العائلية باللغة العربية.',
    descEn: 'External official portal reference for Arabic family animation & kids shows.',
    descFr: 'Portail officiel externe de référence pour dessins animés familiaux en arabe.',
  },
  {
    id: 'mbc3',
    nameAr: 'إم بي سي 3 (MBC3)',
    nameEn: 'MBC3',
    url: 'https://www.mbc.net/channels/mbc3',
    accent: 'bg-indigo-950 text-white border-indigo-700',
    badgeColor: 'text-amber-300',
    descAr: 'بوابة خارجية رسمية لبرامج الترفيه التعليمي والمسابقات المناسبة للأطفال والأسرة.',
    descEn: 'External official portal reference for educational entertainment & kids programs.',
    descFr: 'Portail officiel externe de référence pour programmes éducatifs jeunesse.',
  },
  {
    id: 'nickelodeon_arabia',
    nameAr: 'نيكلوديون عربية',
    nameEn: 'Nickelodeon Arabia',
    url: 'https://www.nickarabia.net',
    accent: 'bg-orange-950 text-white border-orange-700',
    badgeColor: 'text-orange-300',
    descAr: 'بوابة خارجية رسمية لمحتوى الأطفال التفاعلي والمسلسلات الكرتونية المدبلجة.',
    descEn: 'External official portal reference for dubbed kids series & interactive fun.',
    descFr: 'Portail officiel externe de référence pour séries jeunesse doublées.',
  },
];

export function KidsUnder6AndChannels({ language }: KidsUnder6AndChannelsProps) {
  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const [targetIdx, setTargetIdx] = useState(0);
  const [stars, setStars] = useState(0);
  const [shapeFeedback, setShapeFeedback] = useState<'none' | 'ok' | 'try'>('none');

  const [countIdx, setCountIdx] = useState(0);
  const [countFeedback, setCountFeedback] = useState<'none' | 'ok' | 'try'>('none');

  const targetShape = COLOR_SHAPE_CHALLENGES[targetIdx];
  const currentCount = COUNT_ITEMS[countIdx];

  const pickLabel = (item: { ar: string; en: string; fr: string }) =>
    isAr ? item.ar : isFr ? item.fr : item.en;

  const handlePickShape = (id: string) => {
    if (id === targetShape.id) {
      setShapeFeedback('ok');
      setStars((s) => s + 1);
    } else {
      setShapeFeedback('try');
    }
  };

  const nextShape = () => {
    setShapeFeedback('none');
    setTargetIdx((i) => (i + 1) % COLOR_SHAPE_CHALLENGES.length);
  };

  const handlePickNumber = (num: number) => {
    if (num === currentCount.count) {
      setCountFeedback('ok');
      setStars((s) => s + 1);
    } else {
      setCountFeedback('try');
    }
  };

  const nextCount = () => {
    setCountFeedback('none');
    setCountIdx((i) => (i + 1) % COUNT_ITEMS.length);
  };

  const renderShapeSvg = (shape: 'circle' | 'square' | 'triangle' | 'star', color: string) => (
    <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
      {shape === 'circle' && <circle cx="32" cy="32" r="24" fill={color} />}
      {shape === 'square' && <rect x="10" y="10" width="44" height="44" rx="8" fill={color} />}
      {shape === 'triangle' && <polygon points="32,8 56,54 8,54" fill={color} />}
      {shape === 'star' && (
        <polygon
          points="32,6 39,24 58,24 43,36 49,55 32,44 15,55 21,36 6,24 25,24"
          fill={color}
        />
      )}
    </svg>
  );

  return (
    <div className="space-y-8 pt-6 border-t border-slate-200 dark:border-slate-800">
      {/* Under-6 Safe Learning Corner */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Baby className="w-5 h-5 text-pink-600 dark:text-pink-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'ركن البراعم (أقل من 6 سنوات) — ألوان، أشكال، عدّ وحروف'
                : isFr
                  ? 'Coin des tout-petits (< 6 ans) — Couleurs, formes et nombres'
                  : 'Under-6 Safe Corner — Colors, Shapes, Counting & Letters'}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>
              {isAr ? 'نجومك:' : 'Stars:'} {stars}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Game 1: Color & Shape Matching */}
          <div className="bg-white dark:bg-slate-900 border border-pink-200 dark:border-pink-900/60 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-pink-700 dark:text-pink-400">
                {isAr ? 'لعبة مطابقة اللون والشكل' : isFr ? 'Jeu formes et couleurs' : 'Shape & Color Match'}
              </span>
              <button
                type="button"
                onClick={nextShape}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-pink-600 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'التالي' : 'Next'}</span>
              </button>
            </div>

            <p className="text-base font-extrabold text-slate-900 dark:text-white text-center py-2 rounded-lg bg-pink-50 dark:bg-pink-950/30 border border-pink-200/70 dark:border-pink-800/50">
              {isAr
                ? `اختر: ${pickLabel(targetShape)}`
                : isFr
                  ? `Choisis : ${pickLabel(targetShape)}`
                  : `Tap: ${pickLabel(targetShape)}`}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {COLOR_SHAPE_CHALLENGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickShape(item.id)}
                  className="p-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-pink-500 bg-slate-50 dark:bg-slate-950 flex flex-col items-center gap-1.5 cursor-pointer transition-transform active:scale-95"
                >
                  {renderShapeSvg(item.shape, item.colorHex)}
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    {pickLabel(item)}
                  </span>
                </button>
              ))}
            </div>

            {shapeFeedback === 'ok' && (
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'ممتاز يا بطل! ربحت نجمة جديدة.' : 'Great job! You earned a star.'}</span>
              </div>
            )}
            {shapeFeedback === 'try' && (
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                {isAr ? 'محاولة جميلة! جرّب شكلاً آخر.' : 'Nice try! Pick another shape.'}
              </p>
            )}
          </div>

          {/* Game 2: Counting & Starter Letters */}
          <div className="bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-900/60 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                {isAr ? 'لعبة العدّ والحروف (1–10)' : isFr ? 'Compter et lettres' : 'Counting & Starter Letters'}
              </span>
              <button
                type="button"
                onClick={nextCount}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-sky-600 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'التالي' : 'Next'}</span>
              </button>
            </div>

            <div className="p-3 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/50 text-center space-y-2">
              <p className="text-xs font-bold text-sky-800 dark:text-sky-300">
                {isAr ? 'حرف اليوم:' : 'Letters:'} <span dir="ltr">{currentCount.letter}</span>
              </p>
              <div className="text-2xl sm:text-3xl tracking-widest leading-relaxed">
                {Array.from({ length: currentCount.count }).map((_, i) => (
                  <span key={i} className="inline-block mx-0.5">
                    {currentCount.emoji}
                  </span>
                ))}
              </div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {isAr
                  ? `كم عدد ${currentCount.ar}؟`
                  : isFr
                    ? `Combien de ${currentCount.fr} ?`
                    : `How many ${currentCount.en}?`}
              </p>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePickNumber(num)}
                  className="py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:bg-sky-600 hover:text-white hover:border-sky-600 font-extrabold text-sm cursor-pointer transition-colors"
                >
                  {num}
                </button>
              ))}
            </div>

            {countFeedback === 'ok' && (
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? `أحسنت! العدد الصحيح هو ${currentCount.count}.` : `Correct! The answer is ${currentCount.count}.`}</span>
              </div>
            )}
            {countFeedback === 'try' && (
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                {isAr ? 'أعد العدّ ببطء وجرّب مرة أخرى.' : 'Count slowly and try again.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Arabic Kids Channels External Reference Showcase */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'دليل قنوات الأطفال العربية (روابط خارجية مرجعية)'
                : isFr
                  ? 'Chaînes jeunesse arabes (portails externes officiels)'
                  : 'Arabic Kids Channels Showcase (External Official Portals)'}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {isAr ? 'إشراف عائلي · روابط آمنة خارجية' : 'Parental Guidance · External Links'}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {KIDS_CHANNELS.map((ch) => (
            <div
              key={ch.id}
              className={`rounded-xl border p-5 flex flex-col justify-between gap-4 ${ch.accent}`}
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider opacity-80">
                  <Sparkles className={`w-3.5 h-3.5 ${ch.badgeColor}`} />
                  <span>{isAr ? 'بوابة مرجعية خارجية' : 'External Reference'}</span>
                </div>
                <h4 className="text-base font-extrabold">
                  {isAr ? ch.nameAr : ch.nameEn}
                </h4>
                <p className="text-xs opacity-85 leading-relaxed">
                  {isAr ? ch.descAr : isFr ? ch.descFr : ch.descEn}
                </p>
              </div>
              <a
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition-colors"
              >
                <span>{isAr ? 'زيارة البوابة الرسمية' : 'Visit Official Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3">
          {isAr
            ? 'تنويه شفافية: القنوات المذكورة أعلاه (كرتون نتورك بالعربية، MBC3، نيكلوديون عربية) معروضة كروابط بوابات خارجية مرجعية لأغراض إرشادية وترفيهية فقط، ولا يدّعي «مدار برس» وجود عقود شراكة تجارية أو حقوق بث حصرية.'
            : isFr
              ? 'Transparence : ces chaînes jeunesse sont listées uniquement à titre de portails externes de référence sans contrat de diffusion exclusif revendiqué.'
              : 'Transparency notice: Cartoon Network Arabic, MBC3, and Nickelodeon Arabia are listed strictly as external official portal references for family convenience — no fabricated legal partnerships or exclusive broadcast contracts are claimed.'}
        </p>
      </section>
    </div>
  );
}
