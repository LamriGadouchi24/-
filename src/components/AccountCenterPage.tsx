import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Bookmark,
  Camera,
  CheckCircle2,
  Clock,
  Download,
  FilePlus2,
  History,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MonitorSmartphone,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  UserPlus,
  UserX,
  X,
} from 'lucide-react';
import { ACCOUNT_COPY } from '../config/accountCopy';
import { AUTH_COPY, EditorialDeskId } from '../config/authCopy';
import { EXTENDED_UI } from '../config/extendedUi';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../config/i18n';
import { IDENTITY_AUTH_COPY } from '../config/identityCopy';
import { getLocalizedArticle } from '../data/articles';
import {
  ALGERIAN_WILAYAS,
  buildDisplayName,
  cleanUsernameInput,
  getInitials,
  suggestUsername,
  validateUsernameFormat,
} from '../lib/identity';
import {
  checkUsernameAvailability,
  deactivateOwnAccount,
  DEFAULT_USER_PREFERENCES,
  deleteOwnAccount,
  formatAlgerianE164,
  isSupabaseConfigured,
  isValidAlgerianMobile,
  saveProfileDetails,
  supabase,
  uploadUserAvatar,
} from '../lib/supabase';
import {
  Article,
  LanguageCode,
  ReadingComfortTheme,
  RoutePage,
  UserAccount,
  UserNotificationPreferences,
} from '../types/news';

type AccountTabId = 'profile' | 'activity' | 'security' | 'preferences' | 'privacy' | 'danger';

const DESK_IDS: EditorialDeskId[] = [
  'national',
  'cinema',
  'culture',
  'investigations',
  'economy',
  'sports',
];

interface AccountCenterPageProps {
  language: LanguageCode;
  user: UserAccount | null;
  articles: Article[];
  savedIds: string[];
  readProgress: Record<string, number>;
  fontScale: 'sm' | 'md' | 'lg';
  comfortTheme: ReadingComfortTheme;
  onChangeLanguage: (lang: LanguageCode) => void;
  onChangeFontScale: (scale: 'sm' | 'md' | 'lg') => void;
  onChangeComfortTheme: (theme: ReadingComfortTheme) => void;
  onToggleSave: (articleId: string) => void;
  onClearReadHistory: () => void;
  onUpdateUser: (updated: UserAccount) => void;
  onLogout: () => void;
  onLocalSignOut?: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onNavigate: (page: RoutePage) => void;
  onNotify: (msg: string) => void;
}

