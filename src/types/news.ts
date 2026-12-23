export type SectionId =
  | 'home'
  | 'national'
  | 'local'
  | 'international'
  | 'politics'
  | 'economy'
  | 'history'
  | 'education'
  | 'culture'
  | 'amazigh_identity'
  | 'women_affairs'
  | 'religion_thought'
  | 'society'
  | 'sports';

export type JournalisticFormat =
  | 'الخبر الإلكتروني'
  | 'القصة الصحفية الإلكترونية'
  | 'التقرير الإلكتروني'
  | 'التحقيق الاستقصائي'
  | 'الحوار الإلكتروني'
  | 'المقال الرقمي';

export type NetworkChannelId =
  | 'live'
  | 'documentary'
  | 'comedy'
  | 'science_tech'
  | 'health'
  | 'algeria_amazigh';

export type LanguageCode =
  | 'zgh_tifinagh'
  | 'zgh_latin'
  | 'ar'
  | 'en'
  | 'fr'
  | 'zh'
  | 'es'
  | 'tr';

export type UserRole =
  | 'reader'
  | 'pending_contributor'
  | 'contributor'
  | 'editor'
  | 'admin';
export type ArticleStatus = 'draft' | 'under_review' | 'published';
export type ReadingComfortTheme = 'light' | 'dark' | 'sepia';
export type LineSpacingMode = 'compact' | 'normal' | 'relaxed';

export type RoutePage =
  | { type: 'home' }
  | { type: 'for_you' }
  | { type: 'section'; sectionId: Exclude<SectionId, 'home'> }
  | { type: 'format'; format: JournalisticFormat }
  | { type: 'channel'; channelId: NetworkChannelId }
  | { type: 'article'; articleId: string }
  | { type: 'map'; countryCode?: string }
  | { type: 'dossier'; focus?: 'uae' | 'morocco' | 'sahel' }
  | { type: 'games' }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'advertising' }
  | { type: 'publish' }
  | { type: 'studio' }
  | { type: 'live_app' }
  | { type: 'cinema' }
  | { type: 'account' };

export type ParagraphSegment =
  | { type: 'text'; text: string }
  | { type: 'internal-link'; text: string; articleId: string };

export type ArticleBlock =
  | { type: 'paragraph'; segments: ParagraphSegment[] }
  | { type: 'subheading'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | {
      type: 'qa';
      question: string;
      answer: string;
      speaker?: string;
    }
  | {
      type: 'investigation_evidence';
      title: string;
      items: { label: string; detail: string }[];
    };

export interface LiveUpdateEntry {
  time: string;
  headline: string;
  detail: string;
}

export interface EditorialAnatomyInfo {
  headlineRule: string;
  leadStructure: string;
  hyperlinksCount: number;
  scannabilityNote: string;
  keyTakeaways: string[];
}

export interface FactCheckInfo {
  status: string;
  sourceName: string;
  verifiedAt: string;
  editingNotes: string;
}

export interface LocalizedArticleTranslation {
  title: string;
  subheadline: string;
  excerpt: string;
  location: string;
  countryName: string;
  author: string;
  authorRole: string;
  imageCaption?: string;
  sourceLabel?: string;
  factCheck: FactCheckInfo;
  editorialAnatomy: EditorialAnatomyInfo;
  liveUpdates?: LiveUpdateEntry[];
  content: ArticleBlock[];
}

export interface Article {
  id: string;
  sectionId: Exclude<SectionId, 'home'>;
  format: JournalisticFormat;
  channelId?: NetworkChannelId;
  publishedAt: string;
  publishedTime: string;
  readTimeMinutes: number;
  countryCode: string;
  diplomaticTag?: 'uae' | 'morocco' | 'sahel';
  imageUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  scheduledFor?: string;
  status?: ArticleStatus;
  isBreaking?: boolean;
  isNowUpdate?: boolean;
  isLead?: boolean;
  isFeatured?: boolean;
  editorialTag?: 'human_draft' | 'semi_factual' | 'ai_illustrated';
  visualOrigin?: 'photo' | 'ai_illustration';
  relatedIds: string[];
  /** Default Arabic content */
  ar: LocalizedArticleTranslation;
  /** Optional rich overrides per language; falls back seamlessly to localized engine if generated dynamically */
  translations?: Partial<Record<Exclude<LanguageCode, 'ar'>, LocalizedArticleTranslation>>;
}

export interface UserNotificationPreferences {
  breakingNews: boolean;
  weeklyDigest: boolean;
  contributorReplies: boolean;
  emailNotifications: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  displayName?: string;
  username?: string;
  email: string;
  role: UserRole;
  titleOrAffiliation: string;
  phone?: string;
  deskInterest?: string;
  bio?: string;
  wilaya?: string;
  avatarUrl?: string;
  preferredLanguage?: LanguageCode;
  profileVisibility?: 'public' | 'private';
  preferences?: UserNotificationPreferences;
  accountStatus?: 'active' | 'deactivated' | 'deletion_requested';
  deactivatedAt?: string;
  verifiedAt?: string;
}

export interface SiteOverrides {
  leadArticleId?: string;
  breakingIds?: string[];
  deletedArticleIds: string[];
  economicOverrides: Record<
    string,
    { valueDisplay: string; changeDisplay: string; isPositive: boolean }
  >;
  mapHotspotOverrides: Record<
    string,
    { isFlashpoint?: boolean; customNote?: string }
  >;
}

export interface ReaderPreferences {
  followedSections: Exclude<SectionId, 'home'>[];
  followedProvinces: string[];
  followedAuthors: string[];
}

export interface NavSection {
  id: SectionId;
  label: string;
}
