import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Eye,
  Gamepad2,
  Grid,
  Languages,
  Lightbulb,
  Loader2,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import {
  ADULT_SCRAMBLE_PUZZLES,
  ADULT_TRIVIA_QUESTIONS,
  CROSSWORD_PUZZLES,
  CrosswordPuzzle,
  DID_YOU_KNOW_CARDS,
  KIDS_MEMORY_PAIRS,
  KIDS_WORD_PUZZLES,
  TRANSLATION_CHALLENGE_BANK,
} from '../data/gamesData';
import { LanguageCode } from '../types/news';
import { safeStorage } from '../utils/safeBrowser';
import { KidsUnder6AndChannels } from './KidsUnder6AndChannels';

interface GamesHubPageProps {
  language: LanguageCode;
  onBackHome: () => void;
}

type GameTab = 'all' | 'crossword' | 'crush' | 'translator' | 'kids';

interface CrushTile {
  id: number;
  kind: number;
}

const CRUSH_GEMS = [
  { symbol: 'ⵣ', label: 'Yaz', cls: 'bg-sky-100 dark:bg-sky-950/60 border-sky-400 text-sky-700 dark:text-sky-300' },
  { symbol: '🏺', label: 'Zellige', cls: 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-800' },
  { symbol: '👗', label: 'Caftan', cls: 'bg-rose-100 dark:bg-rose-950/60 border-rose-400 text-rose-800' },
  { symbol: '🌉', label: 'Bridges', cls: 'bg-indigo-100 dark:bg-indigo-950/60 border-indigo-400 text-indigo-800' },
  { symbol: '🍲', label: 'Couscous', cls: 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-400 text-emerald-800' },
  { symbol: '🌙', label: 'Crescent', cls: 'bg-teal-100 dark:bg-teal-950/60 border-teal-400 text-teal-800' },
];

const GAMES_LABELS: Record<
  LanguageCode,
  {
    tabs: {
      all: string;
      crossword: string;
      crush: string;
      translator: string;
      kids: string;
    };
    highScore: string;
    crosswordHeading: string;
    across: string;
    down: string;
    checkGrid: string;
    revealHint: string;
    clearGrid: string;
    solvedBanner: string;
    crushHeading: string;
    crushSubtitle: string;
    crushScore: string;
    crushMoves: string;
    crushCombo: string;
    shuffleBoard: string;
    newGame: string;
    invalidSwap: string;
    transHeading: string;
    transSubtitle: string;
    sourceLang: string;
    targetLang: string;
    swapLangs: string;
    translateBtn: string;
    translating: string;
    inputPlaceholder: string;
    sampleChipsLabel: string;
    listenBtn: string;
    challengeTitle: string;
    checkGuess: string;
    correctAnswer: string;
    tryAgain: string;
    nextPhrase: string;
  }
> = {
  ar: {
    tabs: {
      all: 'جميع الألعاب',
      crossword: 'الكلمات المتقاطعة',
      crush: 'لعبة كراش التراثية',
      translator: 'لعبة الترجمة (8 لغات)',
      kids: 'ركن الصغار',
    },
    highScore: 'أعلى رصيد',
    crosswordHeading: 'الكلمات المتقاطعة الثقافية والصحفية',
    across: 'أفقياً',
    down: 'عمودياً',
    checkGrid: 'تحقق من الشبكة',
    revealHint: 'كشف حرف',
    clearGrid: 'مسح الشبكة',
    solvedBanner: 'أحسنت! تم حل شبكة الكلمات المتقاطعة بنجاح تام.',
    crushHeading: 'لعبة كراش التراث الجزائري (طابق 3 أو أكثر)',
    crushSubtitle: 'انقر على قطعتين متجاورتين لتبديلهما وتكوين صف أو عمود من 3 رموز جزائرية متطابقة.',
    crushScore: 'النقاط',
    crushMoves: 'الحركات',
    crushCombo: 'التتابع',
    shuffleBoard: 'خلط اللوحة',
    newGame: 'جولة جديدة',
    invalidSwap: 'يجب أن يكوّن التبديل 3 رموز متطابقة على الأقل.',
    transHeading: 'لعبة الترجمة التفاعلية بـ 8 لغات',
    transSubtitle: 'اكتب أي كلمة أو جملة أو اختر عبارة جاهزة وتعرّف على ترجمتها ونطقها عبر لغات مدار برس الثماني.',
    sourceLang: 'من لغة',
    targetLang: 'إلى لغة',
    swapLangs: 'عكس اللغتين',
    translateBtn: 'ترجم الآن',
    translating: 'جاري الترجمة...',
    inputPlaceholder: 'اكتب كلمة أو جملة للترجمة في أي لغة...',
    sampleChipsLabel: 'عبارات تراثية وصحفية سريعة:',
    listenBtn: 'استماع للنطق',
    challengeTitle: 'تحدي تخمين المعنى (+15 نقطة)',
    checkGuess: 'تحقق من الإجابة',
    correctAnswer: 'إجابة صحيحة! أحسنت.',
    tryAgain: 'ليست هذه، حاول مرة أخرى أو اقرأ التلميح.',
    nextPhrase: 'العبارة التالية',
  },
  zgh_tifinagh: {
    tabs: {
      all: 'ⵜⵓⵔⴰⵔⵉⵏ ⵎⴰⵕⵕⴰ',
      crossword: 'ⵉⵡⴰⵍⵉⵡⵏ ⵉⵜⵜⵡⴰⵣⴷⵉⵏ',
      crush: 'ⵜⵓⵔⴰⵔⵜ ⵏ ⴽⵕⴰⵛ',
      translator: 'ⵜⵓⵔⴰⵔⵜ ⵏ ⵓⵙⵓⵖⵍ (8)',
      kids: 'ⵜⵓⵔⴰⵔⵉⵏ ⵏ ⵡⴰⵣⵣⴰⵏⵏ',
    },
    highScore: 'ⵜⴰⴼⵙⵏⴰ ⵜⴰⵎⵇⵇⵔⴰⵏⵜ',
    crosswordHeading: 'ⵉⵡⴰⵍⵉⵡⵏ ⵉⵜⵜⵡⴰⵣⴷⵉⵏ ⵏ ⵜⴷⵍⵙⴰ',
    across: 'ⵙ ⵜⵉⵖⵣⵉ',
    down: 'ⵙ ⵓⴱⴷⴰⴷ',
    checkGrid: 'ⵙⴼⵇⴷ',
    revealHint: 'ⵙⴽⵏ ⴰⵙⴽⴽⵉⵍ',
    clearGrid: 'ⵙⴼⴹ',
    solvedBanner: 'ⴰⵢⵢⵓⵣ! ⵜⵓⴼⵉⴷ ⵉⵡⴰⵍⵉⵡⵏ ⵎⴰⵕⵕⴰ.',
    crushHeading: 'ⴽⵕⴰⵛ ⵏ ⵜⴰⵢⵙⵉ ⵜⴰⵣⵣⴰⵢⵔⵉⵜ (3+)',
    crushSubtitle: 'ⵙⵎⵙⴽⵍ ⵙⵏⴰⵜ ⵜⵡⵍⴰⴼⵉⵏ ⵉ ⵓⵙⵎⵓⵏ ⵏ 3 ⵉⵣⴰⵎⵓⵍⵏ.',
    crushScore: 'ⵜⵉⵏⵇⵇⴰⴹ',
    crushMoves: 'ⵉⵎⵓⵙⵙⵓⵜⵏ',
    crushCombo: 'ⴰⵙⵎⵓⵏ',
    shuffleBoard: 'ⵙⵔⵡⵉ',
    newGame: 'ⵜⵓⵔⴰⵔⵜ ⵜⴰⵎⴰⵢⵏⵓⵜ',
    invalidSwap: 'ⵉⵍⴰⵇ ⴰⴷ ⵉⵍⵉⵏ 3 ⵉⵣⴰⵎⵓⵍⵏ.',
    transHeading: 'ⵜⵓⵔⴰⵔⵜ ⵏ ⵓⵙⵓⵖⵍ ⵙ 8 ⵏ ⵜⵓⵜⵍⴰⵢⵉⵏ',
    transSubtitle: 'ⴰⵔⴰ ⴰⵡⴰⵍ ⵏⵖ ⵜⴰⵡⵉⵏⵙⵜ ⴰⴼⴰⴷ ⴰⴷ ⵜⵙⵙⵓⵖⵍⴷ ⴳⵔ 8 ⵏ ⵜⵓⵜⵍⴰⵢⵉⵏ.',
    sourceLang: 'ⵙⴳ',
    targetLang: 'ⵖⵔ',
    swapLangs: 'ⵙⵏⴼⵍ',
    translateBtn: 'ⵙⵓⵖⵍ',
    translating: 'ⴰⵙⵓⵖⵍ...',
    inputPlaceholder: 'ⴰⵔⴰ ⴰⵡⴰⵍ ⵉ ⵓⵙⵓⵖⵍ...',
    sampleChipsLabel: 'ⵜⵉⵡⵉⵏⴰⵙ ⵏ ⵓⵙⵓⵖⵍ:',
    listenBtn: 'ⵙⴼⵍⴷ',
    challengeTitle: 'ⴰⵔⵎ ⴰⵙⵓⵖⵍ (+15)',
    checkGuess: 'ⵙⴼⵇⴷ',
    correctAnswer: 'ⵉⴼⵔⴰ! ⵜⵓⴼⵉⴷ ⵜⵉⴷⵜ.',
    tryAgain: 'ⴰⵔⵎ ⵜⵉⴽⵍⵜ ⵏⵏⵉⴹⵏ.',
    nextPhrase: 'ⵜⴰⵡⵉⵏⵙⵜ ⴷ ⵉⵜⵜⴷⵓⵏ',
  },
  zgh_latin: {
    tabs: {
      all: 'Uraren merra',
      crossword: 'Awalen yettwazdin',
      crush: 'Urar n Crush',
      translator: 'Urar n Usuɣel (8)',
      kids: 'Tiɣmert n warrac',
    },
    highScore: 'Agemmuḍ ameqqran',
    crosswordHeading: 'Awalen yettwazdin n Tgemmi d Tɣamsa',
    across: 'Aglawan',
    down: 'Ubdid',
    checkGrid: 'Sfeqd',
    revealHint: 'Sken asekkil',
    clearGrid: 'Sfeḍ',
    solvedBanner: 'Ayyuz! Telliḍ awal s wallal igerrzen.',
    crushHeading: 'Crush n Tgemmi Tazzayrit (3+)',
    crushSubtitle: 'Bdel sin yizamulen yemqaraben iwakken ad d-tesnulfuḍ 3 yemqaraben.',
    crushScore: 'Tineqqaḍ',
    crushMoves: 'Imussuten',
    crushCombo: 'Asmun',
    shuffleBoard: 'Serwi',
    newGame: 'Urar amaynut',
    invalidSwap: 'Yessefk ad ilin 3 yizamulen.',
    transHeading: 'Urar n Usuɣel s 8 n tutlayin',
    transSubtitle: 'Aru kra n wawal neɣ tafyirt iwakken ad tt-tessenfled gar 8 tutlayin.',
    sourceLang: 'Seg',
    targetLang: 'Ɣer',
    swapLangs: 'Senfel',
    translateBtn: 'Suɣel tura',
    translating: 'Asuɣel...',
    inputPlaceholder: 'Aru awal i usuɣel...',
    sampleChipsLabel: 'Tifyar n tgemmi:',
    listenBtn: 'Sel',
    challengeTitle: 'Akayad n usuɣel (+15 pts)',
    checkGuess: 'Sfeqd',
    correctAnswer: 'Igerrez! Tiririt tameɣtut.',
    tryAgain: 'Ɛreḍ tikelt-nniḍen.',
    nextPhrase: 'Tafyirt d-iteddun',
  },
  en: {
    tabs: {
      all: 'All Games',
      crossword: 'Crosswords',
      crush: 'Heritage Crush',
      translator: '8-Language Translator',
      kids: 'Kids Corner',
    },
    highScore: 'High Score',
    crosswordHeading: 'Cultural & Journalism Crosswords',
    across: 'Across',
    down: 'Down',
    checkGrid: 'Check Answers',
    revealHint: 'Reveal Letter',
    clearGrid: 'Clear Grid',
    solvedBanner: 'Well done! You solved the entire crossword puzzle.',
    crushHeading: 'Algerian Heritage Crush (Match 3+)',
    crushSubtitle: 'Select two adjacent cultural symbols to swap them and align 3 or more matching gems.',
    crushScore: 'Score',
    crushMoves: 'Moves',
    crushCombo: 'Combo',
    shuffleBoard: 'Shuffle',
    newGame: 'New Game',
    invalidSwap: 'Swap must create a row or column of at least 3 matching icons.',
    transHeading: 'Interactive 8-Language Translation Game',
    transSubtitle: 'Enter any phrase or pick a cultural chip to translate and hear pronunciation across all 8 Madar Press languages.',
    sourceLang: 'From',
    targetLang: 'To',
    swapLangs: 'Swap',
    translateBtn: 'Translate',
    translating: 'Translating...',
    inputPlaceholder: 'Type any word or sentence to translate...',
    sampleChipsLabel: 'Quick Heritage & Media Phrases:',
    listenBtn: 'Listen',
    challengeTitle: 'Translation Meaning Challenge (+15 pts)',
    checkGuess: 'Check Guess',
    correctAnswer: 'Correct translation! Well played.',
    tryAgain: 'Not quite — try another option.',
    nextPhrase: 'Next Challenge',
  },
  fr: {
    tabs: {
      all: 'Tous les jeux',
      crossword: 'Mots croisés',
      crush: 'Heritage Crush',
      translator: 'Jeu Traduction (8 langues)',
      kids: 'Espace Enfants',
    },
    highScore: 'Meilleur score',
    crosswordHeading: 'Mots croisés culturels et journalistiques',
    across: 'Horizontal',
    down: 'Vertical',
    checkGrid: 'Vérifier',
    revealHint: 'Indice',
    clearGrid: 'Effacer',
    solvedBanner: 'Bravo ! Grille de mots croisés complétée.',
    crushHeading: 'Algerian Heritage Crush (Alignez 3+)',
    crushSubtitle: 'Permutez deux tuiles adjacentes pour aligner au moins 3 symboles algériens identiques.',
    crushScore: 'Score',
    crushMoves: 'Coups',
    crushCombo: 'Combo',
    shuffleBoard: 'Mélanger',
    newGame: 'Nouvelle partie',
    invalidSwap: 'L’échange doit aligner au moins 3 icônes identiques.',
    transHeading: 'Jeu interactif de traduction en 8 langues',
    transSubtitle: 'Saisissez un texte ou choisissez une expression pour la traduire et l’écouter dans les 8 langues.',
    sourceLang: 'De',
    targetLang: 'Vers',
    swapLangs: 'Inverser',
    translateBtn: 'Traduire',
    translating: 'Traduction...',
    inputPlaceholder: 'Écrivez un mot ou une phrase...',
    sampleChipsLabel: 'Expressions patrimoniales rapides :',
    listenBtn: 'Écouter',
    challengeTitle: 'Défi de traduction (+15 pts)',
    checkGuess: 'Vérifier',
    correctAnswer: 'Exact ! Excellente réponse.',
    tryAgain: 'Essayez une autre proposition.',
    nextPhrase: 'Suivant',
  },
  zh: {
    tabs: {
      all: '全部游戏',
      crossword: '填字游戏',
      crush: '文化遗产消消乐',
      translator: '8语种翻译游戏',
      kids: '少儿益智角',
    },
    highScore: '最高纪录',
    crosswordHeading: '文化与新闻双语填字游戏',
    across: '横向提示',
    down: '纵向提示',
    checkGrid: '核对答案',
    revealHint: '提示一字',
    clearGrid: '清空网格',
    solvedBanner: '太棒了！您已成功完成整张填字网格。',
    crushHeading: '阿尔及利亚文化消消乐 (三连消)',
    crushSubtitle: '点击交换相邻的两个文化徽章，连成3个或以上相同图案即可消除得分。',
    crushScore: '得分',
    crushMoves: '步数',
    crushCombo: '连击',
    shuffleBoard: '洗牌重排',
    newGame: '新开一局',
    invalidSwap: '交换必须形成至少3个相同图标的连线。',
    transHeading: '8语种互动翻译游戏',
    transSubtitle: '输入任意词汇或点击文化例句，在马达尔新闻网8种语言间即时互译并朗读发音。',
    sourceLang: '源语言',
    targetLang: '目标语言',
    swapLangs: '互换语言',
    translateBtn: '立即翻译',
    translating: '翻译中...',
    inputPlaceholder: '输入要翻译的词句...',
    sampleChipsLabel: '精选文化与新闻例句：',
    listenBtn: '语音朗读',
    challengeTitle: '词义竞猜挑战 (+15分)',
    checkGuess: '提交',
    correctAnswer: '回答正确！',
    tryAgain: '再试一次吧。',
    nextPhrase: '下一题',
  },
  es: {
    tabs: {
      all: 'Todos',
      crossword: 'Crucigrama',
      crush: 'Heritage Crush',
      translator: 'Traductor (8 idiomas)',
      kids: 'Rincón Infantil',
    },
    highScore: 'Récord',
    crosswordHeading: 'Crucigrama cultural y periodístico',
    across: 'Horizontales',
    down: 'Verticales',
    checkGrid: 'Comprobar',
    revealHint: 'Revelar letra',
    clearGrid: 'Limpiar',
    solvedBanner: '¡Excelente! Has completado todo el crucigrama.',
    crushHeading: 'Heritage Crush Argelino (Combina 3+)',
    crushSubtitle: 'Intercambia dos iconos contiguos para alinear 3 o más símbolos culturales iguales.',
    crushScore: 'Puntos',
    crushMoves: 'Jugadas',
    crushCombo: 'Combo',
    shuffleBoard: 'Mezclar',
    newGame: 'Nueva partida',
    invalidSwap: 'El cambio debe alinear al menos 3 símbolos iguales.',
    transHeading: 'Juego interactivo de traducción en 8 idiomas',
    transSubtitle: 'Escribe cualquier frase o elige un ejemplo cultural para traducirlo y escucharlo en 8 idiomas.',
    sourceLang: 'De',
    targetLang: 'A',
    swapLangs: 'Invertir',
    translateBtn: 'Traducir',
    translating: 'Traduciendo...',
    inputPlaceholder: 'Escribe una palabra o frase...',
    sampleChipsLabel: 'Frases rápidas de patrimonio:',
    listenBtn: 'Escuchar',
    challengeTitle: 'Reto de traducción (+15 pts)',
    checkGuess: 'Comprobar',
    correctAnswer: '¡Respuesta correcta!',
    tryAgain: 'Inténtalo de nuevo.',
    nextPhrase: 'Siguiente',
  },
  tr: {
    tabs: {
      all: 'Tüm Oyunlar',
      crossword: 'Çapraz Bulmaca',
      crush: 'Miras Eşleştirme (Crush)',
      translator: '8 Dilli Çeviri Oyunu',
      kids: 'Çocuk Köşesi',
    },
    highScore: 'En Yüksek Skor',
    crosswordHeading: 'Kültür ve Gazetecilik Çapraz Bulmacası',
    across: 'Yatay',
    down: 'Dikey',
    checkGrid: 'Kontrol Et',
    revealHint: 'Harf İpucu',
    clearGrid: 'Temizle',
    solvedBanner: 'Tebrikler! Çapraz bulmacayı tamamen çözdünüz.',
    crushHeading: 'Cezayir Mirası Eşleştirme (Crush 3+)',
    crushSubtitle: 'Bitişik iki kültürel simgeyi değiştirerek en az 3 aynı sembolü yan yana veya alt alta getirin.',
    crushScore: 'Puan',
    crushMoves: 'Hamle',
    crushCombo: 'Seri',
    shuffleBoard: 'Karıştır',
    newGame: 'Yeni Oyun',
    invalidSwap: 'Değişimin en az 3 aynı simgeyi hizalaması gerekir.',
    transHeading: '8 Dilli Etkileşimli Çeviri Oyunu',
    transSubtitle: 'Herhangi bir kelime veya cümle yazın ya da hazır ifadelerden seçip 8 dilde çevirisini ve seslendirmesini dinleyin.',
    sourceLang: 'Kaynak Dil',
    targetLang: 'Hedef Dil',
    swapLangs: 'Dilleri Değiştir',
    translateBtn: 'Çevir',
    translating: 'Çevriliyor...',
    inputPlaceholder: 'Çevirmek için kelime veya cümle yazın...',
    sampleChipsLabel: 'Hızlı Miras ve Medya İfadeleri:',
    listenBtn: 'Sesli Dinle',
    challengeTitle: 'Anlam Tahmin Yarışması (+15 puan)',
    checkGuess: 'Yanıtı Kontrol Et',
    correctAnswer: 'Doğru cevap! Tebrikler.',
    tryAgain: 'Doğru değil, başka bir seçenek deneyin.',
    nextPhrase: 'Sonraki Soru',
  },
};

const VOICE_LANG_MAP: Record<LanguageCode, string> = {
  ar: 'ar-DZ',
  en: 'en-US',
  fr: 'fr-FR',
  es: 'es-ES',
  zh: 'zh-CN',
  tr: 'tr-TR',
  zgh_latin: 'fr-FR',
  zgh_tifinagh: 'ar-DZ',
};

let tileSeq = 1;
function createTile(kind: number): CrushTile {
  tileSeq += 1;
  return { id: tileSeq, kind };
}

function findCrushMatches(grid: CrushTile[][]): Set<string> {
  const matched = new Set<string>();
  const rows = grid.length;
  const cols = grid[0].length;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols - 2; c += 1) {
      const k = grid[r][c].kind;
      if (k === grid[r][c + 1].kind && k === grid[r][c + 2].kind) {
        matched.add(`${r},${c}`);
        matched.add(`${r},${c + 1}`);
        matched.add(`${r},${c + 2}`);
      }
    }
  }
  for (let c = 0; c < cols; c += 1) {
    for (let r = 0; r < rows - 2; r += 1) {
      const k = grid[r][c].kind;
      if (k === grid[r + 1][c].kind && k === grid[r + 2][c].kind) {
        matched.add(`${r},${c}`);
        matched.add(`${r + 1},${c}`);
        matched.add(`${r + 2},${c}`);
      }
    }
  }
  return matched;
}

