import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { LanguageCode, UserAccount, UserRole } from '../types/news';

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
    m.includes('sms') &&
    (m.includes('provider') ||
      m.includes('unsupported') ||
      m.includes('disabled') ||
      m.includes('not enabled') ||
      m.includes('twilio') ||
      m.includes('phone provider'))
  ) || m.includes('phone logins are disabled') || m.includes('unsupported phone provider');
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

export function mapAuthError(
  rawMessage: string,
  lang: LanguageCode
): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isEs = lang === 'es';
  const isTr = lang === 'tr';
  const isZh = lang === 'zh';

  if (isInvalidCredentialsError(rawMessage)) {
    if (isAr) return 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق وإعادة المحاولة.';
    if (isFr) return 'E-mail ou mot de passe incorrect. Veuillez vérifier vos identifiants.';
    if (isEs) return 'Correo electrónico o contraseña incorrectos.';
    if (isTr) return 'E-posta veya parola hatalı. Lütfen kontrol edin.';
    if (isZh) return '邮箱或密码不正确，请核对后重试。';
    return 'Invalid email or password. Please check your credentials and try again.';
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

  if (rawMessage.toLowerCase().includes('already registered') || rawMessage.toLowerCase().includes('user already exists')) {
    if (isAr) return 'هذا البريد الإلكتروني مسجّل مسبقاً. يمكنك تسجيل الدخول أو استعادة كلمة المرور.';
    if (isFr) return 'Cet e-mail est déjà enregistré. Connectez-vous ou réinitialisez le mot de passe.';
    if (isEs) return 'Este correo ya está registrado. Inicia sesión o recupera tu contraseña.';
    if (isTr) return 'Bu e-posta zaten kayıtlı. Giriş yapabilir veya parolanızı sıfırlayabilirsiniz.';
    if (isZh) return '该邮箱已注册，请直接登录或找回密码。';
    return 'This email is already registered. Please sign in or reset your password.';
  }

  return rawMessage || (isAr ? 'حدث خطأ أثناء المصادقة. يرجى المحاولة مجدداً.' : 'Authentication error. Please try again.');
}

/**
 * Fetches or hydrates the authenticated user's safe UserAccount from `profiles`.
 * Never trusts client-side elevated roles (`admin`/`editor`).
 */
export async function fetchUserAccountFromSupabase(user: User): Promise<UserAccount> {
  const fallbackMeta = (user.user_metadata || {}) as Record<string, unknown>;
  const fallbackName =
    (typeof fallbackMeta.full_name === 'string' && fallbackMeta.full_name.trim()) ||
    (typeof fallbackMeta.name === 'string' && fallbackMeta.name.trim()) ||
    (user.email ? user.email.split('@')[0] : 'Reader');

  const requestedRole =
    fallbackMeta.requested_role === 'pending_contributor' ? 'pending_contributor' : 'reader';

  const fallbackAccount: UserAccount = {
    id: user.id,
    name: fallbackName,
    email: user.email || '',
    role: sanitizeUserRole(requestedRole),
    titleOrAffiliation:
      typeof fallbackMeta.affiliation === 'string' ? fallbackMeta.affiliation : '',
    phone: typeof fallbackMeta.phone === 'string' ? fallbackMeta.phone : undefined,
    deskInterest:
      typeof fallbackMeta.desk_interest === 'string'
        ? fallbackMeta.desk_interest
        : 'national',
    verifiedAt: user.email_confirmed_at || undefined,
  };

  if (!supabase) return fallbackAccount;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, full_name, phone, desk_interest, affiliation, role, verified_at')
      .eq('id', user.id)
      .maybeSingle();

    if (error || !data) {
      return fallbackAccount;
    }

    return {
      id: data.id,
      name: data.full_name || fallbackName,
      email: data.email || user.email || '',
      role: sanitizeUserRole(data.role),
      titleOrAffiliation: data.affiliation || '',
      phone: data.phone || fallbackAccount.phone,
      deskInterest: data.desk_interest || fallbackAccount.deskInterest,
      verifiedAt: data.verified_at || user.email_confirmed_at || undefined,
    };
  } catch {
    return fallbackAccount;
  }
}

export async function saveProfileDetails(params: {
  userId: string;
  email: string;
  fullName?: string;
  phone?: string | null;
  deskInterest?: string;
  affiliation?: string;
  requestedRole?: 'reader' | 'pending_contributor';
}): Promise<void> {
  if (!supabase) return;
  try {
    const { error } = await supabase.from('profiles').update({
      full_name: params.fullName,
      phone: params.phone ?? undefined,
      desk_interest: params.deskInterest,
      affiliation: params.affiliation,
    }).eq('id', params.userId);

    if (error) {
      // If the profile row does not exist yet (e.g. trigger wasn't run), insert with strictly safe role
      await supabase.from('profiles').upsert({
        id: params.userId,
        email: params.email,
        full_name: params.fullName || '',
        phone: params.phone ?? null,
        desk_interest: params.deskInterest || 'national',
        affiliation: params.affiliation || '',
        role: params.requestedRole === 'pending_contributor' ? 'pending_contributor' : 'reader',
      });
    }
  } catch {
    // Non-blocking profile sync fallback
  }
}
