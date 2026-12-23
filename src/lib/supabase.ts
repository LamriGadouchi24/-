import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import {
  LanguageCode,
  UserAccount,
  UserNotificationPreferences,
  UserRole,
} from '../types/news';
import { buildDisplayName, cleanUsernameInput, validateUsernameFormat } from './identity';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const rawAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

const hasValidConfig =
  rawUrl.length > 0 &&
  rawAnonKey.length > 0 &&
  /^https?:\/\//i.test(rawUrl) &&
  !rawUrl.includes('MY_SUPABASE') &&
  !rawAnonKey.includes('MY_SUPABASE');

export const isSupabaseConfigured: boolean = hasValidConfig;

export const supabase: SupabaseClient | null = hasValidConfig
  ? createClient(rawUrl, rawAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const DEFAULT_USER_PREFERENCES: UserNotificationPreferences = {
  breakingNews: true,
  weeklyDigest: true,
  contributorReplies: true,
  emailNotifications: true,
};

/**
 * Validates Algerian mobile local digits (9 digits starting with 5, 6, or 7).
 * Accepts optional leading 0 (e.g., 0551234567 -> 551234567) and ignores spaces/dashes.
 */
export function normalizeAlgerianMobileDigits(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.startsWith('213') && digits.length === 12) {
    return digits.slice(3);
  }
  if (digits.startsWith('0') && digits.length === 10) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidAlgerianMobile(input: string): boolean {
  const local = normalizeAlgerianMobileDigits(input);
  return /^[567]\d{8}$/.test(local);
}

export function formatAlgerianE164(input: string): string | null {
  const local = normalizeAlgerianMobileDigits(input);
  if (!/^[567]\d{8}$/.test(local)) return null;
  return `+213${local}`;
}

export function sanitizeUserRole(raw?: string | null): UserRole {
  switch (raw) {
    case 'admin':
    case 'editor':
    case 'contributor':
    case 'pending_contributor':
    case 'reader':
      return raw;
    default:
      return 'reader';
  }
}

export function isSmsProviderUnconfiguredError(message: string): boolean {
  const m = message.toLowerCase();
  return (
    (m.includes('sms') &&
      (m.includes('provider') ||
        m.includes('unsupported') ||
        m.includes('disabled') ||
        m.includes('not enabled') ||
        m.includes('twilio') ||
        m.includes('phone provider'))) ||
    m.includes('phone logins are disabled') ||
    m.includes('unsupported phone provider')
  );
}

export function isEmailUnverifiedError(message: string): boolean {
  const m = message.toLowerCase();
  return m.includes('email not confirmed') || m.includes('not verified');
}

export function isRateLimitError(message: string): boolean {
  const m = message.toLowerCase();
  return (
    m.includes('rate limit') ||
    m.includes('too many requests') ||
    m.includes('for security purposes') ||
    m.includes('over_email_send_rate_limit')
  );
}

export function isInvalidCredentialsError(message: string): boolean {
  const m = message.toLowerCase();
  return m.includes('invalid login credentials') || m.includes('invalid credentials');
}

export function isInvalidOtpError(message: string): boolean {
  const m = message.toLowerCase();
  return (
    m.includes('token has expired') ||
    m.includes('invalid otp') ||
    m.includes('otp_expired') ||
    m.includes('invalid token')
  );
}

export function mapAuthError(rawMessage: string, lang: LanguageCode): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const isTr = lang === 'tr';
  const isZh = lang === 'zh';

  if (isInvalidCredentialsError(rawMessage)) {
    if (isAr) return 'بيانات الدخول غير صحيحة. يرجى التحقق وإعادة المحاولة.';
    if (isFr) return 'Identifiants incorrects. Veuillez vérifier et réessayer.';
    if (isEs) return 'Credenciales incorrectas. Verifica e inténtalo de nuevo.';
    if (isTr) return 'Giriş bilgileri hatalı. Lütfen kontrol edip tekrar deneyin.';
    if (isZh) return '账号或密码不正确，请核对后重试。';
    return 'Invalid credentials. Please check your details and try again.';
  }

  if (isEmailUnverifiedError(rawMessage)) {
    if (isAr) return 'البريد الإلكتروني غير مفعّل بعد. يرجى إدخال رمز التحقق (OTP) المرسل إليك.';
    if (isFr) return 'E-mail non vérifié. Veuillez saisir le code OTP envoyé à votre boîte.';
    if (isEs) return 'Correo aún no verificado. Introduce el código OTP recibido.';
    if (isTr) return 'E-posta henüz doğrulanmadı. Lütfen gönderilen OTP kodunu girin.';
    if (isZh) return '邮箱尚未验证，请输入收到的 7 位 OTP 验证码。';
    return 'Your email address is not verified yet. Please enter the 7-digit OTP code sent to you.';
  }

  if (isRateLimitError(rawMessage)) {
    if (isAr) return 'تم تجاوز حد المحاولات المسموح به مؤقتاً. يرجى الانتظار دقيقة ثم المحاولة مجدداً.';
    if (isFr) return 'Trop de tentatives. Veuillez patienter une minute avant de réessayer.';
    if (isEs) return 'Demasiados intentos. Espera un minuto e inténtalo de nuevo.';
    if (isTr) return 'Çok fazla deneme yapıldı. Lütfen bir dakika bekleyip tekrar deneyin.';
    if (isZh) return '操作过于频繁，请等待一分钟后重试。';
    return 'Rate limit reached temporarily. Please wait a minute before trying again.';
  }

  if (isInvalidOtpError(rawMessage)) {
    if (isAr) return 'رمز التحقق غير صحيح أو منتهي الصلاحية. اطلب رمزاً جديداً وحاول مرة أخرى.';
    if (isFr) return 'Code OTP invalide ou expiré. Veuillez demander un nouveau code.';
    if (isEs) return 'Código OTP inválido o caducado. Solicita uno nuevo.';
    if (isTr) return 'OTP kodu geçersiz veya süresi dolmuş. Lütfen yeni kod isteyin.';
    if (isZh) return 'OTP 验证码无效或已过期，请重新获取。';
    return 'The verification code is invalid or expired. Request a new code and try again.';
  }

  if (
    rawMessage.toLowerCase().includes('already registered') ||
    rawMessage.toLowerCase().includes('user already exists')
  ) {
    if (isAr) return 'هذا البريد الإلكتروني مسجّل مسبقاً. يمكنك تسجيل الدخول أو استعادة كلمة المرور.';
    if (isFr) return 'Cet e-mail est déjà enregistré. Connectez-vous ou réinitialisez le mot de passe.';
    if (isEs) return 'Este correo ya está registrado. Inicia sesión o recupera tu contraseña.';
    if (isTr) return 'Bu e-posta zaten kayıtlı. Giriş yapabilir veya parolanızı sıfırlayabilirsiniz.';
    if (isZh) return '该邮箱已注册，请直接登录或找回密码。';
    return 'This email is already registered. Please sign in or reset your password.';
  }

  return (
    rawMessage ||
    (isAr
      ? 'حدث خطأ أثناء المصادقة. يرجى المحاولة مجدداً.'
      : 'Authentication error. Please try again.')
  );
}

