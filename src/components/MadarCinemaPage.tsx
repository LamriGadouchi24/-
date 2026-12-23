import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Clock,
  Film,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { LanguageCode } from '../types/news';
import { safeStorage } from '../utils/safeBrowser';

interface MadarCinemaPageProps {
  language: LanguageCode;
  onBackHome: () => void;
  onOpenLiveApp?: () => void;
}

type CinemaCategory = 'all' | 'originals' | 'documentary' | 'history' | 'drama' | 'culture';

interface CinemaTitle {
  id: string;
  category: Exclude<CinemaCategory, 'all'>;
  isOriginal: boolean;
  year: string;
  duration: string;
  country: string;
  image: string;
  title: { ar: string; en: string; fr: string };
  synopsis: { ar: string; en: string; fr: string };
  trailerNote: { ar: string; en: string; fr: string };
}

const CINEMA_CATALOG: CinemaTitle[] = [
  {
    id: 'mc-constantine-bridges',
    category: 'originals',
    isOriginal: true,
    year: '2027',
    duration: '52 min',
    country: 'DZ',
    image: '/src/assets/images/constantine_bridges_malouf_heritage_1797586033413.jpg',
    title: {
      ar: 'جسور الذاكرة — قسنطينة بصوت المالوف',
      en: 'Bridges of Memory — Constantine in Malouf',
      fr: 'Ponts de mémoire — Constantine en Malouf',
    },
    synopsis: {
      ar: 'إنتاج أصلي من «مدار سينما» يرافق أجيال الموسيقى الأندلسية والمالوف فوق جسور مدينة قسنطينة العريقة.',
      en: 'A Madar Cinema original following generations of Malouf musicians across the iconic bridges of Constantine.',
      fr: 'Une production originale Madar Cinema dédiée à l’héritage du Malouf à Constantine.',
    },
    trailerNote: {
      ar: 'ملخص تشويقي (معاينة مفهوم إنتاج أصلي — بدون بث فيديو تجاري مدفوع).',
      en: 'Concept trailer synopsis (original production preview — demo catalog).',
      fr: 'Synopsis de bande-annonce (aperçu de production originale — catalogue démo).',
    },
  },
  {
    id: 'mc-tassili-voices',
    category: 'history',
    isOriginal: true,
    year: '2027',
    duration: '48 min',
    country: 'DZ',
    image: '/src/assets/images/amazigh_tassili_tifinagh_heritage_1797586033657.jpg',
    title: {
      ar: 'تاسيلي: حروف الصخر وذاكرة تيفيناغ',
      en: 'Tassili: Letters of Stone & Tifinagh Memory',
      fr: 'Tassili : Lettres de pierre et mémoire Tifinagh',
    },
    synopsis: {
      ar: 'سلسلة وثائقية أصلية تستعرض النقوش الصخرية وتاريخ الحضارة الأمازيغية في قلب الصحراء الجزائرية.',
      en: 'An original documentary series exploring Tassili rock art and Amazigh heritage in the Algerian Sahara.',
      fr: 'Série documentaire originale consacrée aux gravures du Tassili et au patrimoine amazigh.',
    },
    trailerNote: {
      ar: 'عرض مفاهيمي لإنتاج وثائقي — متاح كبطاقة كتالوج تجريبية.',
      en: 'Documentary concept card — available inside this Beta catalog showcase.',
      fr: 'Fiche concept documentaire disponible dans ce catalogue Bêta.',
    },
  },
  {
    id: 'mc-casbah-pages',
    category: 'culture',
    isOriginal: false,
    year: '2026',
    duration: '61 min',
    country: 'DZ',
    image: '/src/assets/images/algiers_casbah_culture_books_1797539066468.jpg',
    title: {
      ar: 'دروب القصبة والمكتبات المنسية',
      en: 'Alleys of the Casbah & Forgotten Bookshops',
      fr: 'Ruelles de la Casbah et librairies oubliées',
    },
    synopsis: {
      ar: 'عمل ثقافي مستقطب يوثّق حكايات الوراقين والكتاب والمعمار التاريخي في العاصمة الجزائر.',
      en: 'Acquired regional cultural film celebrating booksellers, writers, and historic architecture in Algiers.',
      fr: 'Film culturel régional sur les libraires et la mémoire architecturale d’Alger.',
    },
    trailerNote: {
      ar: 'بطاقة عرض تجريبية لعنوان ثقافي مغاربي.',
      en: 'Preview card for a Maghreb cultural catalog title.',
      fr: 'Fiche d’aperçu d’un titre culturel maghrébin.',
    },
  },
  {
    id: 'mc-solar-horizon',
    category: 'documentary',
    isOriginal: true,
    year: '2027',
    duration: '44 min',
    country: 'DZ',
    image: '/src/assets/images/algeria_solar_sahara_energy_1797539065042.jpg',
    title: {
      ar: 'أفق الشمس: ثورة الطاقة في الجنوب الكبير',
      en: 'Solar Horizon: Energy Transition in the Sahara',
      fr: 'Horizon solaire : la transition énergétique au Sahara',
    },
    synopsis: {
      ar: 'وثائقي علمي يتتبع مشاريع الطاقة الشمسية والربط القاري النظيف نحو شمال إفريقيا وأوروبا.',
      en: 'Science documentary tracking solar corridors and clean-energy infrastructure connecting North Africa.',
      fr: 'Documentaire scientifique sur les corridors solaires nord-africains.',
    },
    trailerNote: {
      ar: 'ملخص حلقة تجريبية من سلسلة «مدار سينما» الوثائقية.',
      en: 'Sample episode overview from the Madar Cinema documentary slate.',
      fr: 'Aperçu d’épisode de la collection documentaire Madar Cinema.',
    },
  },
  {
    id: 'mc-zellige-craft',
    category: 'drama',
    isOriginal: false,
    year: '2026',
    duration: '58 min',
    country: 'DZ',
    image: '/src/assets/images/algeria_zellige_caftan_heritage_1797586033262.jpg',
    title: {
      ar: 'خيط الزليج والقفطان — دراما اجتماعية',
      en: 'Thread of Zellige & Caftan — Social Drama',
      fr: 'Fil de Zellige et Caftan — Drame social',
    },
    synopsis: {
      ar: 'دراما شمال إفريقية معاصرة تسلّط الضوء على الحرفيين الشباب وإحياء الأزياء التقليدية الجزائرية.',
      en: 'Contemporary North African drama following young artisans reviving traditional Algerian craftsmanship.',
      fr: 'Drame nord-africain contemporain autour des jeunes artisans du patrimoine.',
    },
    trailerNote: {
      ar: 'بطاقة تعريفية تجريبية (لا توجد حقوق بث خارجية مفعّلة بعد).',
      en: 'Demo showcase card (external licensing not claimed as active).',
      fr: 'Fiche de démonstration (aucune licence externe active revendiquée).',
    },
  },
  {
    id: 'mc-newsroom-2027',
    category: 'originals',
    isOriginal: true,
    year: '2027',
    duration: '40 min',
    country: 'DZ',
    image: '/src/assets/images/algeria_digital_newsroom_studio_1797586035363.jpg',
    title: {
      ar: 'خلف الكواليس: غرفة الأخبار الرقمية 2027',
      en: 'Behind the Desk: Digital Newsroom 2027',
      fr: 'En coulisses : la rédaction numérique 2027',
    },
    synopsis: {
      ar: 'فيلم وثائقي أصلي عن تحوّلات الصحافة الإلكترونية، التحقق من المصادر، وتحديات الذكاء الاصطناعي.',
      en: 'Original behind-the-scenes film on digital journalism, verification, and AI in North African newsrooms.',
      fr: 'Film original sur le journalisme numérique, la vérification et l’IA.',
    },
    trailerNote: {
      ar: 'إنتاج تجريبي ضمن منظومة «مدار برس».',
      en: 'Concept original produced for the Madar Press ecosystem showcase.',
      fr: 'Concept original pour l’écosystème Madar Press.',
    },
  },
];

function MadarCinemaLogoSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12 shrink-0"
      aria-label="Madar Cinema Logo"
      role="img"
    >
      <rect width="64" height="64" rx="16" fill="#0f172a" />
      <rect x="10" y="14" width="44" height="36" rx="6" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
      <polygon points="27,23 43,32 27,41" fill="#f59e0b" />
      <circle cx="51" cy="13" r="4" fill="#0ea5e9" />
    </svg>
  );
}

const WATCHLIST_KEY = 'madar_cinema_watchlist';

export function MadarCinemaPage({
  language,
  onBackHome,
  onOpenLiveApp,
}: MadarCinemaPageProps) {
  const [category, setCategory] = useState<CinemaCategory>('all');
  const [selected, setSelected] = useState<CinemaTitle | null>(null);
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const raw = safeStorage.getItem(WATCHLIST_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const pick = (obj: { ar: string; en: string; fr: string }) =>
    language === 'fr' ? obj.fr : language === 'ar' ? obj.ar : obj.en;

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  const tabs: { id: CinemaCategory; label: string }[] = [
    { id: 'all', label: isAr ? 'الكل' : isFr ? 'Tout' : 'All' },
    { id: 'originals', label: isAr ? 'إنتاجات أصلية' : isFr ? 'Originaux' : 'Originals' },
    { id: 'documentary', label: isAr ? 'وثائقي' : isFr ? 'Documentaire' : 'Documentary' },
    { id: 'history', label: isAr ? 'تاريخ' : isFr ? 'Histoire' : 'History' },
    { id: 'drama', label: isAr ? 'دراما' : isFr ? 'Drame' : 'Drama' },
    { id: 'culture', label: isAr ? 'ثقافة' : isFr ? 'Culture' : 'Culture' },
  ];

  const filtered =
    category === 'all'
      ? CINEMA_CATALOG
      : CINEMA_CATALOG.filter((item) => item.category === category);

  const toggleWatchlist = (id: string) => {
    setWatchlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      safeStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>{isAr ? 'العودة إلى الرئيسية' : isFr ? 'Retour à l’accueil' : 'Back to Home'}</span>
        </button>

        {onOpenLiveApp && (
          <button
            type="button"
            onClick={onOpenLiveApp}
            className="text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            {isAr ? 'تطبيق «مدار لايف» →' : 'Madar Live App →'}
          </button>
        )}
      </div>

      {/* Cinema Hero Banner */}
      <section className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MadarCinemaLogoSvg />
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-400 mb-1">
                <Film className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'معاينة كتالوج — بيتا (شمال إفريقيا)'
                    : isFr
                      ? 'Catalogue Bêta — Afrique du Nord'
                      : 'BETA CATALOG PREVIEW — North Africa'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isAr
                  ? '«مدار سينما» — الإنتاجات الأصلية والوثائقيات'
                  : isFr
                    ? 'Madar Cinema — Productions Originales'
                    : 'Madar Cinema — Originals & Regional Streaming'}
              </h1>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold">
            <Bookmark className="w-4 h-4 text-amber-400" />
            <span>
              {isAr ? 'قائمة المشاهدة:' : isFr ? 'Ma liste :' : 'Watchlist:'} {watchlist.length}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'منصة عرض تجريبية للأفلام الوثائقية، الأعمال الثقافية المغاربية، والإنتاجات الأصلية لـ «مدار برس». جميع العناوين معروضة كبطاقات معاينة وملخصات مفاهيمية دون ادعاء حقوق بث تجاري خارجي غير مرخّص.'
            : isFr
              ? 'Aperçu de la plateforme streaming dédiée aux documentaires, créations originales Madar et titres culturels d’Afrique du Nord (catalogue démo sans diffusion payante).'
              : 'Preview showcase for North Africa documentaries, acquired cultural concepts, and original Madar productions. Honest demo catalog with no fabricated commercial licensing claims.'}
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                category === tab.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const inWatchlist = watchlist.includes(item.id);
          return (
            <article
              key={item.id}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={pick(item.title)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 start-3 flex items-center gap-1.5">
                  {item.isOriginal && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-extrabold">
                      <Sparkles className="w-3 h-3" />
                      <span>{isAr ? 'أصلي' : 'ORIGINAL'}</span>
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-bold">
                    {item.year}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={pick(item.title)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg">
                    <Play className="w-5 h-5 fill-current ms-0.5" />
                  </span>
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col gap-3">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{item.duration}</span>
                  </span>
                  <span className="font-bold">{item.country}</span>
                </div>

                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {pick(item.title)}
                </h2>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {pick(item.synopsis)}
                </p>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold hover:opacity-90 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isAr ? 'ملخص العرض' : isFr ? 'Aperçu' : 'Synopsis'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWatchlist(item.id)}
                    className={`px-3 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                      inWatchlist
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${inWatchlist ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Honesty Notice */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
        <p>
          {isAr
            ? 'تنبيه شفافية: كتالوج «مدار سينما» يمثل نموذجاً تجريبياً (Beta Showcase) لإبراز رؤية الإنتاجات الأصلية المغاربية، ولا يدّعي إبرام عقود توزيع سينمائي أو بث مدفوع خارجي.'
            : isFr
              ? 'Note de transparence : Madar Cinema est une vitrine Bêta de démonstration et ne revendique aucun contrat de diffusion commerciale externe.'
              : 'Transparency notice: Madar Cinema is a Beta catalog showcase illustrating North African original productions, with no fabricated external licensing or paid streaming settlement claims.'}
        </p>
      </div>

      {/* Synopsis / Trailer Preview Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-slate-950">
              <img
                src={selected.image}
                alt={pick(selected.title)}
                className="w-full h-full object-cover opacity-80"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-3 end-3 p-2 rounded-full bg-slate-950/80 text-white hover:bg-red-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-bold">
                <Film className="w-3.5 h-3.5" />
                <span>{selected.year} · {selected.duration}</span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {pick(selected.title)}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {pick(selected.synopsis)}
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 rounded-lg">
                {pick(selected.trailerNote)}
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => toggleWatchlist(selected.id)}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  {watchlist.includes(selected.id)
                    ? isAr
                      ? 'إزالة من القائمة'
                      : 'Remove from Watchlist'
                    : isAr
                      ? 'حفظ في قائمة المشاهدة'
                      : 'Save to Watchlist'}
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'إغلاق' : isFr ? 'Fermer' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
