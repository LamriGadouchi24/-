import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ARTICLES_PART_3A } from './articlesPart3a';
import { ARTICLES_PART_3B } from './articlesPart3b';
import { ARTICLES_PART_3C } from './articlesPart3c';
import { ARCHIVE_2027_ARTICLES } from './articlesArchive2027';
import { ARTICLES_TR_OVERLAY } from './articlesTrOverlay';
import { Article, LanguageCode, LocalizedArticleTranslation } from '../types/news';

export const STATIC_ARTICLES: Article[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3A,
  ...ARTICLES_PART_3B,
  ...ARTICLES_PART_3C,
  ...ARCHIVE_2027_ARTICLES,
];

export const ARTICLES: Article[] = STATIC_ARTICLES;

/**
 * Resolves the exact translation for a given article and UI language.
 * Falls back gracefully to Arabic `ar` (e.g. for single-language contributor drafts)
 * or English if present, ensuring type safety and instant rendering.
 */
export function getLocalizedArticle(
  article: Article,
  language: LanguageCode
): LocalizedArticleTranslation {
  if (language === 'ar') {
    return article.ar;
  }
  const translated = article.translations?.[language];
  if (translated) {
    return translated;
  }
  if (language === 'tr' && ARTICLES_TR_OVERLAY[article.id]) {
    return ARTICLES_TR_OVERLAY[article.id];
  }
  if (article.translations?.en) {
    return article.translations.en;
  }
  return article.ar;
}

/**
 * Ensures contributor-published articles stored via API hydrate into full Article objects
 */
export function hydrateCustomArticle(raw: Partial<Article> & {
  id: string;
  title?: string;
  subheadline?: string;
  excerpt?: string;
  author?: string;
  authorRole?: string;
  contentText?: string;
}): Article {
  if (raw.ar) {
    return raw as Article;
  }
  const body = (raw.contentText || raw.excerpt || '')
    .split('\n\n')
    .filter((p) => p.trim().length > 0);
  const arBlock: LocalizedArticleTranslation = {
    title: raw.title || 'مقال مساهم جديد',
    subheadline: raw.subheadline || 'مساهمة أكاديمية وصحفية في شبكة مدار برس',
    excerpt: raw.excerpt || body[0] || '',
    location: 'الجزائر / قسنطينة 3',
    countryName: 'الجزائر',
    author: raw.author || 'عضو مساهم',
    authorRole: raw.authorRole || 'باحث / كاتب مساهم',
    sourceLabel: 'مساهمة منشورة عبر فضاء الكتاب',
    factCheck: {
      status: 'مساهمة منشورة ومراجعة',
      sourceName: raw.author || 'فضاء المساهمين — مدار برس',
      verifiedAt: raw.publishedAt || '2026-12-17',
      editingNotes: 'مادة منشورة مباشرة من حساب مساهم معتمد.',
    },
    editorialAnatomy: {
      headlineRule: 'عنوان تحليلي معتمد من الكاتب المساهم.',
      leadStructure: 'مقدمة تلخص الفكرة المحورية للمساهمة.',
      hyperlinksCount: 0,
      scannabilityNote: 'فقرات منظمة لسهولة القراءة الرقمية.',
      keyTakeaways: [
        raw.subheadline || 'قراءة متخصصة عبر منصة مدار برس.',
      ],
    },
    content: (body.length > 0 ? body : [raw.subheadline || '']).map((paragraph) => ({
      type: 'paragraph' as const,
      segments: [{ type: 'text' as const, text: paragraph }],
    })),
  };

  return {
    id: raw.id,
    sectionId: raw.sectionId || 'national',
    format: raw.format || 'المقال الرقمي',
    channelId: raw.channelId || 'live',
    publishedAt: raw.publishedAt || '2026-12-17',
    publishedTime: raw.publishedTime || '15:00',
    readTimeMinutes: raw.readTimeMinutes || 4,
    countryCode: raw.countryCode || 'DZ',
    imageUrl: raw.imageUrl || '/src/assets/images/algiers_white_city_morning_1797539064826.jpg',
    isFeatured: true,
    relatedIds: ['dz-constantine3-journalism-lab', 'dz-2027-economic-takeoff-budget'],
    ar: arBlock,
  };
}
