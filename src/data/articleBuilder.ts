import { Article, LanguageCode, LocalizedArticleTranslation } from '../types/news';

export interface EntrySeed {
  title: string;
  sub: string;
  exc: string;
  loc: string;
  country: string;
  author: string;
  role: string;
  cap?: string;
  src: string;
  status: string;
  verAt: string;
  notes: string;
  hRule: string;
  lStruct: string;
  scanNote: string;
  takeaways: string[];
  updates?: { time: string; headline: string; detail: string }[];
  p1: string;
  h2: string;
  p2: string;
  linkText?: string;
  linkId?: string;
  quote: string;
  quoteBy: string;
  qa?: { q: string; a: string; s: string }[];
  ev?: { title: string; items: { label: string; detail: string }[] };
}

export function buildArticleEntry(
  _lang: LanguageCode,
  t: EntrySeed
): LocalizedArticleTranslation {
  const blocks: LocalizedArticleTranslation['content'] = [
    { type: 'paragraph', segments: [{ type: 'text', text: t.p1 }] },
    { type: 'subheading', text: t.h2 },
    {
      type: 'paragraph',
      segments:
        t.linkText && t.linkId
          ? [
              { type: 'text', text: `${t.p2} ` },
              { type: 'internal-link', text: t.linkText, articleId: t.linkId },
            ]
          : [{ type: 'text', text: t.p2 }],
    },
    { type: 'quote', text: t.quote, attribution: t.quoteBy },
  ];

  if (t.qa) {
    for (const item of t.qa) {
      blocks.push({ type: 'qa', question: item.q, answer: item.a, speaker: item.s });
    }
  }
  if (t.ev) {
    blocks.push({ type: 'investigation_evidence', title: t.ev.title, items: t.ev.items });
  }

  return {
    title: t.title,
    subheadline: t.sub,
    excerpt: t.exc,
    location: t.loc,
    countryName: t.country,
    author: t.author,
    authorRole: t.role,
    imageCaption: t.cap,
    sourceLabel: t.src,
    factCheck: {
      status: t.status,
      sourceName: t.src,
      verifiedAt: t.verAt,
      editingNotes: t.notes,
    },
    editorialAnatomy: {
      headlineRule: t.hRule,
      leadStructure: t.lStruct,
      hyperlinksCount: t.linkId ? 1 : 0,
      scannabilityNote: t.scanNote,
      keyTakeaways: t.takeaways,
    },
    liveUpdates: t.updates,
    content: blocks,
  };
}

export function makeFull8LangArticle(base: {
  id: string;
  sectionId: Article['sectionId'];
  format: Article['format'];
  channelId: Article['channelId'];
  publishedAt: string;
  publishedTime: string;
  readTimeMinutes: number;
  countryCode: string;
  diplomaticTag?: Article['diplomaticTag'];
  imageUrl: string;
  isBreaking?: boolean;
  isNowUpdate?: boolean;
  isLead?: boolean;
  isFeatured?: boolean;
  relatedIds: string[];
  ar: LocalizedArticleTranslation;
  zgh_tifinagh: LocalizedArticleTranslation;
  zgh_latin: LocalizedArticleTranslation;
  en: LocalizedArticleTranslation;
  fr: LocalizedArticleTranslation;
  zh: LocalizedArticleTranslation;
  es: LocalizedArticleTranslation;
  tr: LocalizedArticleTranslation;
}): Article {
  const { ar, zgh_tifinagh, zgh_latin, en, fr, zh, es, tr, ...meta } = base;
  return {
    ...meta,
    ar,
    translations: { zgh_tifinagh, zgh_latin, en, fr, zh, es, tr },
  };
}

export interface CompactArticleSpec {
  id: string;
  sectionId: Article['sectionId'];
  format: Article['format'];
  channelId: Article['channelId'];
  publishedAt: string;
  publishedTime: string;
  readTimeMinutes: number;
  countryCode: string;
  diplomaticTag?: Article['diplomaticTag'];
  imageUrl: string;
  isBreaking?: boolean;
  isNowUpdate?: boolean;
  isFeatured?: boolean;
  relatedIds: string[];
  linkId: string;
  author: Record<LanguageCode, string>;
  role: Record<LanguageCode, string>;
  loc: Record<LanguageCode, string>;
  country: Record<LanguageCode, string>;
  src: Record<LanguageCode, string>;
  langs: Record<
    LanguageCode,
    {
      title: string;
      sub: string;
      exc: string;
      p1: string;
      h2: string;
      p2: string;
      linkText: string;
      quote: string;
      quoteBy: string;
      takeaways: [string, string];
    }
  >;
}

const VERIFIED_LABEL: Record<LanguageCode, string> = {
  ar: 'موثق ومطابق للمصادر',
  zgh_tifinagh: 'ⵉⵜⵜⵓⵙⴼⵇⴷ',
  zgh_latin: 'Yettwaqbel',
  en: 'Verified Editorial Dispatch',
  fr: 'Sources officielles vérifiées',
  zh: '官方文献核查',
  es: 'Fuentes verificadas',
  tr: 'Resmî Kaynaklarla Doğrulandı',
};

const ANATOMY_RULE: Record<LanguageCode, string> = {
  ar: 'صياغة رقمية دقيقة وفق معايير مدار برس.',
  zgh_tifinagh: 'ⴰⵣⵡⵍ ⵉⴼⵔⴰⵏ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ.',
  zgh_latin: 'Azwel umḍin n Madar Press.',
  en: 'Scannable digital newsroom headline.',
  fr: 'Titre numérique calibré pour le web.',
  zh: '符合现代网络阅读规律的精准标题。',
  es: 'Titular digital estructurado.',
  tr: 'Dijital habercilik standartlarına uygun başlık.',
};

export function create8LangArticle(spec: CompactArticleSpec): Article {
  const buildFor = (code: LanguageCode): LocalizedArticleTranslation => {
    const l = spec.langs[code];
    return buildArticleEntry(code, {
      title: l.title,
      sub: l.sub,
      exc: l.exc,
      loc: spec.loc[code],
      country: spec.country[code],
      author: spec.author[code],
      role: spec.role[code],
      src: spec.src[code],
      status: VERIFIED_LABEL[code],
      verAt: `${spec.publishedAt} · ${spec.publishedTime}`,
      notes: ANATOMY_RULE[code],
      hRule: ANATOMY_RULE[code],
      lStruct: l.sub,
      scanNote: ANATOMY_RULE[code],
      takeaways: l.takeaways,
      p1: l.p1,
      h2: l.h2,
      p2: l.p2,
      linkText: l.linkText,
      linkId: spec.linkId,
      quote: l.quote,
      quoteBy: l.quoteBy,
    });
  };

  return makeFull8LangArticle({
    id: spec.id,
    sectionId: spec.sectionId,
    format: spec.format,
    channelId: spec.channelId,
    publishedAt: spec.publishedAt,
    publishedTime: spec.publishedTime,
    readTimeMinutes: spec.readTimeMinutes,
    countryCode: spec.countryCode,
    diplomaticTag: spec.diplomaticTag,
    imageUrl: spec.imageUrl,
    isBreaking: spec.isBreaking,
    isNowUpdate: spec.isNowUpdate,
    isFeatured: spec.isFeatured,
    relatedIds: spec.relatedIds,
    ar: buildFor('ar'),
    zgh_tifinagh: buildFor('zgh_tifinagh'),
    zgh_latin: buildFor('zgh_latin'),
    en: buildFor('en'),
    fr: buildFor('fr'),
    zh: buildFor('zh'),
    es: buildFor('es'),
    tr: buildFor('tr'),
  });
}