function createInitialCrushBoard(): CrushTile[][] {
  const size = 6;
  const board: CrushTile[][] = [];
  for (let r = 0; r < size; r += 1) {
    const row: CrushTile[] = [];
    for (let c = 0; c < size; c += 1) {
      let kind = Math.floor(Math.random() * CRUSH_GEMS.length);
      while (
        (c >= 2 && row[c - 1].kind === kind && row[c - 2].kind === kind) ||
        (r >= 2 && board[r - 1][c].kind === kind && board[r - 2][c].kind === kind)
      ) {
        kind = (kind + 1) % CRUSH_GEMS.length;
      }
      row.push(createTile(kind));
    }
    board.push(row);
  }
  return board;
}

function resolveCascade(initialBoard: CrushTile[][]): {
  board: CrushTile[][];
  clearedTotal: number;
  cascades: number;
} {
  let current = initialBoard.map((row) => [...row]);
  let clearedTotal = 0;
  let cascades = 0;

  while (true) {
    const matches = findCrushMatches(current);
    if (matches.size === 0) break;
    cascades += 1;
    clearedTotal += matches.size;

    const rows = current.length;
    const cols = current[0].length;
    for (let c = 0; c < cols; c += 1) {
      const survivors: CrushTile[] = [];
      for (let r = rows - 1; r >= 0; r -= 1) {
        if (!matches.has(`${r},${c}`)) {
          survivors.push(current[r][c]);
        }
      }
      while (survivors.length < rows) {
        survivors.push(createTile(Math.floor(Math.random() * CRUSH_GEMS.length)));
      }
      for (let r = rows - 1, i = 0; r >= 0; r -= 1, i += 1) {
        current[r][c] = survivors[i];
      }
    }
  }

  return { board: current, clearedTotal, cascades };
}