/**
 * Checks username format + real-time uniqueness against public.profiles via safe RPC.
 * Returns { available: true | false, remoteChecked: boolean }.
 */
export async function checkUsernameAvailability(
  candidate: string
): Promise<{ available: boolean; remoteChecked: boolean }> {
  const fmt = validateUsernameFormat(candidate);
  if (!fmt.valid) return { available: false, remoteChecked: false };
  if (!supabase || !isSupabaseConfigured) {
    return { available: true, remoteChecked: false };
  }
  try {
    const { data, error } = await supabase.rpc('is_username_available', {
      candidate: fmt.normalized,
    });
    if (error || typeof data !== 'boolean') {
      return { available: true, remoteChecked: false };
    }
    return { available: data, remoteChecked: true };
  } catch {
    return { available: true, remoteChecked: false };
  }
}

/**
 * Resolves an Email, @username, or Algerian mobile (+213) login identifier into an email
 * so Supabase signInWithPassword works smoothly across all 3 identity formats.
 */
export async function resolveLoginEmail(rawIdentifier: string): Promise<string | null> {
  const trimmed = rawIdentifier.trim();
  if (!trimmed) return null;
  if (trimmed.includes('@') && !trimmed.startsWith('@')) {
    return trimmed.toLowerCase();
  }
  if (!supabase || !isSupabaseConfigured) return null;

  const formattedPhone = isValidAlgerianMobile(trimmed)
    ? formatAlgerianE164(trimmed)
    : null;
  const lookupKey = formattedPhone || cleanUsernameInput(trimmed);

  try {
    const { data, error } = await supabase.rpc('lookup_login_email', {
      p_identifier: lookupKey,
    });
    if (error || typeof data !== 'string' || !data.includes('@')) {
      return null;
    }
    return data.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Hydrates full UserAccount from `public.profiles`, keeping safe role clamping.
 */
export async function fetchUserAccountFromSupabase(user: User): Promise<UserAccount> {
  const meta = (user.user_metadata || {}) as Record<string, unknown>;
  const firstName = typeof meta.first_name === 'string' ? meta.first_name.trim() : '';
  const middleName = typeof meta.middle_name === 'string' ? meta.middle_name.trim() : '';
  const lastName = typeof meta.last_name === 'string' ? meta.last_name.trim() : '';
  const fallbackName = buildDisplayName(
    firstName,
    middleName,
    lastName,
    (typeof meta.display_name === 'string' && meta.display_name.trim()) ||
      (typeof meta.full_name === 'string' && meta.full_name.trim()) ||
      (typeof meta.name === 'string' && meta.name.trim()) ||
      (user.email ? user.email.split('@')[0] : 'Reader')
  );

  const requestedRole =
    meta.requested_role === 'pending_contributor' ? 'pending_contributor' : 'reader';

  const fallbackAccount: UserAccount = {
    id: user.id,
    name: fallbackName,
    displayName: fallbackName,
    firstName: firstName || undefined,
    middleName: middleName || undefined,
    lastName: lastName || undefined,
    username: typeof meta.username === 'string' ? cleanUsernameInput(meta.username) : undefined,
    email: user.email || '',
    role: sanitizeUserRole(requestedRole),
    titleOrAffiliation: typeof meta.affiliation === 'string' ? meta.affiliation : '',
    phone: typeof meta.phone === 'string' ? meta.phone : undefined,
    deskInterest: typeof meta.desk_interest === 'string' ? meta.desk_interest : 'national',
    bio: typeof meta.bio === 'string' ? meta.bio : '',
    wilaya: typeof meta.wilaya === 'string' ? meta.wilaya : '',
    avatarUrl:
      (typeof meta.avatar_url === 'string' && meta.avatar_url) ||
      (typeof meta.picture === 'string' && meta.picture) ||
      undefined,
    preferredLanguage: undefined,
    profileVisibility: 'public',
    preferences: { ...DEFAULT_USER_PREFERENCES },
    accountStatus: 'active',
    verifiedAt: user.email_confirmed_at || undefined,
  };

  if (!supabase) return fallbackAccount;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select(
        'id, email, first_name, middle_name, last_name, display_name, full_name, username, phone, desk_interest, affiliation, role, bio, wilaya, avatar_url, preferred_language, profile_visibility, preferences, account_status, deactivated_at, verified_at'
      )
      .eq('id', user.id)
      .maybeSingle();

    if (error || !data) {
      return fallbackAccount;
    }

    const computedName = buildDisplayName(
      data.first_name || fallbackAccount.firstName,
      data.middle_name || fallbackAccount.middleName,
      data.last_name || fallbackAccount.lastName,
      data.display_name || data.full_name || fallbackName
    );

    const prefsRaw = (data.preferences || {}) as Partial<UserNotificationPreferences>;

    return {
      id: data.id,
      name: computedName,
      displayName: computedName,
      firstName: data.first_name || fallbackAccount.firstName,
      middleName: data.middle_name || fallbackAccount.middleName,
      lastName: data.last_name || fallbackAccount.lastName,
      username: data.username || fallbackAccount.username,
      email: data.email || user.email || '',
      role: sanitizeUserRole(data.role),
      titleOrAffiliation: data.affiliation || '',
      phone: data.phone || fallbackAccount.phone,
      deskInterest: data.desk_interest || fallbackAccount.deskInterest,
      bio: data.bio || '',
      wilaya: data.wilaya || '',
      avatarUrl: data.avatar_url || fallbackAccount.avatarUrl,
      preferredLanguage: data.preferred_language as LanguageCode | undefined,
      profileVisibility: data.profile_visibility === 'private' ? 'private' : 'public',
      preferences: {
        breakingNews: prefsRaw.breakingNews ?? true,
        weeklyDigest: prefsRaw.weeklyDigest ?? true,
        contributorReplies: prefsRaw.contributorReplies ?? true,
        emailNotifications: prefsRaw.emailNotifications ?? true,
      },
      accountStatus:
        data.account_status === 'deactivated' || data.account_status === 'deletion_requested'
          ? data.account_status
          : 'active',
      deactivatedAt: data.deactivated_at || undefined,
      verifiedAt: data.verified_at || user.email_confirmed_at || undefined,
    };
  } catch {
    return fallbackAccount;
  }
}

export async function saveProfileDetails(params: {
  userId: string;
  email: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  displayName?: string;
  username?: string;
  phone?: string | null;
  deskInterest?: string;
  affiliation?: string;
  bio?: string;
  wilaya?: string;
  avatarUrl?: string;
  preferredLanguage?: LanguageCode;
  profileVisibility?: 'public' | 'private';
  preferences?: UserNotificationPreferences;
  requestedRole?: 'reader' | 'pending_contributor';
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: true };

  const computedDisplay = buildDisplayName(
    params.firstName,
    params.middleName,
    params.lastName,
    params.displayName
  );

  const patch: Record<string, unknown> = {};
  if (params.firstName !== undefined) patch.first_name = params.firstName.trim() || null;
  if (params.middleName !== undefined) patch.middle_name = params.middleName.trim() || null;
  if (params.lastName !== undefined) patch.last_name = params.lastName.trim() || null;
  if (computedDisplay) {
    patch.display_name = computedDisplay;
    patch.full_name = computedDisplay;
  }
  if (params.username !== undefined) {
    patch.username = params.username ? cleanUsernameInput(params.username) : null;
  }
  if (params.phone !== undefined) patch.phone = params.phone;
  if (params.deskInterest !== undefined) patch.desk_interest = params.deskInterest;
  if (params.affiliation !== undefined) patch.affiliation = params.affiliation;
  if (params.bio !== undefined) patch.bio = params.bio;
  if (params.wilaya !== undefined) patch.wilaya = params.wilaya;
  if (params.avatarUrl !== undefined) patch.avatar_url = params.avatarUrl;
  if (params.preferredLanguage !== undefined) patch.preferred_language = params.preferredLanguage;
  if (params.profileVisibility !== undefined) patch.profile_visibility = params.profileVisibility;
  if (params.preferences !== undefined) patch.preferences = params.preferences;

  try {
    const { error } = await supabase
      .from('profiles')
      .update(patch)
      .eq('id', params.userId);

    if (error) {
      if (error.message.toLowerCase().includes('unique')) {
        return { ok: false, error: 'USERNAME_TAKEN' };
      }
      // Fallback insert if profile row does not yet exist
      const { error: upsertErr } = await supabase.from('profiles').upsert({
        id: params.userId,
        email: params.email,
        ...patch,
        role: params.requestedRole === 'pending_contributor' ? 'pending_contributor' : 'reader',
      });
      if (upsertErr) return { ok: false, error: upsertErr.message };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Profile update failed',
    };
  }
}

export async function uploadUserAvatar(
  userId: string,
  file: File
): Promise<{ ok: boolean; url?: string; isLocalPreview?: boolean; error?: string }> {
  if (!file.type.startsWith('image/')) {
    return { ok: false, error: 'INVALID_IMAGE_TYPE' };
  }
  if (file.size > 2 * 1024 * 1024) {
    return { ok: false, error: 'IMAGE_TOO_LARGE' };
  }

  // Try real Supabase Storage bucket `avatars` when configured
  if (supabase && isSupabaseConfigured) {
    try {
      const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
      const path = `${userId}/avatar_${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from('avatars')
        .upload(path, file, { upsert: true, contentType: file.type });

      if (!uploadErr) {
        const { data } = supabase.storage.from('avatars').getPublicUrl(path);
        if (data?.publicUrl) {
          return { ok: true, url: data.publicUrl, isLocalPreview: false };
        }
      }
    } catch {
      // Fall through cleanly to local data URL preview
    }
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve({ ok: true, url: reader.result, isLocalPreview: true });
      } else {
        resolve({ ok: false, error: 'READ_FAILED' });
      }
    };
    reader.onerror = () => resolve({ ok: false, error: 'READ_FAILED' });
    reader.readAsDataURL(file);
  });
}

export async function deactivateOwnAccount(): Promise<{ ok: boolean; error?: string }> {
  if (!supabase || !isSupabaseConfigured) {
    return { ok: true };
  }
  try {
    const { error } = await supabase.rpc('deactivate_own_account');
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Deactivation failed' };
  }
}

export async function reactivateOwnAccount(): Promise<{ ok: boolean }> {
  if (!supabase || !isSupabaseConfigured) return { ok: true };
  try {
    const { error } = await supabase.rpc('reactivate_own_account');
    return { ok: !error };
  } catch {
    return { ok: false };
  }
}

export async function deleteOwnAccount(): Promise<{
  ok: boolean;
  deleted: boolean;
  authUserDeleted: boolean;
  status: 'deleted' | 'deletion_requested' | 'error';
  error?: string;
}> {
  if (!supabase || !isSupabaseConfigured) {
    return {
      ok: false,
      deleted: false,
      authUserDeleted: false,
      status: 'error',
      error: 'SUPABASE_NOT_CONFIGURED',
    };
  }
  try {
    const { data, error } = await supabase.rpc('delete_user_account');
    if (error) {
      return {
        ok: false,
        deleted: false,
        authUserDeleted: false,
        status: 'error',
        error: error.message,
      };
    }
    const payload = (data || {}) as {
      deleted?: boolean;
      auth_user_deleted?: boolean;
      status?: string;
    };
    const authUserDeleted =
      typeof payload.auth_user_deleted === 'boolean'
        ? payload.auth_user_deleted
        : Boolean(payload.deleted);
    if (authUserDeleted) {
      return { ok: true, deleted: true, authUserDeleted: true, status: 'deleted' };
    }
    return {
      ok: true,
      deleted: false,
      authUserDeleted: false,
      status: 'deletion_requested',
    };
  } catch (err) {
    return {
      ok: false,
      deleted: false,
      authUserDeleted: false,
      status: 'error',
      error: err instanceof Error ? err.message : 'Delete failed',
    };
  }
}