export function AccountCenterPage({
  language,
  user,
  articles,
  savedIds,
  readProgress,
  fontScale,
  comfortTheme,
  onChangeLanguage,
  onChangeFontScale,
  onChangeComfortTheme,
  onToggleSave,
  onClearReadHistory,
  onUpdateUser,
  onLogout,
  onLocalSignOut,
  onOpenAuth,
  onNavigate,
  onNotify,
}: AccountCenterPageProps) {
  const copy = ACCOUNT_COPY[language] || ACCOUNT_COPY.ar;
  const authCopy = AUTH_COPY[language] || AUTH_COPY.ar;
  const idCopy = IDENTITY_AUTH_COPY[language] || IDENTITY_AUTH_COPY.ar;
  const ext = EXTENDED_UI[language];
  const ui = UI_TRANSLATIONS[language];
  const isRtl = LANGUAGE_OPTIONS.find((o) => o.code === language)?.dir === 'rtl';

  const [activeTab, setActiveTab] = useState<AccountTabId>('profile');
  const [sectionFilter, setSectionFilter] = useState<string>('all');

  // Profile form state
  const [firstName, setFirstName] = useState(user?.firstName || user?.name.split(' ')[0] || '');
  const [middleName, setMiddleName] = useState(user?.middleName || '');
  const [lastName, setLastName] = useState(
    user?.lastName ||
      (user?.name && user.name.split(' ').length > 1
        ? user.name.split(' ').slice(1).join(' ')
        : '')
  );
  const [username, setUsername] = useState(user?.username || '');
  const [usernameStatus, setUsernameStatus] = useState<
    'idle' | 'checking' | 'available' | 'taken' | 'format_ok' | 'invalid'
  >('idle');
  const [usernameErrText, setUsernameErrText] = useState<string | null>(null);
  const [bio, setBio] = useState(user?.bio || '');
  const [wilaya, setWilaya] = useState(user?.wilaya || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [preferredLanguage, setPreferredLanguage] = useState<LanguageCode>(
    user?.preferredLanguage || language
  );
  const [deskInterest, setDeskInterest] = useState<string>(user?.deskInterest || 'national');
  const [affiliation, setAffiliation] = useState(user?.titleOrAffiliation || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [profileNotice, setProfileNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Security state
  const [newEmail, setNewEmail] = useState('');
  const [phoneInput, setPhoneInput] = useState(user?.phone || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityBusy, setSecurityBusy] = useState(false);
  const [securityNotice, setSecurityNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [mfaStatus, setMfaStatus] = useState<'unknown' | 'enabled' | 'not_enabled'>('unknown');

  // Preferences state
  const [prefs, setPrefs] = useState<UserNotificationPreferences>(
    user?.preferences || { ...DEFAULT_USER_PREFERENCES }
  );
  const [savingPrefs, setSavingPrefs] = useState(false);

  // Privacy state
  const [visibility, setVisibility] = useState<'public' | 'private'>(
    user?.profileVisibility || 'public'
  );
  const [savingPrivacy, setSavingPrivacy] = useState(false);

  // Danger Zone modals
  const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmInput, setDeleteConfirmInput] = useState('');
  const [dangerBusy, setDangerBusy] = useState(false);
  const [dangerNotice, setDangerNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );

  // Compute saved & history articles
  const savedArticles = useMemo(() => {
    const list = articles.filter((a) => savedIds.includes(a.id));
    if (sectionFilter === 'all') return list;
    return list.filter((a) => a.sectionId === sectionFilter);
  }, [articles, savedIds, sectionFilter]);

  const historyItems = useMemo(() => {
    return Object.entries(readProgress)
      .filter(([, pct]) => pct > 0)
      .map(([id, pct]) => ({
        article: articles.find((a) => a.id === id),
        pct,
      }))
      .filter((x): x is { article: Article; pct: number } => Boolean(x.article))
      .slice(0, 12);
  }, [articles, readProgress]);

  const savedSections = useMemo(() => {
    const set = new Set<string>();
    articles.filter((a) => savedIds.includes(a.id)).forEach((a) => set.add(a.sectionId));
    return Array.from(set);
  }, [articles, savedIds]);

  const authorArticlesStats = useMemo(() => {
    if (!user) return { drafts: 0, pending: 0, published: 0 };
    const mine = articles.filter(
      (a) =>
        a.ar.author.toLowerCase() === user.name.toLowerCase() ||
        (user.displayName && a.ar.author.toLowerCase() === user.displayName.toLowerCase())
    );
    return {
      drafts: mine.filter((a) => a.status === 'draft').length,
      pending: mine.filter((a) => a.status === 'under_review').length,
      published: mine.filter((a) => !a.status || a.status === 'published').length,
    };
  }, [articles, user]);

  // Password strength
  const passwordStrength = useMemo(() => {
    if (!newPassword) return 0;
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (/[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword)) score++;
    if (/\d/.test(newPassword)) score++;
    if (/[^A-Za-z0-9]/.test(newPassword)) score++;
    return Math.min(4, Math.max(1, score));
  }, [newPassword]);

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 flex items-center justify-center">
            <User className="w-7 h-7 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              {copy.signInPromptTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {copy.signInPromptBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{copy.signInBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>{copy.createAccountBtn}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const displayName = user.displayName || user.name;
  const isEditorOrAdmin = user.role === 'admin' || user.role === 'editor';
  const isContributorRole =
    user.role === 'contributor' || user.role === 'pending_contributor' || isEditorOrAdmin;
  const roleLabel =
    user.role === 'pending_contributor'
      ? authCopy.profileMenu.rolePending
      : ext.roleLabels[
          user.role === 'admin' || user.role === 'editor' || user.role === 'contributor'
            ? user.role
            : 'reader'
        ];
  const deskLabel =
    user.deskInterest && user.deskInterest in authCopy.desks
      ? authCopy.desks[user.deskInterest as EditorialDeskId]
      : '';
  const deleteMatchTarget = user.username ? `@${user.username}` : copy.danger.deleteWord;

  const verifyUsernameInput = async (raw: string) => {
    const cleaned = cleanUsernameInput(raw);
    setUsername(cleaned);
    if (!cleaned || cleaned === user.username) {
      setUsernameStatus('idle');
      setUsernameErrText(null);
      return;
    }
    const fmt = validateUsernameFormat(cleaned);
    if (!fmt.valid) {
      setUsernameStatus('invalid');
      setUsernameErrText(idCopy.usernameErrors[fmt.reason]);
      return;
    }
    setUsernameErrText(null);
    setUsernameStatus('checking');
    const res = await checkUsernameAvailability(fmt.normalized);
    if (!res.remoteChecked) {
      setUsernameStatus('format_ok');
    } else {
      setUsernameStatus(res.available ? 'available' : 'taken');
    }
  };

  const handleAutoUsername = () => {
    const suggested = suggestUsername({
      email: user.email,
      firstName,
      lastName,
      addSuffix: Boolean(username),
    });
    void verifyUsernameInput(suggested);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setProfileNotice(null);
    const res = await uploadUserAvatar(user.id, file);
    setUploadingAvatar(false);
    if (!res.ok || !res.url) {
      setProfileNotice({
        kind: 'err',
        text:
          res.error === 'INVALID_IMAGE_TYPE'
            ? copy.profile.avatarTypeErr
            : res.error === 'IMAGE_TOO_LARGE'
              ? copy.profile.avatarSizeErr
              : copy.profile.saveErr,
      });
      return;
    }
    setAvatarUrl(res.url);
    setProfileNotice({
      kind: 'ok',
      text: res.isLocalPreview ? copy.profile.avatarSavedLocal : copy.profile.avatarUploaded,
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileNotice(null);

    if (username && username !== user.username) {
      const fmt = validateUsernameFormat(username);
      if (!fmt.valid) {
        setUsernameStatus('invalid');
        setUsernameErrText(idCopy.usernameErrors[fmt.reason]);
        return;
      }
      if (usernameStatus === 'taken') return;
    }

    const computedName = buildDisplayName(firstName, middleName, lastName, user.name);
    setSavingProfile(true);
    const result = await saveProfileDetails({
      userId: user.id,
      email: user.email,
      firstName,
      middleName,
      lastName,
      displayName: computedName,
      username: username || undefined,
      bio,
      wilaya,
      avatarUrl: avatarUrl || undefined,
      preferredLanguage,
      deskInterest,
      affiliation,
    });
    setSavingProfile(false);

    if (!result.ok) {
      setProfileNotice({
        kind: 'err',
        text: result.error === 'USERNAME_TAKEN' ? idCopy.usernameTaken : copy.profile.saveErr,
      });
      return;
    }

    const nextUser: UserAccount = {
      ...user,
      name: computedName,
      displayName: computedName,
      firstName: firstName.trim() || undefined,
      middleName: middleName.trim() || undefined,
      lastName: lastName.trim() || undefined,
      username: username || undefined,
      bio,
      wilaya,
      avatarUrl: avatarUrl || undefined,
      preferredLanguage,
      deskInterest,
      titleOrAffiliation: affiliation,
    };
    onUpdateUser(nextUser);
    if (preferredLanguage !== language) {
      onChangeLanguage(preferredLanguage);
    }
    setUsernameStatus('idle');
    setProfileNotice({ kind: 'ok', text: copy.profile.savedOk });
    onNotify(copy.profile.savedOk);
  };

  const handleUpdateEmail = async () => {
    setSecurityNotice(null);
    if (!newEmail.trim() || !newEmail.includes('@')) return;
    if (!supabase || !isSupabaseConfigured) {
      setSecurityNotice({ kind: 'err', text: copy.security.supabaseRequiredNote });
      return;
    }
    setSecurityBusy(true);
    const { error } = await supabase.auth.updateUser({ email: newEmail.trim() });
    setSecurityBusy(false);
    if (error) {
      setSecurityNotice({ kind: 'err', text: error.message });
    } else {
      setNewEmail('');
      setSecurityNotice({ kind: 'ok', text: copy.security.emailUpdatedNotice });
    }
  };

  const handleUpdatePhone = async () => {
    setSecurityNotice(null);
    if (!isValidAlgerianMobile(phoneInput)) {
      setSecurityNotice({ kind: 'err', text: copy.security.phoneInvalidMsg });
      return;
    }
    const e164 = formatAlgerianE164(phoneInput);
    if (!e164) return;
    setSecurityBusy(true);
    const res = await saveProfileDetails({
      userId: user.id,
      email: user.email,
      phone: e164,
    });
    setSecurityBusy(false);
    if (!res.ok) {
      setSecurityNotice({ kind: 'err', text: res.error || copy.profile.saveErr });
      return;
    }
    onUpdateUser({ ...user, phone: e164 });
    setPhoneInput(e164);
    setSecurityNotice({ kind: 'ok', text: copy.security.phoneUpdatedNotice });
  };

  const handleUpdatePassword = async () => {
    setSecurityNotice(null);
    if (newPassword.length < 8) {
      setSecurityNotice({ kind: 'err', text: copy.security.passwordTooShort });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityNotice({ kind: 'err', text: copy.security.passwordMismatch });
      return;
    }
    if (!supabase || !isSupabaseConfigured) {
      setSecurityNotice({ kind: 'err', text: copy.security.supabaseRequiredNote });
      return;
    }
    setSecurityBusy(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setSecurityBusy(false);
    if (error) {
      setSecurityNotice({ kind: 'err', text: error.message });
    } else {
      setNewPassword('');
      setConfirmPassword('');
      setSecurityNotice({ kind: 'ok', text: copy.security.passwordUpdated });
    }
  };

  const handleSendPasswordReset = async () => {
    setSecurityNotice(null);
    if (!supabase || !isSupabaseConfigured || !user.email) {
      setSecurityNotice({ kind: 'err', text: copy.security.supabaseRequiredNote });
      return;
    }
    setSecurityBusy(true);
    try {
      window.sessionStorage.setItem('madar_expect_recovery', '1');
    } catch {
      // ignore storage errors
    }
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${window.location.origin}/?recovery=1`,
    });
    setSecurityBusy(false);
    if (error) {
      setSecurityNotice({ kind: 'err', text: error.message });
    } else {
      setSecurityNotice({ kind: 'ok', text: copy.security.resetSentNotice });
    }
  };

  const handleCheckMfa = async () => {
    if (!supabase || !isSupabaseConfigured) {
      setMfaStatus('not_enabled');
      return;
    }
    try {
      const { data } = await supabase.auth.mfa.listFactors();
      const verified = data?.totp?.some((f) => f.status === 'verified');
      setMfaStatus(verified ? 'enabled' : 'not_enabled');
    } catch {
      setMfaStatus('not_enabled');
    }
  };

  const handleSignOutAll = async () => {
    setSecurityBusy(true);
    if (supabase && isSupabaseConfigured) {
      await supabase.auth.signOut({ scope: 'global' }).catch(() => {});
    }
    setSecurityBusy(false);
    onNotify(copy.security.signedOutAllNotice);
    onLogout();
  };

  const handleSavePrefs = async () => {
    setSavingPrefs(true);
    await saveProfileDetails({
      userId: user.id,
      email: user.email,
      preferences: prefs,
    });
    setSavingPrefs(false);
    onUpdateUser({ ...user, preferences: prefs });
    onNotify(copy.preferences.savedOk);
  };

  const handleSavePrivacy = async () => {
    setSavingPrivacy(true);
    await saveProfileDetails({
      userId: user.id,
      email: user.email,
      profileVisibility: visibility,
    });
    setSavingPrivacy(false);
    onUpdateUser({ ...user, profileVisibility: visibility });
    onNotify(copy.privacy.privacySaved);
  };

  const handleExportJson = () => {
    const payload = {
      platform: 'Madar Press (مدار برس)',
      exportedAt: new Date().toISOString(),
      profile: {
        id: user.id,
        displayName,
        firstName: user.firstName,
        middleName: user.middleName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role: user.role,
        deskInterest: user.deskInterest,
        wilaya: user.wilaya,
        bio: user.bio,
        preferredLanguage: user.preferredLanguage || language,
        profileVisibility: visibility,
      },
      preferences: prefs,
      readingSettings: { fontScale, comfortTheme },
      savedArticleIds: savedIds,
      readingProgress: readProgress,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `madar-press-data-${user.username || 'account'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify(copy.privacy.exportedToast);
  };

  const handleDeactivateConfirm = async () => {
    setDangerBusy(true);
    setDangerNotice(null);
    const res = await deactivateOwnAccount();
    setDangerBusy(false);
    if (!res.ok) {
      setDangerNotice({ kind: 'err', text: res.error || copy.profile.saveErr });
      return;
    }
    setDeactivateModalOpen(false);
    onNotify(copy.danger.deactivatedNotice);
    onLogout();
  };

  const handleDeleteConfirm = async () => {
    const typed = deleteConfirmInput.trim();
    const validMatch =
      typed === deleteMatchTarget ||
      typed === user.username ||
      typed.toLowerCase() === 'delete' ||
      typed === 'حذف';
    if (!validMatch) return;

    setDangerBusy(true);
    setDangerNotice(null);
    const res = await deleteOwnAccount();
    setDangerBusy(false);

    if (!res.ok) {
      setDangerNotice({
        kind: 'err',
        text: `${copy.danger.deleteFailedHonest}${res.error ? ` (${res.error})` : ''}`,
      });
      return;
    }

    setDeleteModalOpen(false);
    setDeleteConfirmInput('');
    if (res.authUserDeleted) {
      if (supabase && isSupabaseConfigured) {
        await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
      }
      onNotify(copy.danger.deleteSuccess);
      if (onLocalSignOut) {
        onLocalSignOut();
      } else {
        onLogout();
      }
    } else {
      if (supabase && isSupabaseConfigured) {
        await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
      }
      setDangerNotice({ kind: 'ok', text: copy.danger.deleteRequestedHonest });
      onNotify(copy.danger.deleteRequestedHonest);
      if (onLocalSignOut) {
        onLocalSignOut();
      } else {
        onLogout();
      }
    }
  };

  const tabs: { id: AccountTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'profile', label: copy.tabs.profile, icon: User },
    { id: 'activity', label: copy.tabs.activity, icon: Bookmark },
    { id: 'security', label: copy.tabs.security, icon: Shield },
    { id: 'preferences', label: copy.tabs.preferences, icon: Bell },
    { id: 'privacy', label: copy.tabs.privacy, icon: Lock },
    { id: 'danger', label: copy.tabs.danger, icon: AlertTriangle },
  ];

  const deleteMatchValid = (() => {
    const typed = deleteConfirmInput.trim();
    return (
      typed === deleteMatchTarget ||
      (Boolean(user.username) && typed === user.username) ||
      typed.toLowerCase() === 'delete' ||
      typed === 'حذف'
    );
  })();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer"
        >
          {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          <span>{copy.backHome}</span>
        </button>
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          {copy.pageBadge}
        </span>
      </div>

      {/* Identity Header Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-sky-600 to-blue-800 text-white flex items-center justify-center font-black text-xl sm:text-2xl shrink-0 border-2 border-white dark:border-slate-800 shadow-md">
              {avatarUrl || user.avatarUrl ? (
                <img
                  src={avatarUrl || user.avatarUrl}
                  alt={displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{getInitials(displayName)}</span>
              )}
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white truncate">
                  {displayName}
                </h1>
                {user.verifiedAt && (
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400"
                    title={copy.verifiedLabel}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{copy.verifiedLabel}</span>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                {user.username && (
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200" dir="ltr">
                    @{user.username}
                  </span>
                )}
                {user.username && <span>•</span>}
                <span className="font-bold text-blue-700 dark:text-sky-400">
                  {roleLabel}
                  {deskLabel ? ` • ${deskLabel}` : ''}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate" dir="ltr">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('activity')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:border-sky-500 rounded-xl text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>{copy.shortcutSaved} ({savedIds.length})</span>
            </button>
            {isContributorRole && (
              <button
                type="button"
                onClick={() => onNavigate({ type: 'publish' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-500 rounded-xl text-white cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>{copy.shortcutContributor}</span>
              </button>
            )}
            {isEditorOrAdmin && (
              <button
                type="button"
                onClick={() => onNavigate({ type: 'studio' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-amber-600 hover:bg-amber-500 rounded-xl text-white cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>{copy.shortcutStudio}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main 6-tab Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs Rail */}
        <nav
          aria-label="Account sections"
          className="lg:col-span-1 flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            const isDanger = tab.id === 'danger';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-colors text-start cursor-pointer ${
                  active
                    ? isDanger
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-slate-900 dark:bg-sky-600 text-white shadow-sm'
                    : isDanger
                      ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Tab Content */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* TAB 1: PERSONAL PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {copy.profile.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {copy.profile.subtitle}
                </p>
              </div>

              {profileNotice && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold border ${
                    profileNotice.kind === 'ok'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                      : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                  }`}
                >
                  {profileNotice.text}
                </div>
              )}

              {/* Avatar uploader */}
              <div className="flex flex-wrap items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-black text-lg text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="w-full h-full object-cover" />
                  ) : (
                    <span>{getInitials(displayName)}</span>
                  )}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingAvatar}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-slate-900 dark:bg-slate-800 hover:bg-sky-600 text-white rounded-lg cursor-pointer"
                    >
                      {uploadingAvatar ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Camera className="w-3.5 h-3.5" />
                      )}
                      <span>{copy.profile.uploadAvatarBtn}</span>
                    </button>
                    {avatarUrl && (
                      <button
                        type="button"
                        onClick={() => setAvatarUrl('')}
                        className="px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg cursor-pointer"
                      >
                        {copy.profile.removeAvatarBtn}
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {copy.profile.avatarHint}
                  </p>
                </div>
              </div>

              {/* Structured Names */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.firstNameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={idCopy.firstNamePlaceholder}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.middleNameLabel}
                  </span>
                  <input
                    type="text"
                    value={middleName}
                    onChange={(e) => setMiddleName(e.target.value)}
                    placeholder={idCopy.middleNamePlaceholder}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.lastNameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={idCopy.lastNamePlaceholder}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  />
                </label>
              </div>

              {/* Username */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.usernameLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleAutoUsername}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{idCopy.usernameAutoBtn}</span>
                  </button>
                </div>
                <div className="relative" dir="ltr">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm">
                    @
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => void verifyUsernameInput(e.target.value)}
                    placeholder={idCopy.usernamePlaceholder}
                    className="w-full pl-8 pr-3 py-2 text-sm font-mono rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  />
                </div>
                {usernameStatus === 'checking' && (
                  <p className="text-[11px] text-slate-500">{idCopy.usernameChecking}</p>
                )}
                {usernameStatus === 'available' && (
                  <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    ✓ {idCopy.usernameAvailable}
                  </p>
                )}
                {usernameStatus === 'format_ok' && (
                  <p className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                    ✓ {idCopy.usernameFormatOk}
                  </p>
                )}
                {usernameStatus === 'taken' && (
                  <p className="text-[11px] font-bold text-red-600 dark:text-red-400">
                    {idCopy.usernameTaken}
                  </p>
                )}
                {usernameStatus === 'invalid' && usernameErrText && (
                  <p className="text-[11px] font-bold text-red-600 dark:text-red-400">
                    {usernameErrText}
                  </p>
                )}
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {copy.profile.cooldownNote}
                </p>
              </div>

              {/* Bio */}
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {copy.profile.bioLabel}
                </span>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={copy.profile.bioPlaceholder}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                />
              </label>

              {/* Wilaya, Language, Desk */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.profile.wilayaLabel}
                  </span>
                  <select
                    value={wilaya}
                    onChange={(e) => setWilaya(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  >
                    <option value="">{copy.profile.wilayaPlaceholder}</option>
                    {ALGERIAN_WILAYAS.map((w) => (
                      <option key={w.code} value={`${w.code} - ${w.ar}`}>
                        {w.code} — {language === 'ar' ? w.ar : `${w.latin} (${w.ar})`}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.profile.preferredLangLabel}
                  </span>
                  <select
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value as LanguageCode)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.profile.deskLabel}
                  </span>
                  <select
                    value={deskInterest}
                    onChange={(e) => setDeskInterest(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                  >
                    {DESK_IDS.map((id) => (
                      <option key={id} value={id}>
                        {authCopy.desks[id]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {copy.profile.affiliationLabel}
                </span>
                <input
                  type="text"
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  placeholder={copy.profile.affiliationPlaceholder}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:border-sky-600"
                />
              </label>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingProfile || usernameStatus === 'taken'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-sm font-bold rounded-xl cursor-pointer"
                >
                  {savingProfile && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{savingProfile ? copy.profile.savingBtn : copy.profile.saveBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: SAVED & ACTIVITY */}
          {activeTab === 'activity' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {copy.activity.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {copy.activity.subtitle}
                </p>
              </div>

              {isContributorRole && (
                <div className="p-4 rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50/50 dark:bg-sky-950/20 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">
                        {copy.activity.contributorTitle}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {copy.activity.contributorSubtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: isEditorOrAdmin ? 'studio' : 'publish' })
                      }
                      className="px-3 py-1.5 text-xs font-bold bg-sky-600 text-white rounded-lg cursor-pointer"
                    >
                      {isEditorOrAdmin ? copy.activity.openStudioBtn : copy.activity.openPublishBtn}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                      <p className="text-lg font-black text-slate-900 dark:text-white tabular-nums">
                        {authorArticlesStats.drafts}
                      </p>
                      <p className="text-[11px] font-bold text-slate-500">
                        {copy.activity.draftsLabel}
                      </p>
                    </div>
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                      <p className="text-lg font-black text-amber-600 tabular-nums">
                        {authorArticlesStats.pending}
                      </p>
                      <p className="text-[11px] font-bold text-slate-500">
                        {copy.activity.pendingLabel}
                      </p>
                    </div>
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                      <p className="text-lg font-black text-emerald-600 tabular-nums">
                        {authorArticlesStats.published}
                      </p>
                      <p className="text-[11px] font-bold text-slate-500">
                        {copy.activity.publishedLabel}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Saved Bookmarks */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-sky-600" />
                    <span>{copy.activity.savedTitle} ({savedIds.length})</span>
                  </h3>
                  {savedSections.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      <button
                        type="button"
                        onClick={() => setSectionFilter('all')}
                        className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer ${
                          sectionFilter === 'all'
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {copy.activity.filterAll}
                      </button>
                      {savedSections.map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => setSectionFilter(sec)}
                          className={`px-2.5 py-1 text-[11px] font-bold rounded-lg cursor-pointer ${
                            sectionFilter === sec
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {ui.sections[sec as keyof typeof ui.sections] || sec}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {savedArticles.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">{copy.activity.savedEmpty}</p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                    {savedArticles.map((art) => {
                      const loc = getLocalizedArticle(art, language);
                      return (
                        <div
                          key={art.id}
                          className="p-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                              {loc.title}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {ui.sections[art.sectionId]} • {art.publishedAt}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onNavigate({ type: 'article', articleId: art.id })}
                              className="px-2.5 py-1 text-xs font-bold bg-sky-600 text-white rounded-lg cursor-pointer"
                            >
                              {copy.activity.readArticle}
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleSave(art.id)}
                              className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                              title={copy.activity.removeBookmark}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Reading History */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <History className="w-4 h-4 text-emerald-600" />
                    <span>{copy.activity.historyTitle}</span>
                  </h3>
                  {historyItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onClearReadHistory();
                        onNotify(copy.activity.historyCleared);
                      }}
                      className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                    >
                      {copy.activity.clearHistoryBtn}
                    </button>
                  )}
                </div>
                {historyItems.length === 0 ? (
                  <p className="text-xs text-slate-500 py-2">{copy.activity.historyEmpty}</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {historyItems.map(({ article, pct }) => {
                      const loc = getLocalizedArticle(article, language);
                      return (
                        <button
                          key={article.id}
                          type="button"
                          onClick={() => onNavigate({ type: 'article', articleId: article.id })}
                          className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 text-start space-y-2 cursor-pointer"
                        >
                          <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                            {loc.title}
                          </p>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                              <span>{copy.activity.progressLabel}</span>
                              <span>{Math.min(100, Math.round(pct))}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full"
                                style={{ width: `${Math.min(100, Math.round(pct))}%` }}
                              />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SECURITY & SIGN-IN */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {copy.security.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {copy.security.subtitle}
                </p>
              </div>

              {securityNotice && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold border ${
                    securityNotice.kind === 'ok'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                      : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                  }`}
                >
                  {securityNotice.text}
                </div>
              )}

              {/* Connected providers */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {copy.security.providersTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-bold">
                      <Mail className="w-4 h-4 text-sky-600" />
                      {copy.security.providerEmail}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-600">
                      {user.email ? copy.security.connected : copy.security.notConnected}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-bold">
                      <Phone className="w-4 h-4 text-emerald-600" />
                      {copy.security.providerPhone}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {user.phone ? copy.security.connected : copy.security.notConnected}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-bold">
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                      {copy.security.providerGoogle}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {isSupabaseConfigured ? 'OAuth' : copy.security.notConnected}
                    </span>
                  </div>
                </div>
              </div>

              {/* Change Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {copy.security.changeEmailTitle}
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder={copy.security.newEmailPlaceholder}
                      dir="ltr"
                      className="flex-1 min-w-0 px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                    <button
                      type="button"
                      disabled={securityBusy}
                      onClick={() => void handleUpdateEmail()}
                      className="px-3 py-2 text-xs font-bold bg-slate-900 dark:bg-sky-600 text-white rounded-xl cursor-pointer shrink-0"
                    >
                      {copy.security.updateEmailBtn}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {copy.security.changePhoneTitle}
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder={copy.security.phonePlaceholder}
                      dir="ltr"
                      className="flex-1 min-w-0 px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                    />
                    <button
                      type="button"
                      disabled={securityBusy}
                      onClick={() => void handleUpdatePhone()}
                      className="px-3 py-2 text-xs font-bold bg-slate-900 dark:bg-sky-600 text-white rounded-xl cursor-pointer shrink-0"
                    >
                      {copy.security.updatePhoneBtn}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4 text-sky-600" />
                    <span>{copy.security.passwordTitle}</span>
                  </h3>
                  <button
                    type="button"
                    disabled={securityBusy}
                    onClick={() => void handleSendPasswordReset()}
                    className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    {copy.security.sendResetBtn}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={copy.security.newPasswordLabel}
                    className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={copy.security.confirmPasswordLabel}
                    className="px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                {newPassword && (
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1 flex-1 max-w-[180px]">
                      {[1, 2, 3, 4].map((lvl) => (
                        <div
                          key={lvl}
                          className={`h-1.5 flex-1 rounded-full ${
                            passwordStrength >= lvl
                              ? lvl <= 1
                                ? 'bg-red-500'
                                : lvl === 2
                                  ? 'bg-amber-500'
                                  : 'bg-emerald-500'
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">
                      {authCopy.strengthLabels[Math.max(0, passwordStrength - 1)]}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  disabled={securityBusy || !newPassword}
                  onClick={() => void handleUpdatePassword()}
                  className="px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white rounded-xl cursor-pointer"
                >
                  {copy.security.updatePasswordBtn}
                </button>
              </div>

              {/* 2FA / MFA Readiness */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1 max-w-lg">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{copy.security.mfaTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.security.mfaBody}
                  </p>
                  {mfaStatus !== 'unknown' && (
                    <p className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                      {mfaStatus === 'enabled'
                        ? copy.security.mfaEnabled
                        : copy.security.mfaNotEnabled}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => void handleCheckMfa()}
                  className="px-3.5 py-2 text-xs font-bold border border-slate-300 dark:border-slate-700 hover:border-sky-500 rounded-xl cursor-pointer"
                >
                  {copy.security.mfaCheckBtn}
                </button>
              </div>

              {/* Active Sessions */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <MonitorSmartphone className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  <span>{copy.security.sessionsTitle}</span>
                </h3>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800 dark:text-slate-200">
                      {copy.security.currentDeviceLabel}
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{copy.security.lastActiveLabel}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={securityBusy}
                    onClick={() => void handleSignOutAll()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{copy.security.signOutAllBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PREFERENCES & NOTIFICATIONS */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {copy.preferences.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {copy.preferences.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {copy.preferences.notificationsTitle}
                </h3>
                {(
                  [
                    ['breakingNews', copy.preferences.breakingNewsLabel, copy.preferences.breakingNewsHint],
                    ['weeklyDigest', copy.preferences.weeklyDigestLabel, copy.preferences.weeklyDigestHint],
                    ['contributorReplies', copy.preferences.contributorRepliesLabel, copy.preferences.contributorRepliesHint],
                    ['emailNotifications', copy.preferences.emailNotificationsLabel, copy.preferences.emailNotificationsHint],
                  ] as [keyof UserNotificationPreferences, string, string][]
                ).map(([key, title, hint]) => (
                  <label
                    key={key}
                    className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{hint}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={prefs[key]}
                      onChange={(e) =>
                        setPrefs((prev) => ({ ...prev, [key]: e.target.checked }))
                      }
                      className="w-4 h-4 accent-sky-600 cursor-pointer"
                    />
                  </label>
                ))}
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={savingPrefs}
                    onClick={() => void handleSavePrefs()}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white rounded-xl cursor-pointer"
                  >
                    {savingPrefs && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{copy.preferences.savePrefsBtn}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {copy.preferences.readingTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {copy.preferences.fontSizeLabel}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          ['sm', copy.preferences.fontSmall],
                          ['md', copy.preferences.fontMedium],
                          ['lg', copy.preferences.fontLarge],
                        ] as const
                      ).map(([sz, label]) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => onChangeFontScale(sz)}
                          className={`py-2 px-2 text-xs font-bold rounded-xl border cursor-pointer ${
                            fontScale === sz
                              ? 'bg-sky-600 text-white border-sky-600'
                              : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {copy.preferences.themeLabel}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          ['light', copy.preferences.themeLight],
                          ['sepia', copy.preferences.themeSepia],
                          ['dark', copy.preferences.themeDark],
                        ] as const
                      ).map(([th, label]) => (
                        <button
                          key={th}
                          type="button"
                          onClick={() => onChangeComfortTheme(th)}
                          className={`py-2 px-2 text-xs font-bold rounded-xl border cursor-pointer ${
                            comfortTheme === th
                              ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600'
                              : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PRIVACY & DATA */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {copy.privacy.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {copy.privacy.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {copy.privacy.visibilityTitle}
                </h3>
                {(
                  [
                    ['public', copy.privacy.publicLabel, copy.privacy.publicHint],
                    ['private', copy.privacy.privateLabel, copy.privacy.privateHint],
                  ] as const
                ).map(([val, label, hint]) => (
                  <label
                    key={val}
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${
                      visibility === val
                        ? 'border-sky-600 bg-sky-50/40 dark:bg-sky-950/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === val}
                      onChange={() => setVisibility(val)}
                      className="mt-0.5 accent-sky-600"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{hint}</p>
                    </div>
                  </label>
                ))}
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={savingPrivacy}
                    onClick={() => void handleSavePrivacy()}
                    className="px-4 py-2 text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white rounded-xl cursor-pointer"
                  >
                    {copy.privacy.savePrivacyBtn}
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-3">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Download className="w-4 h-4 text-sky-600" />
                  <span>{copy.privacy.exportTitle}</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {copy.privacy.exportBody}
                </p>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-slate-900 dark:bg-sky-600 text-white rounded-xl cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{copy.privacy.exportBtn}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 6: ACCOUNT MANAGEMENT (DANGER ZONE) */}
          {activeTab === 'danger' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-red-600 dark:text-red-400">
                  {copy.danger.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {copy.danger.subtitle}
                </p>
              </div>

              {dangerNotice && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold border ${
                    dangerNotice.kind === 'ok'
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                      : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                  }`}
                >
                  {dangerNotice.text}
                </div>
              )}

              <div className="p-5 rounded-xl border border-amber-300 dark:border-amber-800/80 bg-amber-50/40 dark:bg-amber-950/20 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 max-w-lg">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <UserX className="w-4 h-4 text-amber-600" />
                    <span>{copy.danger.deactivateTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {copy.danger.deactivateBody}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDeactivateModalOpen(true)}
                  className="px-4 py-2 text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white rounded-xl cursor-pointer shrink-0"
                >
                  {copy.danger.deactivateBtn}
                </button>
              </div>

              <div className="p-5 rounded-xl border border-red-300 dark:border-red-900 bg-red-50/40 dark:bg-red-950/20 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 max-w-lg">
                  <h3 className="text-sm font-black text-red-700 dark:text-red-400 flex items-center gap-2">
                    <Trash2 className="w-4 h-4" />
                    <span>{copy.danger.deleteTitle}</span>
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {copy.danger.deleteBody}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmInput('');
                    setDeleteModalOpen(true);
                  }}
                  className="px-4 py-2 text-xs font-bold bg-red-600 hover:bg-red-500 text-white rounded-xl cursor-pointer shrink-0"
                >
                  {copy.danger.deleteBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Double-Confirm Deactivate Modal */}
      {deactivateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {copy.danger.deactivateConfirmTitle}
              </h3>
              <button
                type="button"
                onClick={() => setDeactivateModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {copy.danger.deactivateConfirmBody}
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeactivateModalOpen(false)}
                className="px-4 py-2 text-xs font-bold border border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer"
              >
                {copy.danger.cancelBtn}
              </button>
              <button
                type="button"
                disabled={dangerBusy}
                onClick={() => void handleDeactivateConfirm()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white rounded-xl cursor-pointer"
              >
                {dangerBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{copy.danger.deactivateConfirmBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Double-Confirm Permanent Delete Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-red-300 dark:border-red-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-black text-red-600 dark:text-red-400">
                {copy.danger.deleteConfirmTitle}
              </h3>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {copy.danger.deleteConfirmBody(deleteMatchTarget)}
            </p>
            <input
              type="text"
              value={deleteConfirmInput}
              onChange={(e) => setDeleteConfirmInput(e.target.value)}
              placeholder={copy.danger.deleteInputPlaceholder(deleteMatchTarget)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-red-300 dark:border-red-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600"
            />
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 text-xs font-bold border border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer"
              >
                {copy.danger.cancelBtn}
              </button>
              <button
                type="button"
                disabled={dangerBusy || !deleteMatchValid}
                onClick={() => void handleDeleteConfirm()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white rounded-xl cursor-pointer"
              >
                {dangerBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{copy.danger.deleteConfirmBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