function buildCrosswordSolutionMap(puzzle: CrosswordPuzzle): Map<string, string> {
  const map = new Map<string, string>();
  for (const clue of puzzle.clues) {
    const chars = Array.from(clue.answer);
    chars.forEach((ch, idx) => {
      const r = clue.direction === 'across' ? clue.row : clue.row + idx;
      const c = clue.direction === 'across' ? clue.col + idx : clue.col;
      map.set(`${r},${c}`, ch);
    });
  }
  return map;
}

export function GamesHubPage({ language, onBackHome }: GamesHubPageProps) {
  const t = UI_TRANSLATIONS[language];
  const g = GAMES_LABELS[language];

  const [activeTab, setActiveTab] = useState<GameTab>('all');

  // Shared High Score
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = safeStorage.getItem('madar_games_best');
    return saved ? Number(saved) || 0 : 0;
  });

  const bumpBestScore = (next: number) => {
    if (next > bestScore) {
      setBestScore(next);
      safeStorage.setItem('madar_games_best', String(next));
    }
  };

  // 1. Trivia & Scramble
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [triviaScore, setTriviaScore] = useState(0);
  const [scrIndex, setScrIndex] = useState(0);
  const [scrGuess, setScrGuess] = useState('');
  const [scrSolved, setScrSolved] = useState(false);

  // 2. Kids Corner
  const [cards, setCards] = useState(() => {
    const doubled = [...KIDS_MEMORY_PAIRS, ...KIDS_MEMORY_PAIRS].map(
      (item, idx) => ({
        uid: `${item.id}-${idx}`,
        pairId: item.id,
        symbol: item.symbol,
        label: item.label,
      })
    );
    return doubled.sort((a, b) => a.uid.localeCompare(b.uid));
  });
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [kwIndex, setKwIndex] = useState(0);
  const [kwInput, setKwInput] = useState('');
  const [kwSolved, setKwSolved] = useState(false);

  // 3. Crosswords State
  const [cwIdx, setCwIdx] = useState(() => (language === 'ar' ? 0 : 1));
  const activePuzzle = CROSSWORD_PUZZLES[cwIdx];
  const solutionMap = useMemo(() => buildCrosswordSolutionMap(activePuzzle), [activePuzzle]);
  const [cwValues, setCwValues] = useState<Record<string, string>>({});
  const [cwChecked, setCwChecked] = useState(false);
  const [selectedCell, setSelectedCell] = useState<string | null>(null);

  const cwSolvedCount = useMemo(() => {
    let correct = 0;
    solutionMap.forEach((expected, key) => {
      const val = (cwValues[key] || '').trim().toUpperCase();
      if (val === expected.toUpperCase()) correct += 1;
    });
    return correct;
  }, [cwValues, solutionMap]);

  const cwAllCorrect = cwSolvedCount === solutionMap.size && solutionMap.size > 0;

  // 4. Heritage Crush State
  const [crushBoard, setCrushBoard] = useState<CrushTile[][]>(() =>
    createInitialCrushBoard()
  );
  const [selectedCrush, setSelectedCrush] = useState<[number, number] | null>(null);
  const [crushScore, setCrushScore] = useState(0);
  const [crushMoves, setCrushMoves] = useState(20);
  const [crushCombo, setCrushCombo] = useState(0);
  const [crushStatus, setCrushStatus] = useState('');

  // 5. 8-Language Translation Game State
  const [fromLang, setFromLang] = useState<LanguageCode>(language);
  const [toLang, setToLang] = useState<LanguageCode>(
    language === 'ar' ? 'en' : 'ar'
  );
  const [transInput, setTransInput] = useState(
    TRANSLATION_CHALLENGE_BANK[0].phrases[language]
  );
  const [transOutput, setTransOutput] = useState(
    TRANSLATION_CHALLENGE_BANK[0].phrases[language === 'ar' ? 'en' : 'ar']
  );
  const [phoneticHint, setPhoneticHint] = useState('');
  const [culturalNote, setCulturalNote] = useState('');
  const [translating, setTranslating] = useState(false);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeChoice, setChallengeChoice] = useState<string | null>(null);
  const [transGameScore, setTransGameScore] = useState(0);

  const currentQuestion = ADULT_TRIVIA_QUESTIONS[qIndex];
  const currentScramble = ADULT_SCRAMBLE_PUZZLES[scrIndex];
  const currentKidsWord = KIDS_WORD_PUZZLES[kwIndex];

  const scrambledHintChars = currentScramble.answer[language]
    .split('')
    .reverse()
    .join(' · ');

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQuestion.correctIndex) {
      const nextScore = triviaScore + 10;
      setTriviaScore(nextScore);
      bumpBestScore(nextScore);
    }
  };

  const nextQuestion = () => {
    setSelectedOpt(null);
    setQIndex((prev) => (prev + 1) % ADULT_TRIVIA_QUESTIONS.length);
  };

  const checkScramble = (e: React.FormEvent) => {
    e.preventDefault();
    const target = currentScramble.answer[language].trim().toLowerCase();
    if (scrGuess.trim().toLowerCase() === target) {
      setScrSolved(true);
      bumpBestScore(triviaScore + 15);
    }
  };

  const handleFlipCard = (idx: number) => {
    const targetCard = cards[idx];
    if (
      matchedPairs.includes(targetCard.pairId) ||
      flippedIndices.includes(idx) ||
      flippedIndices.length >= 2
    ) {
      return;
    }

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const first = cards[nextFlipped[0]];
      const second = cards[nextFlipped[1]];
      if (first.pairId === second.pairId) {
        setMatchedPairs((prev) => [...prev, first.pairId]);
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
        }, 700);
      }
    }
  };

  const resetMemoryGame = () => {
    setMatchedPairs([]);
    setFlippedIndices([]);
    setCards((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const checkKidsWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      kwInput.trim().toLowerCase() ===
      currentKidsWord.word[language].trim().toLowerCase()
    ) {
      setKwSolved(true);
    }
  };

  // Crossword handlers
  const handleCwCellChange = (r: number, c: number, val: string) => {
    const chars = Array.from(val.trim());
    const lastChar = chars.length > 0 ? chars[chars.length - 1] : '';
    const finalChar = activePuzzle.rtlGrid ? lastChar : lastChar.toUpperCase();
    setCwValues((prev) => ({ ...prev, [`${r},${c}`]: finalChar }));
    setCwChecked(false);
  };

  const handleRevealHintCell = () => {
    if (selectedCell && solutionMap.has(selectedCell)) {
      const expected = solutionMap.get(selectedCell)!;
      setCwValues((prev) => ({ ...prev, [selectedCell]: expected }));
      return;
    }
    for (const [key, expected] of solutionMap.entries()) {
      if ((cwValues[key] || '').toUpperCase() !== expected.toUpperCase()) {
        setCwValues((prev) => ({ ...prev, [key]: expected }));
        setSelectedCell(key);
        break;
      }
    }
  };

  // Crush handlers
  const handleCrushClick = (r: number, c: number) => {
    if (crushMoves <= 0) return;
    setCrushStatus('');
    if (!selectedCrush) {
      setSelectedCrush([r, c]);
      return;
    }
    const [sr, sc] = selectedCrush;
    if (sr === r && sc === c) {
      setSelectedCrush(null);
      return;
    }
    const isAdjacent = Math.abs(sr - r) + Math.abs(sc - c) === 1;
    if (!isAdjacent) {
      setSelectedCrush([r, c]);
      return;
    }

    const swapped = crushBoard.map((row) => [...row]);
    const tmp = swapped[sr][sc];
    swapped[sr][sc] = swapped[r][c];
    swapped[r][c] = tmp;

    const initialMatches = findCrushMatches(swapped);
    if (initialMatches.size === 0) {
      setCrushStatus(g.invalidSwap);
      setSelectedCrush(null);
      return;
    }

    const { board: nextBoard, clearedTotal, cascades } = resolveCascade(swapped);
    const earned = clearedTotal * 15 * Math.max(1, cascades);
    const nextScore = crushScore + earned;
    setCrushBoard(nextBoard);
    setCrushScore(nextScore);
    setCrushCombo(cascades);
    setCrushMoves((m) => Math.max(0, m - 1));
    setSelectedCrush(null);
    bumpBestScore(nextScore);
  };

  const resetCrush = () => {
    setCrushBoard(createInitialCrushBoard());
    setCrushScore(0);
    setCrushMoves(20);
    setCrushCombo(0);
    setCrushStatus('');
    setSelectedCrush(null);
  };

  // Translation Game handlers
  const runTranslation = async (textOverride?: string, src = fromLang, dst = toLang) => {
    const query = (textOverride ?? transInput).trim();
    if (!query) return;

    // 1. Check built-in cultural bank first for zero-latency translation
    const bankMatch = TRANSLATION_CHALLENGE_BANK.find((item) =>
      Object.values(item.phrases).some(
        (p) => p.trim().toLowerCase() === query.toLowerCase()
      )
    );
    if (bankMatch) {
      setTransOutput(bankMatch.phrases[dst]);
      setPhoneticHint('');
      setCulturalNote(bankMatch.category[language]);
      return;
    }

    // 2. Call AI /api/translate-game for any free-form word/sentence
    setTranslating(true);
    setPhoneticHint('');
    setCulturalNote('');
    try {
      const res = await fetch('/api/translate-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: query, sourceLang: src, targetLang: dst }),
      });
      const data = await res.json();
      if (res.ok && data.translatedText) {
        setTransOutput(data.translatedText);
        setPhoneticHint(data.phoneticHint || '');
        setCulturalNote(data.culturalNote || '');
      } else {
        setTransOutput(data.error || query);
      }
    } catch {
      setTransOutput(query);
    } finally {
      setTranslating(false);
    }
  };

  const speakTranslatedText = () => {
    if (!transOutput || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(transOutput);
    u.lang = VOICE_LANG_MAP[toLang] || 'ar-DZ';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  // Build deterministic 3-choice translation challenge
  const currentChallengeItem = TRANSLATION_CHALLENGE_BANK[challengeIdx];
  const challengeOptions = useMemo(() => {
    const correct = currentChallengeItem.phrases[toLang];
    const distractors = TRANSLATION_CHALLENGE_BANK.filter(
      (i) => i.id !== currentChallengeItem.id
    )
      .slice(0, 2)
      .map((i) => i.phrases[toLang]);
    const list = [correct, ...distractors];
    return list.sort((a, b) => a.localeCompare(b));
  }, [currentChallengeItem, toLang]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{t.backHome}</span>
      </button>

      {/* Hero Header */}
      <div className="bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Gamepad2 className="w-4 h-4" />
            <span>{t.funGamesNav}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.gamesPageTitle}</h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {t.gamesPageSubtitle}
          </p>
        </div>

        <div className="px-4 py-3 bg-slate-900 border border-slate-700 text-center">
          <div className="text-[11px] text-slate-400 flex items-center gap-1 justify-center">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>{g.highScore}</span>
          </div>
          <div className="text-xl font-extrabold text-amber-400 mt-0.5">
            {bestScore} pts
          </div>
        </div>
      </div>

      {/* Mode Switch Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        {(
          [
            { id: 'all', icon: Brain, label: g.tabs.all },
            { id: 'crossword', icon: Grid, label: g.tabs.crossword },
            { id: 'crush', icon: Sparkles, label: g.tabs.crush },
            { id: 'translator', icon: Languages, label: g.tabs.translator },
            { id: 'kids', icon: Lightbulb, label: g.tabs.kids },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                active
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* CROSSWORDS GAME */}
      {(activeTab === 'all' || activeTab === 'crossword') && (
        <section className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Grid className="w-5 h-5 text-blue-700 dark:text-sky-400" />
                <span>{g.crosswordHeading}</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {activePuzzle.subtitle[language]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CROSSWORD_PUZZLES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setCwIdx(idx);
                    setCwValues({});
                    setCwChecked(false);
                    setSelectedCell(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                    cwIdx === idx
                      ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {p.title[language]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Grid */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-4">
              <div
                dir={activePuzzle.rtlGrid ? 'rtl' : 'ltr'}
                className="inline-grid gap-1 p-3 bg-slate-950 border border-slate-700"
                style={{
                  gridTemplateColumns: `repeat(${activePuzzle.cols}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: activePuzzle.rows }).map((_, r) =>
                  Array.from({ length: activePuzzle.cols }).map((__, c) => {
                    const key = `${r},${c}`;
                    const expected = solutionMap.get(key);
                    if (!expected) {
                      return (
                        <div
                          key={key}
                          className="w-9 h-9 sm:w-11 sm:h-11 bg-slate-800"
                        />
                      );
                    }
                    const startClue = activePuzzle.clues.find(
                      (cl) => cl.row === r && cl.col === c
                    );
                    const val = cwValues[key] || '';
                    const isCorrect =
                      val.trim().toUpperCase() === expected.toUpperCase();
                    let cellBg = 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white';
                    if (cwChecked && val) {
                      cellBg = isCorrect
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border-emerald-500'
                        : 'bg-red-100 dark:bg-red-950 text-red-900 dark:text-red-200 border-red-500';
                    }

                    return (
                      <div key={key} className="relative w-9 h-9 sm:w-11 sm:h-11">
                        {startClue && (
                          <span className="absolute top-0.5 start-1 text-[9px] font-bold text-blue-700 dark:text-sky-400 pointer-events-none">
                            {startClue.number}
                          </span>
                        )}
                        <input
                          type="text"
                          maxLength={2}
                          value={val}
                          onFocus={() => setSelectedCell(key)}
                          onChange={(e) => handleCwCellChange(r, c, e.target.value)}
                          aria-label={`Row ${r + 1} Col ${c + 1}`}
                          className={`w-full h-full text-center font-extrabold text-base border focus:outline-none focus:ring-2 focus:ring-sky-500 ${cellBg} ${
                            selectedCell === key ? 'border-sky-500' : 'border-slate-300 dark:border-slate-700'
                          }`}
                        />
                      </div>
                    );
                  })
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setCwChecked(true);
                    if (cwAllCorrect) bumpBestScore(bestScore + 40);
                  }}
                  className="px-4 py-2 bg-blue-700 hover:bg-blue-600 text-white cursor-pointer"
                >
                  {g.checkGrid} ({cwSolvedCount}/{solutionMap.size})
                </button>
                <button
                  type="button"
                  onClick={handleRevealHintCell}
                  className="px-3.5 py-2 border border-amber-600 text-amber-700 dark:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{g.revealHint}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCwValues({});
                    setCwChecked(false);
                  }}
                  className="px-3.5 py-2 border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  {g.clearGrid}
                </button>
              </div>

              {cwAllCorrect && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-400 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{g.solvedBanner}</span>
                </div>
              )}
            </div>

            {/* Across & Down Clues */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <h3 className="font-bold text-blue-800 dark:text-sky-400 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                  {g.across}
                </h3>
                {activePuzzle.clues
                  .filter((c) => c.direction === 'across')
                  .map((c) => (
                    <button
                      key={`a-${c.number}`}
                      type="button"
                      onClick={() => setSelectedCell(`${c.row},${c.col}`)}
                      className="w-full text-start p-2 hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer"
                    >
                      <span className="font-extrabold text-blue-700 dark:text-sky-400 me-1.5">
                        {c.number}.
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {c.clue[language]}
                      </span>
                    </button>
                  ))}
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <h3 className="font-bold text-emerald-700 dark:text-emerald-400 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                  {g.down}
                </h3>
                {activePuzzle.clues
                  .filter((c) => c.direction === 'down')
                  .map((c) => (
                    <button
                      key={`d-${c.number}`}
                      type="button"
                      onClick={() => setSelectedCell(`${c.row},${c.col}`)}
                      className="w-full text-start p-2 hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer"
                    >
                      <span className="font-extrabold text-emerald-700 dark:text-emerald-400 me-1.5">
                        {c.number}.
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {c.clue[language]}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ALGERIAN HERITAGE CRUSH (MATCH-3 GAME) */}
      {(activeTab === 'all' || activeTab === 'crush') && (
        <section className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>{g.crushHeading}</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {g.crushSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 bg-blue-700 text-white">
                {g.crushScore}: {crushScore}
              </span>
              <span className="px-3 py-1.5 bg-slate-900 text-amber-400 border border-slate-700">
                {g.crushMoves}: {crushMoves}
              </span>
              {crushCombo > 1 && (
                <span className="px-3 py-1.5 bg-emerald-700 text-white">
                  {g.crushCombo} x{crushCombo}
                </span>
              )}
              <button
                type="button"
                onClick={() => setCrushBoard(createInitialCrushBoard())}
                className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{g.shuffleBoard}</span>
              </button>
              <button
                type="button"
                onClick={resetCrush}
                className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{g.newGame}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-3">
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 p-3 bg-slate-950 border border-slate-800">
              {crushBoard.map((row, r) =>
                row.map((tile, c) => {
                  const gem = CRUSH_GEMS[tile.kind];
                  const isSel =
                    selectedCrush?.[0] === r && selectedCrush?.[1] === c;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => handleCrushClick(r, c)}
                      disabled={crushMoves <= 0}
                      className={`w-11 h-11 sm:w-14 sm:h-14 border text-xl sm:text-2xl flex items-center justify-center transition-transform cursor-pointer ${
                        gem.cls
                      } ${isSel ? 'scale-110 ring-2 ring-white z-10' : 'hover:scale-105'}`}
                      title={gem.label}
                    >
                      {gem.symbol}
                    </button>
                  );
                })
              )}
            </div>

            {crushStatus && (
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                {crushStatus}
              </p>
            )}
          </div>
        </section>
      )}

      {/* 8-LANGUAGE TRANSLATION GAME */}
      {(activeTab === 'all' || activeTab === 'translator') && (
        <section className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Languages className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                <span>{g.transHeading}</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {g.transSubtitle}
              </p>
            </div>
            <span className="px-3 py-1.5 bg-sky-700 text-white text-xs font-bold">
              {g.crushScore}: {transGameScore} pts
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Free 8-language Interactive Translator */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-end text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">{g.sourceLang}</label>
                  <select
                    value={fromLang}
                    onChange={(e) => setFromLang(e.target.value as LanguageCode)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-bold"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      const prevFrom = fromLang;
                      setFromLang(toLang);
                      setToLang(prevFrom);
                      setTransInput(transOutput);
                      setTransOutput(transInput);
                    }}
                    className="px-3 py-2 border border-slate-300 dark:border-slate-700 font-bold hover:border-blue-600 cursor-pointer"
                    title={g.swapLangs}
                  >
                    ⇄
                  </button>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">{g.targetLang}</label>
                  <select
                    value={toLang}
                    onChange={(e) => {
                      const nextTo = e.target.value as LanguageCode;
                      setToLang(nextTo);
                      runTranslation(transInput, fromLang, nextTo);
                    }}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-bold"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-500">
                  {g.sampleChipsLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {TRANSLATION_CHALLENGE_BANK.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => {
                        const txt = chip.phrases[fromLang];
                        setTransInput(txt);
                        runTranslation(txt, fromLang, toLang);
                      }}
                      className="px-2.5 py-1 text-[11px] font-bold border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 cursor-pointer"
                    >
                      {chip.category[language]}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runTranslation();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={transInput}
                  onChange={(e) => setTransInput(e.target.value)}
                  placeholder={g.inputPlaceholder}
                  className="flex-1 px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
                <button
                  type="submit"
                  disabled={translating || !transInput.trim()}
                  className="px-4 py-2.5 bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {translating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{translating ? g.translating : g.translateBtn}</span>
                </button>
              </form>

              <div className="p-4 bg-slate-950 text-white border border-slate-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-sky-400">
                    {LANGUAGE_OPTIONS.find((o) => o.code === toLang)?.label}
                  </span>
                  <button
                    type="button"
                    onClick={speakTranslatedText}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-sky-700 text-[11px] font-bold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{g.listenBtn}</span>
                  </button>
                </div>
                <p
                  dir={
                    LANGUAGE_OPTIONS.find((o) => o.code === toLang)?.dir || 'ltr'
                  }
                  className="text-base sm:text-lg font-bold leading-relaxed"
                >
                  {transOutput}
                </p>
                {phoneticHint && (
                  <p className="text-xs text-slate-300 font-mono">
                    {phoneticHint}
                  </p>
                )}
                {culturalNote && (
                  <p className="text-[11px] text-emerald-300">{culturalNote}</p>
                )}
              </div>
            </div>

            {/* Translation Quiz Mode */}
            <div className="lg:col-span-5 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-blue-700 dark:text-sky-400">
                  {g.challengeTitle}
                </span>
                <span className="text-slate-500">
                  #{challengeIdx + 1}/{TRANSLATION_CHALLENGE_BANK.length}
                </span>
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {currentChallengeItem.phrases[fromLang]}
                </p>
              </div>

              <div className="space-y-2">
                {challengeOptions.map((opt) => {
                  const isCorrect =
                    opt === currentChallengeItem.phrases[toLang];
                  const isSelected = challengeChoice === opt;
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-blue-600';
                  if (challengeChoice) {
                    if (isCorrect) {
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold';
                    } else if (isSelected) {
                      cls =
                        'bg-red-50 dark:bg-red-950 border-red-500 text-red-800 dark:text-red-200';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (challengeChoice) return;
                        setChallengeChoice(opt);
                        if (isCorrect) {
                          const next = transGameScore + 15;
                          setTransGameScore(next);
                          bumpBestScore(next);
                        }
                      }}
                      className={`w-full text-start p-2.5 border text-xs sm:text-sm cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {challengeChoice && (
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span
                    className={
                      challengeChoice === currentChallengeItem.phrases[toLang]
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                    }
                  >
                    {challengeChoice === currentChallengeItem.phrases[toLang]
                      ? g.correctAnswer
                      : g.tryAgain}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setChallengeChoice(null);
                      setChallengeIdx(
                        (i) => (i + 1) % TRANSLATION_CHALLENGE_BANK.length
                      );
                    }}
                    className="px-3 py-1.5 bg-blue-700 text-white cursor-pointer"
                  >
                    {g.nextPhrase}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 1: Did You Know? Cards */}
      {activeTab === 'all' && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <span>{t.didYouKnowTitle}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DID_YOU_KNOW_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 space-y-2"
              >
                <span className="text-[11px] font-bold text-blue-700 dark:text-sky-400">
                  {card.category[language]}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {card.title[language]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.fact[language]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: Adult Brain & Newsroom Knowledge Games */}
      {activeTab === 'all' && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-700 dark:text-sky-400" />
            <span>{t.adultGamesTitle}</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Trivia Quiz */}
            <div className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  #{qIndex + 1} / {ADULT_TRIVIA_QUESTIONS.length}
                </span>
                <span className="text-blue-700 dark:text-sky-400">
                  {g.crushScore}: {triviaScore}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {currentQuestion.question[language]}
              </h3>

              <div className="space-y-2">
                {currentQuestion.options[language].map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  let style =
                    'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-blue-600';
                  if (selectedOpt !== null) {
                    if (isCorrect) {
                      style =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold';
                    } else if (isSelected) {
                      style =
                        'border-red-600 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-start px-3.5 py-2.5 border text-xs sm:text-sm transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="p-3 bg-blue-50 dark:bg-sky-950/40 border border-blue-200 dark:border-sky-800 text-xs text-slate-800 dark:text-slate-200 space-y-2">
                  <p>{currentQuestion.explanation[language]}</p>
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="px-3 py-1.5 bg-blue-700 text-white font-bold cursor-pointer"
                  >
                    →
                  </button>
                </div>
              )}
            </div>

            {/* Heritage & Geography Word Scramble */}
            <div className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  #{scrIndex + 1} / {ADULT_SCRAMBLE_PUZZLES.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setScrSolved(false);
                    setScrGuess('');
                    setScrIndex(
                      (prev) => (prev + 1) % ADULT_SCRAMBLE_PUZZLES.length
                    );
                  }}
                  className="text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  {g.nextPhrase} →
                </button>
              </div>

              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {currentScramble.hint[language]}
              </p>

              <div className="p-3 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center font-mono text-sm font-bold tracking-widest text-blue-800 dark:text-sky-400">
                {scrambledHintChars}
              </div>

              <form onSubmit={checkScramble} className="flex gap-2">
                <input
                  type="text"
                  value={scrGuess}
                  onChange={(e) => setScrGuess(e.target.value)}
                  placeholder={`${currentScramble.answer[language][0]}...`}
                  className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 dark:bg-sky-600 text-white text-xs font-bold cursor-pointer"
                >
                  ✓
                </button>
              </form>

              {scrSolved && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{currentScramble.answer[language]}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Kids Educational Corner */}
      {(activeTab === 'all' || activeTab === 'kids') && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>{t.kidsGamesTitle}</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Kids Memory Match */}
            <div className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {matchedPairs.length} / {KIDS_MEMORY_PAIRS.length}
                </span>
                <button
                  type="button"
                  onClick={resetMemoryGame}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.resetView}</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {cards.map((card, idx) => {
                  const revealed =
                    matchedPairs.includes(card.pairId) ||
                    flippedIndices.includes(idx);
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleFlipCard(idx)}
                      className={`aspect-square border flex flex-col items-center justify-center p-1 transition-all cursor-pointer ${
                        revealed
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-sky-500'
                      }`}
                    >
                      {revealed ? (
                        <>
                          <span className="text-xl">{card.symbol}</span>
                          <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100 mt-0.5 truncate max-w-full">
                            {card.label[language]}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-bold text-blue-700 dark:text-sky-400">
                          ⵣ
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kids Educational Word Builder */}
            <div className="bg-white dark:bg-slate-900 sepia-card border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  #{kwIndex + 1} / {KIDS_WORD_PUZZLES.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setKwSolved(false);
                    setKwInput('');
                    setKwIndex((prev) => (prev + 1) % KIDS_WORD_PUZZLES.length);
                  }}
                  className="text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  {g.nextPhrase} →
                </button>
              </div>

              <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                {currentKidsWord.clue[language]}
              </p>

              <form onSubmit={checkKidsWord} className="flex gap-2">
                <input
                  type="text"
                  value={kwInput}
                  onChange={(e) => setKwInput(e.target.value)}
                  placeholder="..."
                  className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  ✓
                </button>
              </form>

              {kwSolved && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-400 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{currentKidsWord.word[language]}</span>
                </div>
              )}
            </div>
          </div>

          <KidsUnder6AndChannels language={language} />
        </section>
      )}
    </div>
  );
}
