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

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction: `You are a senior digital news editor at Madar Press (University of Constantine 3). Summarize the provided article strictly in ${targetLang} into 3 concise, factual, scannable bullet points applying web journalism standards (accuracy, clarity, brevity, objectivity). Use zero words from other languages. Return plain text bullets starting with "• ".`,
        input: `Title: ${title}\nSubheadline: ${subheadline ?? ''}\nBody:\n${bodyText}`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const summaryText = interaction.output_text?.trim();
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

  // AI Circular Assistant Chat (Conversational across all 8 languages)
  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    const { message, language, catalog, articlesCatalog, history } = req.body as {
      message?: string;
      language?: string;
      catalog?: { id: string; title: string; section: string; country: string; format: string }[];
      articlesCatalog?: { id: string; title: string; sectionId: string; countryName: string; format: string }[];
      history?: { role: 'user' | 'assistant'; text: string }[];
    };

    if (!message?.trim()) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const targetLang = langName(language);
      const list = catalog || (articlesCatalog || []).map((c) => ({
        id: c.id,
        title: c.title,
        section: c.sectionId,
        country: c.countryName,
        format: c.format,
      }));
      const catalogText = list
        .slice(0, 60)
        .map((c) => `[id:${c.id}] (${c.section} | ${c.format} | ${c.country}): ${c.title}`)
        .join('\n');

      const historyText = Array.isArray(history) && history.length > 0
        ? `Recent conversation:\n${history.slice(-6).map((h) => `${h.role}: ${h.text}`).join('\n')}\n\n`
        : '';

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction: `You are the official conversational AI Newsroom Assistant of "Madar Press" (مدار برس — founded December 17, 2026 at the University of Constantine 3, Faculty of Information, Communication and Audiovisual Sciences, Department of Print Journalism, Group 3 - Subgroup 1, prepared and supervised by student Lamri Gadouchi).
Rules:
1. Respond warmly, conversationally, and naturally to everyday greetings in any language (such as "صباح الخير", "مساء الخير", "أهلاً", "Good morning", "Azul", "Bonjour", "Günaydın", "你好", "Buenos días") AND answer journalism, Algerian heritage, economic, or site-navigation questions clearly and helpfully.
2. Always write your "reply" strictly in ${targetLang} with native grammar and spelling (or match the exact greeting language if clearly greeted in another script while keeping grammatical polish).
3. Recommend up to 3 relevant article IDs from the provided Madar Press catalog when relevant (do NOT force unrelated articles if the user only says a greeting, unless offering a polite brief suggestion).
4. Return JSON ONLY matching:
{"reply": "...", "matchedArticleIds": ["id1"], "suggestedRoute": "home|for_you|national|local|international|politics|economy|history|education|culture|amazigh_identity|women_affairs|religion_thought|society|sports|map|dossier|games|about|contact|advertising"}`,
        input: `${historyText}User message: ${message}\n\nMadar Press Catalog (${list.length} articles):\n${catalogText}`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const raw = interaction.output_text?.trim() || '';
      try {
        const cleaned = raw.replace(/^```json\s*/i, '').replace(/\s*```$/i, '');
        const parsed = JSON.parse(cleaned) as {
          reply?: string;
          matchedArticleIds?: string[];
          suggestedRoute?: string;
        };
        res.json({
          reply: parsed.reply || raw,
          matchedArticleIds: Array.isArray(parsed.matchedArticleIds)
            ? parsed.matchedArticleIds.slice(0, 4)
            : [],
          suggestedRoute: parsed.suggestedRoute || undefined,
        });
      } catch {
        res.json({ reply: raw, matchedArticleIds: [] });
      }
    } catch (err: unknown) {
      const messageText = err instanceof Error ? err.message : 'Assistant request failed.';
      res.status(500).json({ error: messageText });
    }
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

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        system_instruction: `You are an expert Algerian and international multilingual linguist for Madar Press.
Translate the supplied text accurately from ${langName(sourceLang)} into ${langName(targetLang)}.
Respect the exact target script (use Unicode Neo-Tifinagh when target is zgh_tifinagh, standard Amazigh Latin letters ɣ/ɛ/č/ǧ/ṣ/ṭ/ẓ when zgh_latin, Simplified Chinese when zh, idiomatic Arabic when ar, natural Turkish when tr).
Return JSON ONLY:
{"translatedText": "...", "phoneticHint": "...", "culturalNote": "..."}`,
        input: text.trim(),
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const raw = interaction.output_text?.trim() || '{}';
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
