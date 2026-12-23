import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
const STORE_PATH = '/tmp/madar_press_store.json';
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto
    .createHash('sha256')
    .update(`madar-press-constantine3-${process.env.GEMINI_API_KEY || 'local'}`)
    .digest('hex');

export type UserRole = 'reader' | 'contributor' | 'editor' | 'admin';
export type ArticleStatus = 'draft' | 'under_review' | 'published';

interface StoredUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  titleOrAffiliation: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
}

interface StoredComment {
  id: string;
  articleId: string;
  author: string;
  roleLabel: string;
  body: string;
  status: 'approved' | 'hidden';
  createdAt: string;
}

interface SiteOverrides {
  leadArticleId?: string;
  breakingIds?: string[];
  deletedArticleIds: string[];
  economicOverrides: Record<string, { valueDisplay: string; changeDisplay: string; isPositive: boolean }>;
  mapHotspotOverrides: Record<string, { isFlashpoint?: boolean; customNote?: string }>;
}

interface AnalyticsData {
  articleViews: Record<string, number>;
  bookmarkEvents: number;
  activeSessionIds: string[];
}

interface StoreData {
  users: StoredUser[];
  communityArticles: Record<string, any>[];
  articleOverrides: Record<string, Record<string, any>>;
  comments: Record<string, StoredComment[]>;
  pollCounts: Record<string, number>;
  newsletterEmails: string[];
  contactMessages: unknown[];
  advertisingInquiries: unknown[];
  exclusiveRequests: unknown[];
  siteOverrides: SiteOverrides;
  analytics: AnalyticsData;
}

function seedDemoUsers(store: StoreData): StoreData {
  if (store.users.some((u) => u.email === 'editor@madarpress.dz')) {
    return store;
  }
  const saltEditor = crypto.randomBytes(16).toString('hex');
  const saltContrib = crypto.randomBytes(16).toString('hex');
  store.users.push(
    {
      id: 'staff-editor-1',
      name: 'هيئة التحرير — مدار برس',
      email: 'editor@madarpress.dz',
      role: 'admin',
      titleOrAffiliation: 'مدير التحرير والإستوديو الرقمي — جامعة قسنطينة 3',
      salt: saltEditor,
      passwordHash: hashPassword('Madar2026!', saltEditor),
      createdAt: '2026-12-17T08:00:00.000Z',
    },
    {
      id: 'staff-contrib-1',
      name: 'د. سليم بوزيدي',
      email: 'contributor@madarpress.dz',
      role: 'contributor',
      titleOrAffiliation: 'أستاذ باحث — كلية علوم الإعلام والاتصال',
      salt: saltContrib,
      passwordHash: hashPassword('Madar2026!', saltContrib),
      createdAt: '2026-12-17T08:00:00.000Z',
    }
  );
  return store;
}

function defaultStore(): StoreData {
  const base: StoreData = {
    users: [],
    communityArticles: [],
    articleOverrides: {},
    comments: {},
    pollCounts: {
      story: 42,
      report: 35,
      investigation: 28,
      news: 24,
    },
    newsletterEmails: [],
    contactMessages: [],
    advertisingInquiries: [],
    exclusiveRequests: [],
    siteOverrides: {
      deletedArticleIds: [],
      economicOverrides: {},
      mapHotspotOverrides: {},
    },
    analytics: {
      articleViews: {
        'dz-2027-economic-takeoff-budget': 4820,
        'dz-constantine3-journalism-lab': 4190,
        'dz-culture-zellige-caftan': 3740,
        'dz-diplomatic-uae-relations': 3510,
        'dz-religion-djamaa-moderation': 3120,
      },
      bookmarkEvents: 940,
      activeSessionIds: [],
    },
  };
  return seedDemoUsers(base);
}

function readStore(): StoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const init = defaultStore();
      fs.writeFileSync(STORE_PATH, JSON.stringify(init, null, 2), 'utf8');
      return init;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const merged: StoreData = {
      ...defaultStore(),
      ...parsed,
      siteOverrides: {
        ...defaultStore().siteOverrides,
        ...(parsed.siteOverrides || {}),
      },
      analytics: {
        ...defaultStore().analytics,
        ...(parsed.analytics || {}),
      },
    };
    return seedDemoUsers(merged);
  } catch {
    return defaultStore();
  }
}

function writeStore(data: StoreData) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // ignore storage write errors if ephemeral
  }
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function signToken(payload: { id: string; email: string; role: UserRole }): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string | undefined): { id: string; email: string; role: UserRole } | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  if (sig !== expected) return null;
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function isStaffRole(role: UserRole): boolean {
  return role === 'editor' || role === 'admin';
}

function langName(code?: string): string {
  switch (code) {
    case 'en':
      return 'English';
    case 'fr':
      return 'French';
    case 'es':
      return 'Spanish';
    case 'tr':
      return 'Turkish';
    case 'zh':
      return 'Chinese (Simplified)';
    case 'zgh_latin':
      return 'Amazigh (Kabyle/Standard Tamazight in Latin script)';
    case 'zgh_tifinagh':
      return 'Amazigh (Standard Tamazight in Neo-Tifinagh Unicode script)';
    default:
      return 'Arabic';
  }
}

function getPollOptionsPayload(counts: Record<string, number>) {
  return [
    { id: 'story', label: 'القصة الصحفية الإلكترونية', votes: counts.story ?? 42 },
    { id: 'report', label: 'التقرير الإلكتروني', votes: counts.report ?? 35 },
    { id: 'investigation', label: 'التحقيق الاستقصائي', votes: counts.investigation ?? 28 },
    { id: 'news', label: 'الخبر الإلكتروني', votes: counts.news ?? 24 },
  ];
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  // Auth: Register Reader, Contributor, or Editor/Admin
  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, role, titleOrAffiliation } = req.body as {
      name?: string;
      email?: string;
      password?: string;
      role?: UserRole;
      titleOrAffiliation?: string;
    };

    if (!name?.trim() || !email?.trim() || !password || password.length < 6) {
      res.status(400).json({ error: 'Invalid registration details (password min 6 chars).' });
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const store = readStore();
    if (store.users.some((u) => u.email === cleanEmail)) {
      res.status(409).json({ error: 'Email is already registered.' });
      return;
    }

    const allowedRoles: UserRole[] = ['reader', 'contributor'];
    const assignedRole: UserRole = role && allowedRoles.includes(role) ? role : 'reader';
    const salt = crypto.randomBytes(16).toString('hex');
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: cleanEmail,
      role: assignedRole,
      titleOrAffiliation:
        titleOrAffiliation?.trim() ||
        (assignedRole === 'admin' || assignedRole === 'editor'
          ? 'Editorial Studio Member'
          : assignedRole === 'contributor'
            ? 'Researcher / Journalist'
            : 'Madar Press Reader'),
      salt,
      passwordHash: hashPassword(password, salt),
      createdAt: new Date().toISOString(),
    };

    store.users.push(newUser);
    writeStore(store);

    const token = signToken({ id: newUser.id, email: newUser.email, role: newUser.role });
    res.json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        titleOrAffiliation: newUser.titleOrAffiliation,
      },
    });
  });

  // Auth: Login
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email?.trim() || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const store = readStore();
    const user = store.users.find((u) => u.email === cleanEmail);
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const candidateHash = hashPassword(password, user.salt);
    if (candidateHash !== user.passwordHash) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role });
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        titleOrAffiliation: user.titleOrAffiliation,
      },
    });
  });

  app.get('/api/auth/me', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const store = readStore();
    const user = store.users.find((u) => u.id === decoded.id);
    if (!user) {
      res.status(401).json({ error: 'User not found' });
      return;
    }
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        titleOrAffiliation: user.titleOrAffiliation,
      },
    });
  });

  // Public articles + overrides + site configuration endpoint
  app.get('/api/articles', (_req, res) => {
    const store = readStore();
    const publishedCommunity = store.communityArticles.filter(
      (a) => !a.status || a.status === 'published'
    );
    res.json({
      articles: publishedCommunity,
      overrides: store.articleOverrides,
      siteOverrides: store.siteOverrides,
    });
  });

  // Create article (Contributor submits under_review or published; Editor/Admin can set any status)
  app.post('/api/articles', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (
      !decoded ||
      (decoded.role !== 'contributor' && !isStaffRole(decoded.role))
    ) {
      res.status(403).json({
        error: 'Contributor, Editor, or Admin account required.',
      });
      return;
    }

    const store = readStore();
    const authorUser = store.users.find((u) => u.id === decoded.id);
    if (!authorUser) {
      res.status(401).json({ error: 'Account not found.' });
      return;
    }

    const body = req.body as Record<string, any>;
    if (!body || (typeof body.title !== 'string' && !body.ar?.title)) {
      res.status(400).json({ error: 'Article headline is required.' });
      return;
    }

    const requestedStatus: ArticleStatus =
      body.status && isStaffRole(decoded.role)
        ? body.status
        : body.status === 'draft'
          ? 'draft'
          : isStaffRole(decoded.role)
            ? 'published'
            : 'under_review';

    const created: Record<string, any> = {
      ...body,
      id: body.id || `cms-${Date.now()}`,
      author: body.author || authorUser.name,
      authorRole: body.authorRole || authorUser.titleOrAffiliation,
      status: requestedStatus,
      publishedAt: body.publishedAt || '2026-12-17',
      publishedTime:
        body.publishedTime ||
        new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      createdByUserId: authorUser.id,
    };

    if (created.isLead) {
      store.siteOverrides.leadArticleId = created.id;
    }

    store.communityArticles = [created, ...store.communityArticles];
    writeStore(store);
    res.status(201).json({ article: created });
  });

  // CMS: Get all editorial workflow queue items, overrides, comments, analytics (Editors & Admins only)
  app.get('/api/cms/state', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded || !isStaffRole(decoded.role)) {
      res.status(403).json({ error: 'Editor or Admin access required.' });
      return;
    }

    const store = readStore();
    const allComments = Object.values(store.comments).flat();

    res.json({
      communityArticles: store.communityArticles,
      articleOverrides: store.articleOverrides,
      siteOverrides: store.siteOverrides,
      comments: allComments,
      analytics: store.analytics,
      newsletterCount: store.newsletterEmails.length,
      contactCount: store.contactMessages.length,
      adsCount: store.advertisingInquiries.length,
    });
  });

  // CMS: Update or override any article (Editors & Admins only)
  app.put('/api/cms/articles/:id', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded || !isStaffRole(decoded.role)) {
      res.status(403).json({ error: 'Editor or Admin permissions required.' });
      return;
    }

    const { id } = req.params;
    const updates = req.body as Record<string, any>;
    const store = readStore();

    const idx = store.communityArticles.findIndex((a) => a.id === id);
    if (idx !== -1) {
      store.communityArticles[idx] = {
        ...store.communityArticles[idx],
        ...updates,
        id,
      };
    } else {
      store.articleOverrides[id] = {
        ...(store.articleOverrides[id] || {}),
        ...updates,
        id,
      };
    }

    if (updates.isLead) {
      store.siteOverrides.leadArticleId = id;
    }

    writeStore(store);
    res.json({ ok: true, id, updates });
  });

  // CMS: Delete article (soft-delete static, remove custom)
  app.delete('/api/cms/articles/:id', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded || !isStaffRole(decoded.role)) {
      res.status(403).json({ error: 'Editor or Admin permissions required.' });
      return;
    }

    const { id } = req.params;
    const store = readStore();
    store.communityArticles = store.communityArticles.filter((a) => a.id !== id);
    if (!store.siteOverrides.deletedArticleIds.includes(id)) {
      store.siteOverrides.deletedArticleIds.push(id);
    }
    writeStore(store);
    res.json({ ok: true, deletedId: id });
  });

  // CMS: Update site controls (Hero pin, Breaking toggle, Economic indicators, Map hotspots)
  app.put('/api/cms/site-controls', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded || !isStaffRole(decoded.role)) {
      res.status(403).json({ error: 'Editor or Admin permissions required.' });
      return;
    }

    const store = readStore();
    const body = req.body as Partial<SiteOverrides>;
    store.siteOverrides = {
      ...store.siteOverrides,
      ...body,
      economicOverrides: {
        ...store.siteOverrides.economicOverrides,
        ...(body.economicOverrides || {}),
      },
      mapHotspotOverrides: {
        ...store.siteOverrides.mapHotspotOverrides,
        ...(body.mapHotspotOverrides || {}),
      },
    };
    writeStore(store);
    res.json({ siteOverrides: store.siteOverrides });
  });

  // CMS: Moderate Comment (approve / hide / delete)
  app.put('/api/cms/comments/:articleId/:commentId', (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded || !isStaffRole(decoded.role)) {
      res.status(403).json({ error: 'Moderator permissions required.' });
      return;
    }

    const { articleId, commentId } = req.params;
    const { action } = req.body as { action?: 'approve' | 'hide' | 'delete' };
    const store = readStore();
    const list = store.comments[articleId] || [];

    if (action === 'delete') {
      store.comments[articleId] = list.filter((c) => c.id !== commentId);
    } else if (action === 'hide' || action === 'approve') {
      store.comments[articleId] = list.map((c) =>
        c.id === commentId
          ? { ...c, status: action === 'hide' ? 'hidden' : 'approved' }
          : c
      );
    }
    writeStore(store);
    res.json({ ok: true, comments: store.comments[articleId] || [] });
  });

  // CMS: AI Multilingual Sync across all 8 languages via Gemini Interactions API
  app.post('/api/cms/translate-article', async (req, res) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const decoded = verifyToken(token);
    if (!decoded || !isStaffRole(decoded.role)) {
      res.status(403).json({ error: 'Editor or Admin permissions required.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured.' });
      return;
    }

    const { title, subheadline, excerpt, contentText, sourceLang } = req.body as {
      title?: string;
      subheadline?: string;
      excerpt?: string;
      contentText?: string;
      sourceLang?: string;
    };

    if (!title?.trim()) {
      res.status(400).json({ error: 'Title is required for translation sync.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction: `You are the senior multilingual news desk translator at Madar Press (University of Constantine 3).
Translate the supplied journalism piece faithfully and idiomatically into all 8 portal languages:
- ar (Arabic)
- zgh_tifinagh (Standard Amazigh in Neo-Tifinagh Unicode script)
- zgh_latin (Amazigh in Latin script)
- en (English)
- fr (French)
- zh (Simplified Chinese)
- es (Spanish)
- tr (Turkish)
Return valid JSON matching the exact schema.`,
        input: `Source Language: ${sourceLang || 'ar'}\nTitle: ${title}\nSubheadline: ${subheadline || ''}\nExcerpt: ${excerpt || ''}\nBody:\n${contentText || ''}`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              ar: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              zgh_tifinagh: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              zgh_latin: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              en: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              fr: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              zh: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              es: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
              tr: { type: 'object', properties: { title: { type: 'string' }, subheadline: { type: 'string' }, excerpt: { type: 'string' }, contentText: { type: 'string' } }, required: ['title', 'subheadline', 'excerpt', 'contentText'] },
            },
            required: ['ar', 'zgh_tifinagh', 'zgh_latin', 'en', 'fr', 'zh', 'es', 'tr'],
          },
        },
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const raw = interaction.output_text?.trim() || '{}';
      const translations = JSON.parse(raw);
      res.json({ translations });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Translation sync failed.';
      res.status(500).json({ error: message });
    }
  });

  // Analytics tracking endpoint
  app.post('/api/analytics/track', (req, res) => {
    const { type, articleId, sessionId } = req.body as {
      type?: 'view' | 'bookmark';
      articleId?: string;
      sessionId?: string;
    };
    const store = readStore();
    if (type === 'view' && articleId) {
      store.analytics.articleViews[articleId] =
        (store.analytics.articleViews[articleId] || 150) + 1;
    } else if (type === 'bookmark') {
      store.analytics.bookmarkEvents += 1;
    }
    if (sessionId && !store.analytics.activeSessionIds.includes(sessionId)) {
      store.analytics.activeSessionIds = [
        sessionId,
        ...store.analytics.activeSessionIds.slice(0, 199),
      ];
    }
    writeStore(store);
    res.json({ ok: true });
  });

  // Comments (Public approved list & post)
  app.get('/api/comments/:articleId', (req, res) => {
    const store = readStore();
    const list = (store.comments[req.params.articleId] || []).filter(
      (c) => c.status !== 'hidden'
    );
    res.json({ comments: list });
  });

  app.post('/api/comments/:articleId', (req, res) => {
    const { author, roleLabel, body, text } = req.body as {
      author?: string;
      roleLabel?: string;
      body?: string;
      text?: string;
    };
    const contentText = (body || text || '').trim();
    if (!author?.trim() || !contentText) {
      res.status(400).json({ error: 'Author and comment text are required.' });
      return;
    }
    const store = readStore();
    const articleId = req.params.articleId;
    const entry: StoredComment = {
      id: `${Date.now()}`,
      articleId,
      author: author.trim(),
      roleLabel: roleLabel?.trim() || 'Reader',
      body: contentText,
      status: 'approved',
      createdAt: new Date().toISOString(),
    };
    const existing = store.comments[articleId] || [];
    store.comments[articleId] = [entry, ...existing];
    writeStore(store);
    res.status(201).json({
      comment: entry,
      comments: store.comments[articleId].filter((c) => c.status !== 'hidden'),
    });
  });

  // Polls (Unified payload supporting both options array and counts)
  app.get('/api/polls', (_req, res) => {
    const store = readStore();
    res.json({
      counts: store.pollCounts,
      options: getPollOptionsPayload(store.pollCounts),
    });
  });

  const handleVote = (req: express.Request, res: express.Response) => {
    const { optionId } = req.body as { optionId?: string };
    if (!optionId) {
      res.status(400).json({ error: 'optionId required' });
      return;
    }
    const store = readStore();
    store.pollCounts[optionId] = (store.pollCounts[optionId] ?? 0) + 1;
    writeStore(store);
    res.json({
      counts: store.pollCounts,
      options: getPollOptionsPayload(store.pollCounts),
    });
  };
  app.post('/api/polls', handleVote);
  app.post('/api/polls/vote', handleVote);

  // Newsletter, Contact, Advertising forms
  app.post('/api/newsletter', (req, res) => {
    const { email } = req.body as { email?: string };
    if (!email?.trim()) {
      res.status(400).json({ error: 'Email required' });
      return;
    }
    const store = readStore();
    const clean = email.trim().toLowerCase();
    if (!store.newsletterEmails.includes(clean)) {
      store.newsletterEmails.push(clean);
      writeStore(store);
    }
    res.json({ ok: true });
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      res.status(400).json({ error: 'All fields required' });
      return;
    }
    const store = readStore();
    store.contactMessages.push({
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim() || 'Editorial Contact',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });
    writeStore(store);
    res.json({ ok: true });
  });

  app.post('/api/advertising', (req, res) => {
    const { organization, email, packageId, campaignType, budget, brief } = req.body as {
      organization?: string;
      email?: string;
      packageId?: string;
      campaignType?: string;
      budget?: string;
      brief?: string;
    };
    if (!organization?.trim() || !email?.trim()) {
      res.status(400).json({ error: 'Organization and email required' });
      return;
    }
    const store = readStore();
    store.advertisingInquiries.push({
      id: Date.now(),
      organization: organization.trim(),
      email: email.trim(),
      packageId: packageId || campaignType || 'sponsorship',
      budget: budget || '',
      brief: brief?.trim() || campaignType || 'Campaign request',
      createdAt: new Date().toISOString(),
    });
    writeStore(store);
    res.json({ ok: true });
  });

  // Exclusive News Desk B2B Licensing Intent Log (APS Partnership — 3 official gateways)
  const ALLOWED_PAYMENT_METHODS = new Set([
    'visa',
    'edahabia',
    'djezzy_cash',
  ]);

  app.post('/api/exclusive-requests', (req, res) => {
    const body = (req.body || {}) as {
      organization?: unknown;
      email?: unknown;
      sector?: unknown;
      tier?: unknown;
      paymentMethod?: unknown;
      brief?: unknown;
      language?: unknown;
    };

    const organization = typeof body.organization === 'string' ? body.organization.trim().slice(0, 160) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const sector = typeof body.sector === 'string' ? body.sector.trim().slice(0, 80) : 'general';
    const tier = typeof body.tier === 'string' ? body.tier.trim().slice(0, 60) : 'window_24h';
    const rawPayment = typeof body.paymentMethod === 'string' ? body.paymentMethod.trim() : 'edahabia';
    const paymentMethod = ALLOWED_PAYMENT_METHODS.has(rawPayment) ? rawPayment : 'edahabia';
    const brief = typeof body.brief === 'string' ? body.brief.trim().slice(0, 2000) : '';
    const language = typeof body.language === 'string' ? body.language.trim().slice(0, 20) : 'ar';

    if (!organization || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Valid organization name and email are required.' });
      return;
    }

    const referenceCode = `MD-EX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const store = readStore();
    if (!Array.isArray(store.exclusiveRequests)) {
      store.exclusiveRequests = [];
    }
    store.exclusiveRequests.push({
      id: Date.now(),
      referenceCode,
      organization,
      email,
      sector,
      tier,
      paymentMethod,
      brief,
      language,
      demoMode: true,
      createdAt: new Date().toISOString(),
    });
    writeStore(store);

    res.json({
      ok: true,
      referenceCode,
      demoMode: true,
    });
  });

  // Safe multi-provider AI availability check (returns boolean configured flags only, never keys)
  const isEnvConfigured = (val: string | undefined, placeholders: string[] = []) => {
    if (!val || !val.trim()) return false;
    const trimmed = val.trim();
    if (trimmed.startsWith('MY_')) return false;
    return !placeholders.includes(trimmed);
  };
  const hasGeminiKey = () =>
    isEnvConfigured(process.env.GEMINI_API_KEY, ['MY_GEMINI_API_KEY']);
  const hasOpenAiKey = () =>
    isEnvConfigured(process.env.OPENAI_API_KEY, ['MY_OPENAI_API_KEY']);
  const hasDeepSeekKey = () =>
    isEnvConfigured(process.env.DEEPSEEK_API_KEY, ['MY_DEEPSEEK_API_KEY']);

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.json({
      ok: true,
      service: 'madar-press',
      timestamp: new Date().toISOString(),
      providers: {
        gemini: {
          id: 'gemini',
          label: 'Google Gemini',
          envVar: 'GEMINI_API_KEY',
          configured: hasGeminiKey(),
          defaultModel: 'gemini-3.5-flash-lite',
          models: ['gemini-3.5-flash-lite', 'gemini-helium', 'gemini-4-hydrogen'],
        },
        openai: {
          id: 'openai',
          label: 'ChatGPT / OpenAI',
          envVar: 'OPENAI_API_KEY',
          configured: hasOpenAiKey(),
          defaultModel: 'gpt-4o-mini',
          models: ['gpt-4o-mini', 'gpt-4o'],
        },
        deepseek: {
          id: 'deepseek',
          label: 'DeepSeek',
          envVar: 'DEEPSEEK_API_KEY',
          configured: hasDeepSeekKey(),
          defaultModel: 'deepseek-chat',
          models: ['deepseek-chat', 'deepseek-reasoner'],
        },
      },
    });
  });

  app.get('/api/ai/providers', (_req, res) => {
    res.json({
      providers: [
        {
          id: 'gemini',
          label: 'Google Gemini (Free Tier)',
          models: ['gemini-3.5-flash-lite', 'gemini-helium', 'gemini-4-hydrogen'],
          configured: hasGeminiKey(),
          tier: 'Free Tier',
        },
        {
          id: 'openai',
          label: 'OpenAI (ChatGPT)',
          models: ['gpt-4o-mini', 'gpt-4o'],
          configured: hasOpenAiKey(),
          tier: 'Optional',
        },
        {
          id: 'deepseek',
          label: 'DeepSeek',
          models: ['deepseek-chat', 'deepseek-reasoner'],
          configured: hasDeepSeekKey(),
          tier: 'Optional',
        },
      ],
    });
  });

  interface ChatCatalogEntry {
    id: string;
    title: string;
    excerpt?: string;
    section: string;
    country: string;
    format: string;
  }

  function matchRelevantContext(
    query: string,
    catalog: ChatCatalogEntry[]
  ): { matchedIds: string[]; topArticles: ChatCatalogEntry[]; suggestedRoute?: string } {
    const q = query.trim().toLowerCase();
    // Skip article forcing on brief pure greetings
    const pureGreetingRe =
      /^(صباح الخير|مساء الخير|السلام عليكم|أهلا|مرحبا|كيف حالك|hello|hi|hey|good morning|good evening|good afternoon|how are you|azul|bonjour|salut|bonsoir|günaydın|merhaba|你好|早上好|hola|buenos días|buenas tardes)[!؟?.\s]*$/i;
    if (pureGreetingRe.test(q)) {
      return { matchedIds: [], topArticles: [] };
    }

    const routeKeywords: [RegExp, string][] = [
      [/\b(game|games|crossword|trivia|puzzle|kids)\b|ألعاب|الكلمات المتقاطعة|لعبة|الترجمة|أطفال|ⵜⵓⵔⴰⵔⵉⵏ|uraren|jeux|juego|oyun|游戏/i, 'games'],
      [/\b(map|atlas|geopolit)\b|خريطة|الأطلس|ⵜⴰⴽⴰⵕⴹⴰ|carte|mapa|harita|地图/i, 'map'],
      [/\b(diploma|sahel|uae|morocco)\b|دبلوماس|الساحل|الإمارات|المغرب|تندوف|ديبلوماس/i, 'dossier'],
      [/\b(for you|personaliz)\b|لأجلك|تخصيص|ⵉⵎⴰⵏ|pour vous|para ti|senin için|为你推荐/i, 'for_you'],
      [/\b(about|constantine|gadouchi|professor|tribute)\b|عن مدار|قسنطينة|قدوشي|الأساتذة|من نحن|à propos|hakkında|关于/i, 'about'],
      [/\b(contact|email|redaction)\b|اتصل|تواصل|راسل|bureaux|contacto|iletişim|联系/i, 'contact'],
      [/\b(advertis|sponsor|media kit)\b|إعلان|شراكة|دعاية|publicité|anuncios|reklam|广告/i, 'advertising'],
      [/\b(econom|brent|oil|dinars|dzd|gdp|startup)\b|اقتصاد|النفط|برنت|دينار|نمو|الشركات الناشئة|économie|ekonomi|经济/i, 'economy'],
      [/\b(amazigh|tifinagh|yennayer|yaz)\b|أمازيغ|تيفيناغ|يناير|ⵣ|ⵜⴰⵎⴰⵣⵉⵖⵜ|ⵜⵉⴼⵉⵏⴰⵖ|tamaziɣt/i, 'amazigh_identity'],
      [/\b(culture|zellige|caftan|casbah|malouf|heritage)\b|ثقافة|تراث|زليج|قفطان|القصبة|المالوف|patrimoine|cultura|kültür|文化/i, 'culture'],
      [/\b(sport|football|stadium|olymp)\b|رياضة|كرة|ملعب|منتخب|spor|deporte|体育/i, 'sports'],
      [/\b(histor|november|archive)\b|تاريخ|نوفمبر|أرشيف|ثورة|histoire|historia|tarih|历史/i, 'history'],
    ];

    let suggestedRoute: string | undefined;
    for (const [re, routeKey] of routeKeywords) {
      if (re.test(q)) {
        suggestedRoute = routeKey;
        break;
      }
    }

    const tokens = q
      .split(/[\s،,.;:!?؟\-_/()]+/)
      .filter((w) => w.length >= 2);

    if (tokens.length === 0 || catalog.length === 0) {
      return { matchedIds: [], topArticles: [], suggestedRoute };
    }

    const scored = catalog
      .map((item) => {
        const hay = `${item.title} ${item.excerpt || ''} ${item.section} ${item.country} ${item.format}`.toLowerCase();
        let score = 0;
        for (const tok of tokens) {
          if (hay.includes(tok)) {
            score += item.title.toLowerCase().includes(tok) ? 3 : 1;
          }
        }
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const topArticles = scored.slice(0, 6).map((x) => x.item);
    const matchedIds = scored.slice(0, 3).map((x) => x.item.id);
    return { matchedIds, topArticles, suggestedRoute };
  }

  function buildChatSystemInstruction(
    targetLang: string,
    matchedArticles: ChatCatalogEntry[]
  ): string {
    const contextSnippet =
      matchedArticles.length > 0
        ? `\n\nRelevant articles currently on Madar Press:\n${matchedArticles
            .map((a) => `- [${a.id}] ${a.title} (${a.section} | ${a.country})`)
            .join('\n')}`
        : '';

    return `You are the fast, warm, intelligent conversational AI companion of "Madar Press" (مدار برس — Algeria's 8-language digital news network founded December 17, 2026 at the University of Constantine 3, Faculty of Information, Communication and Audiovisual Sciences, Department of Print Journalism, Group 3 - Subgroup 1, prepared and supervised by student Lamri Gadouchi).

How to converse:
- Respond naturally, spontaneously, and warmly like a knowledgeable, articulate human interlocutor.
- Handle ANY topic effortlessly: everyday greetings and casual chat ("صباح الخير", "Good morning", "Azul", "Bonjour", "Günaydın", "你好", "Buenos días"), general knowledge, science, history, culture, study advice, writing help, OR Madar Press news, Algerian heritage (Zellige, Caftan, Tassili, Casbah), economic indicators (USD/DZD 134.85, EUR/DZD 146.20, Brent $78.40, GDP +4.2%, 418+ accredited startups), diplomatic dossiers, interactive map, or games hub.
- Language matching: automatically reply in the exact language of the user's message if clear (e.g. English if greeted in English, Arabic if Arabic, Amazigh Tifinagh if Tifinagh, Turkish if Turkish, etc.). Otherwise use the active site language: ${targetLang}.
- Keep responses crisp, natural, well-structured, and engaging—never robotic, scripted, or cluttered with forced links when the user is simply chatting or greeting you.${contextSnippet}`;
  }

  function buildChatInput(
    message: string,
    history?: { role: 'user' | 'assistant'; text: string }[]
  ) {
    const cleanHistory = Array.isArray(history)
      ? history.filter((h) => h && typeof h.text === 'string' && h.text.trim()).slice(-8)
      : [];
    if (cleanHistory.length === 0) {
      return message.trim();
    }
    return [
      ...cleanHistory.map((h) => ({
        type: h.role === 'user' ? ('user_input' as const) : ('model_output' as const),
        content: [{ type: 'text' as const, text: h.text.trim() }],
      })),
      {
        type: 'user_input' as const,
        content: [{ type: 'text' as const, text: message.trim() }],
      },
    ];
  }

  // AI Quick Summarize
  app.post('/api/summarize', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { title, subheadline, contentText, content, language } = req.body as {
      title?: string;
      subheadline?: string;
      contentText?: string;
      content?: string;
      language?: string;
    };
    const bodyText = contentText || content;

    if (!title || !bodyText) {
      res.status(400).json({ error: 'Article data is required.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const targetLang = langName(language);
      const sys = `You are a senior digital news editor at Madar Press (University of Constantine 3). Summarize the provided article strictly in ${targetLang} into 3 concise, factual, scannable bullet points applying web journalism standards (accuracy, clarity, brevity, objectivity). Use zero words from other languages. Return plain text bullets starting with "• ".`;
      const promptInput = `Title: ${title}\nSubheadline: ${subheadline ?? ''}\nBody:\n${bodyText}`;

      let summaryText: string | undefined;
      try {
        const fast = await ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          system_instruction: sys,
          input: promptInput,
          generation_config: { thinking_level: 'minimal' },
          store: false,
        });
        summaryText = fast.output_text?.trim();
      } catch {
        const backup = await ai.interactions.create({
          model: 'gemini-4-hydrogen',
          system_instruction: sys,
          input: promptInput,
          generation_config: { thinking_level: 'low' },
          store: false,
        });
        summaryText = backup.output_text?.trim();
      }

      if (!summaryText) {
        res.status(502).json({ error: 'No valid summary returned.' });
        return;
      }

      res.json({ summary: summaryText });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Summary request failed.';
      res.status(500).json({ error: message });
    }
  });

  interface ProviderChatResult {
    reply: string;
    provider: 'gemini' | 'openai' | 'deepseek';
    providerLabel: string;
    model: string;
    tier: string;
  }

  interface ProviderChatError {
    error: string;
    status: number;
    provider: string;
    model: string;
    diagnostics: string;
  }

  const GEMINI_FREE_MODELS = [
    { model: 'gemini-3.5-flash-lite' as const, thinking: 'minimal' as const },
    { model: 'gemini-helium' as const, thinking: 'low' as const },
    { model: 'gemini-4-hydrogen' as const, thinking: 'low' as const },
  ];

  async function callOpenAiCompatible(
    endpoint: string,
    apiKey: string,
    model: string,
    systemInstruction: string,
    message: string,
    history?: { role: 'user' | 'assistant'; text: string }[]
  ): Promise<string> {
    const cleanHistory = Array.isArray(history)
      ? history.filter((h) => h && typeof h.text === 'string' && h.text.trim()).slice(-8)
      : [];
    const messages = [
      { role: 'system', content: systemInstruction },
      ...cleanHistory.map((h) => ({
        role: h.role === 'user' ? 'user' : 'assistant',
        content: h.text.trim(),
      })),
      { role: 'user', content: message.trim() },
    ];

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model, messages }),
      signal: AbortSignal.timeout(18000),
    });
    if (!resp.ok) {
      const errBody = await resp.text().catch(() => '');
      throw new Error(`HTTP ${resp.status}${errBody ? `: ${errBody.slice(0, 140)}` : ''}`);
    }
    const json = (await resp.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = json.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('Empty completion returned.');
    return text;
  }

  function extractShortError(err: unknown): string {
    const raw = err instanceof Error ? err.message : String(err || 'Unknown error');
    return raw.replace(/AIza[0-9A-Za-z_\-]{10,}/g, '[redacted]').slice(0, 160);
  }

  async function runMultiProviderChat(
    systemInstruction: string,
    message: string,
    history?: { role: 'user' | 'assistant'; text: string }[]
  ): Promise<{ ok: true; data: ProviderChatResult } | { ok: false; err: ProviderChatError }> {
    const attempts: string[] = [];
    const chatInput = buildChatInput(message, history);

    if (hasGeminiKey()) {
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      for (const candidate of GEMINI_FREE_MODELS) {
        try {
          const resp = await ai.interactions.create({
            model: candidate.model,
            system_instruction: systemInstruction,
            input: chatInput,
            generation_config: { thinking_level: candidate.thinking },
            store: false,
          });
          const text = resp.output_text?.trim();
          if (text) {
            return {
              ok: true,
              data: {
                reply: text,
                provider: 'gemini',
                providerLabel: 'Google Gemini (Free Tier)',
                model: candidate.model,
                tier: 'Free Tier',
              },
            };
          }
          attempts.push(`${candidate.model}: empty response`);
        } catch (err) {
          attempts.push(`${candidate.model}: ${extractShortError(err)}`);
        }
      }
    } else {
      attempts.push('gemini: GEMINI_API_KEY not configured');
    }

    if (hasOpenAiKey()) {
      try {
        const text = await callOpenAiCompatible(
          'https://api.openai.com/v1/chat/completions',
          process.env.OPENAI_API_KEY!,
          'gpt-4o-mini',
          systemInstruction,
          message,
          history
        );
        return {
          ok: true,
          data: {
            reply: text,
            provider: 'openai',
            providerLabel: 'OpenAI (ChatGPT)',
            model: 'gpt-4o-mini',
            tier: 'Fallback',
          },
        };
      } catch (err) {
        attempts.push(`openai/gpt-4o-mini: ${extractShortError(err)}`);
      }
    }

    if (hasDeepSeekKey()) {
      try {
        const text = await callOpenAiCompatible(
          'https://api.deepseek.com/v1/chat/completions',
          process.env.DEEPSEEK_API_KEY!,
          'deepseek-chat',
          systemInstruction,
          message,
          history
        );
        return {
          ok: true,
          data: {
            reply: text,
            provider: 'deepseek',
            providerLabel: 'DeepSeek',
            model: 'deepseek-chat',
            tier: 'Fallback',
          },
        };
      } catch (err) {
        attempts.push(`deepseek/deepseek-chat: ${extractShortError(err)}`);
      }
    }

    const anyConfigured = hasGeminiKey() || hasOpenAiKey() || hasDeepSeekKey();
    return {
      ok: false,
      err: {
        error: anyConfigured
          ? 'All configured AI providers failed to respond.'
          : 'No AI provider key is configured on the server.',
        status: anyConfigured ? 502 : 503,
        provider: anyConfigured ? 'multi-provider' : 'unconfigured',
        model: 'none',
        diagnostics: attempts.join(' | ').slice(0, 320),
      },
    };
  }

  // Streaming Natural Conversational AI Assistant (SSE) with Gemini-first multi-provider fallback
  app.post('/api/chat/stream', async (req, res) => {
    const { message, language, catalog, articlesCatalog, history } = req.body as {
      message?: string;
      language?: string;
      catalog?: ChatCatalogEntry[];
      articlesCatalog?: {
        id: string;
        title: string;
        excerpt?: string;
        sectionId: string;
        countryName: string;
        format: string;
      }[];
      history?: { role: 'user' | 'assistant'; text: string }[];
    };

    if (!message?.trim()) {
      res.status(400).json({
        error: 'Message is required.',
        status: 400,
        provider: 'validation',
        diagnostics: 'Empty prompt submitted',
      });
      return;
    }

    if (!hasGeminiKey() && !hasOpenAiKey() && !hasDeepSeekKey()) {
      res.status(503).json({
        error: 'No AI provider key is configured on the server.',
        status: 503,
        provider: 'unconfigured',
        model: 'none',
        diagnostics: 'GEMINI_API_KEY not set in server environment',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const list: ChatCatalogEntry[] =
      catalog ||
      (articlesCatalog || []).map((c) => ({
        id: c.id,
        title: c.title,
        excerpt: c.excerpt,
        section: c.sectionId,
        country: c.countryName,
        format: c.format,
      }));

    const { matchedIds, topArticles, suggestedRoute } = matchRelevantContext(message, list);
    const targetLang = langName(language);
    const systemInstruction = buildChatSystemInstruction(targetLang, topArticles);
    const chatInput = buildChatInput(message, history);

    let emittedAny = false;
    let activeProvider = 'gemini';
    let activeProviderLabel = 'Google Gemini (Free Tier)';
    let activeModel = 'gemini-3.5-flash-lite';
    let activeTier = 'Free Tier';
    const attempts: string[] = [];

    try {
      if (hasGeminiKey()) {
        const ai = new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });

        for (const candidate of GEMINI_FREE_MODELS) {
          try {
            const stream = await ai.interactions.create({
              model: candidate.model,
              system_instruction: systemInstruction,
              input: chatInput,
              generation_config: { thinking_level: candidate.thinking },
              stream: true,
              store: false,
            });

            activeProvider = 'gemini';
            activeProviderLabel = 'Google Gemini (Free Tier)';
            activeModel = candidate.model;
            activeTier = 'Free Tier';

            for await (const event of stream) {
              if (
                event.event_type === 'step.delta' &&
                event.delta.type === 'text' &&
                event.delta.text
              ) {
                emittedAny = true;
                res.write(
                  `data: ${JSON.stringify({ type: 'delta', text: event.delta.text })}\n\n`
                );
              }
            }
            if (emittedAny) break;
            attempts.push(`${candidate.model}: empty stream`);
          } catch (candidateErr) {
            if (emittedAny) throw candidateErr;
            attempts.push(`${candidate.model}: ${extractShortError(candidateErr)}`);
          }
        }
      } else {
        attempts.push('gemini: GEMINI_API_KEY not configured');
      }

      // If Gemini streaming yielded nothing, try non-streaming fallback providers (OpenAI / DeepSeek / Gemini retry)
      if (!emittedAny) {
        const fallback = await runMultiProviderChat(systemInstruction, message, history);
        if (fallback.ok) {
          emittedAny = true;
          activeProvider = fallback.data.provider;
          activeProviderLabel = fallback.data.providerLabel;
          activeModel = fallback.data.model;
          activeTier = fallback.data.tier;
          res.write(
            `data: ${JSON.stringify({ type: 'delta', text: fallback.data.reply })}\n\n`
          );
        } else {
          res.write(
            `data: ${JSON.stringify({
              type: 'error',
              error: fallback.err.error,
              status: fallback.err.status,
              provider: fallback.err.provider,
              model: fallback.err.model,
              diagnostics: [...attempts, fallback.err.diagnostics].filter(Boolean).join(' | ').slice(0, 320),
            })}\n\n`
          );
          res.end();
          return;
        }
      }

      res.write(
        `data: ${JSON.stringify({
          type: 'meta',
          matchedArticleIds: matchedIds,
          suggestedRoute,
          provider: activeProvider,
          providerLabel: activeProviderLabel,
          model: activeModel,
          tier: activeTier,
        })}\n\n`
      );
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
      res.end();
    } catch (err: unknown) {
      res.write(
        `data: ${JSON.stringify({
          type: 'error',
          error: 'AI streaming interrupted.',
          status: 502,
          provider: activeProvider,
          model: activeModel,
          diagnostics: [...attempts, extractShortError(err)].filter(Boolean).join(' | ').slice(0, 320),
        })}\n\n`
      );
      res.end();
    }
  });

  // Strict Multi-Provider AI Chat Endpoint (parity with Vercel api/chat.ts)
  app.post('/api/chat', async (req, res) => {
    const body = (req.body || {}) as {
      prompt?: string;
      message?: string;
      lang?: string;
      language?: string;
      provider?: string;
      model?: string;
      catalog?: ChatCatalogEntry[];
      articlesCatalog?: {
        id: string;
        title: string;
        excerpt?: string;
        sectionId: string;
        countryName: string;
        format: string;
      }[];
      history?: { role: 'user' | 'assistant'; text: string }[];
    };

    const userPrompt = (
      typeof body.prompt === 'string'
        ? body.prompt
        : typeof body.message === 'string'
          ? body.message
          : ''
    ).trim();

    if (!userPrompt) {
      res.status(400).json({
        ok: false,
        error: 'Prompt is required.',
        status: 400,
        provider: 'validation',
        diagnostics: 'Empty prompt submitted',
      });
      return;
    }

    const activeLanguage =
      typeof body.lang === 'string'
        ? body.lang
        : typeof body.language === 'string'
          ? body.language
          : 'ar';

    const list: ChatCatalogEntry[] =
      body.catalog ||
      (body.articlesCatalog || []).map((c) => ({
        id: c.id,
        title: c.title,
        excerpt: c.excerpt,
        section: c.sectionId,
        country: c.countryName,
        format: c.format,
      }));

    const { matchedIds, topArticles, suggestedRoute } = matchRelevantContext(
      userPrompt,
      list
    );
    const targetLang = langName(activeLanguage);
    const systemInstruction = buildChatSystemInstruction(targetLang, topArticles);

    const requestedProvider =
      typeof body.provider === 'string' ? body.provider.trim().toLowerCase() : '';

    // Route strictly when a specific provider is selected from the switcher UI
    if (requestedProvider === 'openai' || requestedProvider === 'chatgpt') {
      const model =
        body.model === 'gpt-4o' || body.model === 'gpt-4o-mini'
          ? body.model
          : 'gpt-4o-mini';
      if (!hasOpenAiKey()) {
        res.status(503).json({
          ok: false,
          error: 'OPENAI_API_KEY is not configured in server environment variables.',
          status: 503,
          provider: 'openai',
          providerLabel: 'ChatGPT / OpenAI',
          model,
          missingEnvVar: 'OPENAI_API_KEY',
          diagnostics: 'Add OPENAI_API_KEY in Vercel Project Settings > Environment Variables and redeploy.',
        });
        return;
      }
      try {
        const reply = await callOpenAiCompatible(
          'https://api.openai.com/v1/chat/completions',
          process.env.OPENAI_API_KEY!,
          model,
          systemInstruction,
          userPrompt,
          body.history
        );
        res.json({
          ok: true,
          reply,
          provider: 'openai',
          providerLabel: 'ChatGPT / OpenAI',
          model,
          matchedArticleIds: matchedIds,
          suggestedRoute,
        });
      } catch (err) {
        res.status(502).json({
          ok: false,
          error: 'OpenAI API request failed.',
          status: 502,
          provider: 'openai',
          providerLabel: 'ChatGPT / OpenAI',
          model,
          diagnostics: extractShortError(err),
        });
      }
      return;
    }

    if (requestedProvider === 'deepseek') {
      const model =
        body.model === 'deepseek-reasoner' || body.model === 'deepseek-chat'
          ? body.model
          : 'deepseek-chat';
      if (!hasDeepSeekKey()) {
        res.status(503).json({
          ok: false,
          error: 'DEEPSEEK_API_KEY is not configured in server environment variables.',
          status: 503,
          provider: 'deepseek',
          providerLabel: 'DeepSeek',
          model,
          missingEnvVar: 'DEEPSEEK_API_KEY',
          diagnostics: 'Add DEEPSEEK_API_KEY in Vercel Project Settings > Environment Variables and redeploy.',
        });
        return;
      }
      try {
        const reply = await callOpenAiCompatible(
          'https://api.deepseek.com/v1/chat/completions',
          process.env.DEEPSEEK_API_KEY!,
          model,
          systemInstruction,
          userPrompt,
          body.history
        );
        res.json({
          ok: true,
          reply,
          provider: 'deepseek',
          providerLabel: 'DeepSeek',
          model,
          matchedArticleIds: matchedIds,
          suggestedRoute,
        });
      } catch (err) {
        res.status(502).json({
          ok: false,
          error: 'DeepSeek API request failed.',
          status: 502,
          provider: 'deepseek',
          providerLabel: 'DeepSeek',
          model,
          diagnostics: extractShortError(err),
        });
      }
      return;
    }

    if (requestedProvider === 'gemini') {
      const allowedGemini = new Set([
        'gemini-3.5-flash-lite',
        'gemini-helium',
        'gemini-4-hydrogen',
      ]);
      const model = (
        typeof body.model === 'string' && allowedGemini.has(body.model)
          ? body.model
          : 'gemini-3.5-flash-lite'
      ) as 'gemini-3.5-flash-lite' | 'gemini-helium' | 'gemini-4-hydrogen';
      const thinkingLevel = model === 'gemini-3.5-flash-lite' ? 'minimal' : 'low';

      if (!hasGeminiKey()) {
        res.status(503).json({
          ok: false,
          error: 'GEMINI_API_KEY is not configured in server environment variables.',
          status: 503,
          provider: 'gemini',
          providerLabel: 'Google Gemini',
          model,
          missingEnvVar: 'GEMINI_API_KEY',
          diagnostics: 'Add GEMINI_API_KEY in Vercel Project Settings > Environment Variables or AI Studio Secrets.',
        });
        return;
      }

      try {
        const ai = new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });
        const resp = await ai.interactions.create({
          model,
          system_instruction: systemInstruction,
          input: buildChatInput(userPrompt, body.history),
          generation_config: { thinking_level: thinkingLevel },
          store: false,
        });
        const reply = resp.output_text?.trim();
        if (!reply) {
          res.status(502).json({
            ok: false,
            error: 'Gemini returned an empty response.',
            status: 502,
            provider: 'gemini',
            providerLabel: 'Google Gemini',
            model,
            diagnostics: 'output_text was empty.',
          });
          return;
        }
        res.json({
          ok: true,
          reply,
          provider: 'gemini',
          providerLabel: 'Google Gemini',
          model,
          matchedArticleIds: matchedIds,
          suggestedRoute,
        });
      } catch (err) {
        res.status(502).json({
          ok: false,
          error: 'Gemini API request failed.',
          status: 502,
          provider: 'gemini',
          providerLabel: 'Google Gemini',
          model,
          diagnostics: extractShortError(err),
        });
      }
      return;
    }

    // Legacy fallback when no explicit provider is specified
    const result = await runMultiProviderChat(
      systemInstruction,
      userPrompt,
      body.history
    );
    if (!result.ok) {
      res.status(result.err.status).json(result.err);
      return;
    }

    res.json({
      ok: true,
      reply: result.data.reply,
      provider: result.data.provider,
      providerLabel: result.data.providerLabel,
      model: result.data.model,
      tier: result.data.tier,
      matchedArticleIds: matchedIds,
      suggestedRoute,
    });
  });

  // Interactive 8-Language Translation Game AI Endpoint
  app.post('/api/translate-game', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { text, sourceLang, targetLang } = req.body as {
      text?: string;
      sourceLang?: string;
      targetLang?: string;
    };

    if (!text?.trim() || !targetLang) {
      res.status(400).json({ error: 'Text and target language are required.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const sys = `You are an expert Algerian and international multilingual linguist for Madar Press.
Translate the supplied text accurately from ${langName(sourceLang)} into ${langName(targetLang)}.
Respect the exact target script (use Unicode Neo-Tifinagh when target is zgh_tifinagh, standard Amazigh Latin letters ɣ/ɛ/č/ǧ/ṣ/ṭ/ẓ when zgh_latin, Simplified Chinese when zh, idiomatic Arabic when ar, natural Turkish when tr).
Return JSON ONLY:
{"translatedText": "...", "phoneticHint": "...", "culturalNote": "..."}`;

      let raw = '{}';
      try {
        const fast = await ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          system_instruction: sys,
          input: text.trim(),
          generation_config: { thinking_level: 'minimal' },
          store: false,
        });
        raw = fast.output_text?.trim() || '{}';
      } catch {
        const backup = await ai.interactions.create({
          model: 'gemini-4-hydrogen',
          system_instruction: sys,
          input: text.trim(),
          generation_config: { thinking_level: 'low' },
          store: false,
        });
        raw = backup.output_text?.trim() || '{}';
      }

      const cleaned = raw.replace(/^```json\s*/i, '').replace(/\s*```$/i, '');
      const parsed = JSON.parse(cleaned) as {
        translatedText?: string;
        phoneticHint?: string;
        culturalNote?: string;
      };
      res.json({
        translatedText: parsed.translatedText || raw,
        phoneticHint: parsed.phoneticHint || '',
        culturalNote: parsed.culturalNote || '',
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Translation failed.';
      res.status(500).json({ error: msg });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Madar Press server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
