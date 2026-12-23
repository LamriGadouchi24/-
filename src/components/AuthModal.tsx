import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  AtSign,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Feather,
  Loader2,
  MailCheck,
  Phone,
  ShieldCheck,
  Wand2,
  X,
  XCircle,
} from 'lucide-react';
import { AUTH_COPY, EditorialDeskId } from '../config/authCopy';
import { IDENTITY_AUTH_COPY, PASSWORD_RECOVERY_COPY } from '../config/identityCopy';
import { SITE_CONFIG } from '../config/site';
import {
  buildDisplayName,
  cleanUsernameInput,
  suggestUsername,
  validateUsernameFormat,
} from '../lib/identity';
import {
  checkUsernameAvailability,
  fetchUserAccountFromSupabase,
  formatAlgerianE164,
  isEmailUnverifiedError,
  isSmsProviderUnconfiguredError,
  isSupabaseConfigured,
  isValidAlgerianMobile,
  mapAuthError,
  normalizeAlgerianMobileDigits,
  reactivateOwnAccount,
  resolveLoginEmail,
  saveProfileDetails,
  supabase,
} from '../lib/supabase';
import { LanguageCode, UserAccount } from '../types/news';
import { HumanVerificationWidget } from './HumanVerificationWidget';
import { LogoMark } from './LogoMark';

type AuthViewMode = 'login' | 'register' | 'verify_otp' | 'forgot' | 'recovery';
type OtpChannel = 'email' | 'sms';

interface AuthModalProps {
  open: boolean;
  initialMode?: 'login' | 'register' | 'recovery';
  onClose: () => void;
  onRecoveryComplete?: () => void;
  language: LanguageCode;
  onAuthenticated: (user: UserAccount, token: string) => void;
  onNotify?: (msg: string) => void;
}

const EDITORIAL_DESK_IDS: EditorialDeskId[] = [
  'national',
  'cinema',
  'culture',
  'investigations',
  'economy',
  'sports',
];

function evaluatePasswordStrength(pw: string): 0 | 1 | 2 | 3 {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;
  if (pw.length < 6) return 0;
  return Math.min(3, Math.max(0, score)) as 0 | 1 | 2 | 3;
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function AuthModal({
  open,
  initialMode = 'login',
  onClose,
  onRecoveryComplete,
  language,
  onAuthenticated,
  onNotify,
}: AuthModalProps) {
  const copy = AUTH_COPY[language] || AUTH_COPY.ar;
  const idCopy = IDENTITY_AUTH_COPY[language] || IDENTITY_AUTH_COPY.ar;
  const recCopy = PASSWORD_RECOVERY_COPY[language] || PASSWORD_RECOVERY_COPY.ar;
  const isRtl = language === 'ar';

  const [mode, setMode] = useState<AuthViewMode>(initialMode);
  const [highlightIndex, setHighlightIndex] = useState(0);

  // Structured Name & Global Username
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState<
    'idle' | 'checking' | 'available' | 'taken' | 'valid_local' | 'invalid'
  >('idle');
  const [usernameErrorKey, setUsernameErrorKey] = useState<
    keyof typeof idCopy.usernameErrors | null
  >(null);

  // Multi-identity Login & Email/Password
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Algerian +213 mobile & optional SMS OTP
  const [phoneLocal, setPhoneLocal] = useState('');
  const [useSmsOtp, setUseSmsOtp] = useState(false);
  const [smsNotice, setSmsNotice] = useState('');

  // Onboarding
  const [deskInterest, setDeskInterest] = useState<EditorialDeskId>('national');
  const [requestedRole, setRequestedRole] = useState<'reader' | 'pending_contributor'>('reader');
  const [affiliation, setAffiliation] = useState('');

  // Human Verification (Turnstile / reCAPTCHA / accessible fallback)
  const [humanVerified, setHumanVerified] = useState(false);
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  // OTP state (7 discrete inputs)
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '', '']);
  const [otpChannel, setOtpChannel] = useState<OtpChannel>('email');
  const [otpTarget, setOtpTarget] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Feedback
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);

  const passwordScore = useMemo(() => evaluatePasswordStrength(password), [password]);
  const strengthBarColors = ['bg-red-500', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-500'];

  const handleHumanChange = useCallback((verified: boolean) => {
    setHumanVerified(verified);
  }, []);

  // Sync mode when modal opens
  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
      setInfoMsg('');
      setSmsNotice('');
      setConfirmNewPassword('');
      setHumanVerified(false);
      setCaptchaResetKey((k) => k + 1);
    }
  }, [open, initialMode]);

  // Rotate left-panel highlights smoothly
  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % copy.highlights.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [open, copy.highlights.length]);

  // 60-second cooldown timer for OTP resend
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = window.setTimeout(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [resendCooldown]);

  // Focus first OTP input when entering verify_otp view
  useEffect(() => {
    if (open && mode === 'verify_otp') {
      window.setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 60);
    }
  }, [open, mode]);

  // Auto-suggest username from email prefix or name until user edits manually
  useEffect(() => {
    if (mode !== 'register' || usernameTouched) return;
    if (email.includes('@') || (firstName.trim() && lastName.trim())) {
      const next = suggestUsername({ email, firstName, lastName });
      setUsername(next);
    }
  }, [email, firstName, lastName, usernameTouched, mode]);

  // Live username format validation + uniqueness check (debounced 320ms)
  useEffect(() => {
    if (mode !== 'register') return;
    if (!username.trim()) {
      setUsernameStatus('idle');
      setUsernameErrorKey(null);
      return;
    }

    const fmt = validateUsernameFormat(username);
    if (!fmt.valid) {
      setUsernameStatus('invalid');
      setUsernameErrorKey(fmt.reason);
      return;
    }

    setUsernameErrorKey(null);
    setUsernameStatus('checking');
    let active = true;
    const timer = window.setTimeout(async () => {
      const res = await checkUsernameAvailability(fmt.normalized);
      if (!active) return;
      if (!res.remoteChecked) {
        setUsernameStatus('valid_local');
      } else {
        setUsernameStatus(res.available ? 'available' : 'taken');
      }
    }, 320);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [username, mode]);

  if (!open) return null;

  const clearFeedback = () => {
    setError('');
    setInfoMsg('');
    setSmsNotice('');
  };

  const switchMode = (next: AuthViewMode) => {
    clearFeedback();
    setMode(next);
    if (next === 'register' || next === 'forgot') {
      setHumanVerified(false);
      setCaptchaResetKey((k) => k + 1);
    }
  };

  const handleAutoGenerateUsername = () => {
    setUsernameTouched(true);
    const next = suggestUsername({
      email,
      firstName,
      lastName,
      addSuffix: true,
    });
    setUsername(next);
  };

  const handleGoogleSignIn = async () => {
    clearFeedback();
    if (!supabase || !isSupabaseConfigured) {
      setError(copy.supabaseMissingBody);
      return;
    }
    setOauthLoading(true);
    try {
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (oauthErr) {
        setError(mapAuthError(oauthErr.message, language));
      }
    } catch {
      setError(mapAuthError('Google sign-in network error', language));
    } finally {
      setOauthLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    if (!supabase || !isSupabaseConfigured) {
      setError(copy.supabaseMissingBody);
      return;
    }

    setLoading(true);
    try {
      const resolvedEmail = await resolveLoginEmail(loginIdentifier);
      if (!resolvedEmail) {
        setError(idCopy.loginIdentifierNotFound);
        return;
      }

      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email: resolvedEmail,
        password,
      });

      if (signInErr) {
        if (isEmailUnverifiedError(signInErr.message)) {
          setEmail(resolvedEmail);
          setOtpChannel('email');
          setOtpTarget(resolvedEmail);
          setOtpDigits(['', '', '', '', '', '', '']);
          setMode('verify_otp');
          setInfoMsg(mapAuthError(signInErr.message, language));
          setResendCooldown(0);
        } else {
          setError(mapAuthError(signInErr.message, language));
        }
        return;
      }

      if (data.user && data.session) {
        let account = await fetchUserAccountFromSupabase(data.user);
        if (account.accountStatus === 'deactivated') {
          await reactivateOwnAccount();
          account = { ...account, accountStatus: 'active', deactivatedAt: undefined };
          onNotify?.(idCopy.reactivatedNotice);
        } else {
          onNotify?.(copy.signedInToast);
        }
        onAuthenticated(account, data.session.access_token);
        onClose();
      }
    } catch {
      setError(mapAuthError('Network error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();

    // Validate username strictly
    const fmt = validateUsernameFormat(username);
    if (!fmt.valid) {
      setError(idCopy.usernameErrors[fmt.reason]);
      return;
    }
    if (usernameStatus === 'taken') {
      setError(idCopy.usernameTaken);
      return;
    }

    // Validate human verification check
    if (!humanVerified) {
      setError(idCopy.humanVerifyRequired);
      return;
    }

    // Validate optional Algerian mobile number if entered or SMS OTP toggled
    const cleanedPhoneDigits = normalizeAlgerianMobileDigits(phoneLocal);
    let formattedPhone: string | null = null;
    if (cleanedPhoneDigits.length > 0 || useSmsOtp) {
      if (!isValidAlgerianMobile(phoneLocal)) {
        setError(copy.phoneInvalidMsg);
        return;
      }
      formattedPhone = formatAlgerianE164(phoneLocal);
    }

    if (!supabase || !isSupabaseConfigured) {
      setError(copy.supabaseMissingBody);
      return;
    }

    const displayName = buildDisplayName(firstName, middleName, lastName, fmt.normalized);

    setLoading(true);
    try {
      // Optional SMS OTP attempt when user explicitly toggles SMS verification
      if (useSmsOtp && formattedPhone) {
        const { error: smsErr } = await supabase.auth.signInWithOtp({
          phone: formattedPhone,
        });
        if (smsErr) {
          if (isSmsProviderUnconfiguredError(smsErr.message)) {
            setSmsNotice(copy.smsFallbackNotice);
            setUseSmsOtp(false);
          } else {
            setError(mapAuthError(smsErr.message, language));
            return;
          }
        } else {
          setOtpChannel('sms');
          setOtpTarget(formattedPhone);
          setOtpDigits(['', '', '', '', '', '', '']);
          setResendCooldown(60);
          setInfoMsg(copy.otpSentBanner(formattedPhone));
          setMode('verify_otp');
          return;
        }
      }

      const { data, error: signUpErr } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: {
            first_name: firstName.trim(),
            middle_name: middleName.trim(),
            last_name: lastName.trim(),
            display_name: displayName,
            full_name: displayName,
            username: fmt.normalized,
            phone: formattedPhone || undefined,
            desk_interest: deskInterest,
            requested_role: requestedRole, // Strictly 'reader' or 'pending_contributor'
            affiliation: affiliation.trim(),
          },
        },
      });

      if (signUpErr) {
        setError(mapAuthError(signUpErr.message, language));
        return;
      }

      if (data.session && data.user) {
        await saveProfileDetails({
          userId: data.user.id,
          email: data.user.email || email.trim(),
          firstName: firstName.trim(),
          middleName: middleName.trim(),
          lastName: lastName.trim(),
          displayName,
          username: fmt.normalized,
          phone: formattedPhone,
          deskInterest,
          affiliation: affiliation.trim(),
          requestedRole,
        });
        const account = await fetchUserAccountFromSupabase(data.user);
        onAuthenticated(account, data.session.access_token);
        onNotify?.(copy.verifiedToast);
        onClose();
        return;
      }

      setOtpChannel('email');
      setOtpTarget(email.trim());
      setOtpDigits(['', '', '', '', '', '', '']);
      setResendCooldown(60);
      setInfoMsg(copy.otpSentBanner(email.trim()));
      setMode('verify_otp');
    } catch {
      setError(mapAuthError('Network error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Support pasting full 7-digit code in any box
    if (clean.length > 1) {
      const slice = clean.slice(0, 7).split('');
      setOtpDigits((prev) => {
        const next = [...prev];
        for (let i = 0; i < 7; i++) {
          next[i] = slice[i] || '';
        }
        return next;
      });
      const focusIdx = Math.min(6, slice.length - 1);
      otpRefs.current[focusIdx]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = clean[0];
      return next;
    });
    if (index < 6) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 6) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 7);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtpDigits(next);
    otpRefs.current[Math.min(6, pasted.length - 1)]?.focus();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    const token = otpDigits.join('');
    if (token.length !== 7) {
      setError(copy.otpIncompleteError);
      return;
    }
    if (!supabase || !isSupabaseConfigured) {
      setError(copy.supabaseMissingBody);
      return;
    }

    setLoading(true);
    try {
      const verifyPayload =
        otpChannel === 'sms'
          ? { phone: otpTarget, token, type: 'sms' as const }
          : { email: otpTarget, token, type: 'signup' as const };

      const { data, error: verifyErr } = await supabase.auth.verifyOtp(verifyPayload);
      if (verifyErr) {
        setError(mapAuthError(verifyErr.message, language));
        return;
      }

      if (data.user && data.session) {
        const formattedPhone = isValidAlgerianMobile(phoneLocal)
          ? formatAlgerianE164(phoneLocal)
          : null;
        const fmt = validateUsernameFormat(username);
        const displayName = buildDisplayName(firstName, middleName, lastName);
        await saveProfileDetails({
          userId: data.user.id,
          email: data.user.email || email.trim(),
          firstName: firstName.trim() || undefined,
          middleName: middleName.trim() || undefined,
          lastName: lastName.trim() || undefined,
          displayName: displayName || undefined,
          username: fmt.valid ? fmt.normalized : undefined,
          phone: formattedPhone,
          deskInterest,
          affiliation: affiliation.trim() || undefined,
          requestedRole,
        });
        const account = await fetchUserAccountFromSupabase(data.user);
        onAuthenticated(account, data.session.access_token);
        onNotify?.(copy.verifiedToast);
        onClose();
      }
    } catch {
      setError(mapAuthError('Network error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || !supabase || !isSupabaseConfigured) return;
    clearFeedback();
    setLoading(true);
    try {
      if (otpChannel === 'sms') {
        const { error: smsErr } = await supabase.auth.signInWithOtp({ phone: otpTarget });
        if (smsErr) {
          if (isSmsProviderUnconfiguredError(smsErr.message)) {
            setSmsNotice(copy.smsFallbackNotice);
            setOtpChannel('email');
            setOtpTarget(email.trim());
          } else {
            setError(mapAuthError(smsErr.message, language));
          }
          return;
        }
      } else {
        const { error: resendErr } = await supabase.auth.resend({
          type: 'signup',
          email: otpTarget,
          options: { emailRedirectTo: window.location.origin },
        });
        if (resendErr) {
          setError(mapAuthError(resendErr.message, language));
          return;
        }
      }
      setResendCooldown(60);
      setInfoMsg(copy.otpSentBanner(otpTarget));
    } catch {
      setError(mapAuthError('Network error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    if (!humanVerified) {
      setError(idCopy.humanVerifyRequired);
      return;
    }
    if (!supabase || !isSupabaseConfigured) {
      setError(copy.supabaseMissingBody);
      return;
    }
    setLoading(true);
    try {
      try {
        window.sessionStorage.setItem('madar_expect_recovery', '1');
      } catch {
        // ignore storage errors
      }
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/?recovery=1`,
      });
      if (resetErr) {
        setError(mapAuthError(resetErr.message, language));
        return;
      }
      setInfoMsg(copy.resetSentBanner);
    } catch {
      setError(mapAuthError('Network error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleSetNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    clearFeedback();
    if (password.length < 8) {
      setError(recCopy.tooShortError);
      return;
    }
    if (password !== confirmNewPassword) {
      setError(recCopy.mismatchError);
      return;
    }
    if (!supabase || !isSupabaseConfigured) {
      setError(copy.supabaseMissingBody);
      return;
    }
    setLoading(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        setError(recCopy.noSessionError);
        return;
      }
      const { error: updateErr } = await supabase.auth.updateUser({ password });
      if (updateErr) {
        setError(mapAuthError(updateErr.message, language));
        return;
      }
      setPassword('');
      setConfirmNewPassword('');
      onNotify?.(recCopy.successToast);
      if (onRecoveryComplete) {
        onRecoveryComplete();
      } else {
        onClose();
      }
    } catch {
      setError(mapAuthError('Network error', language));
    } finally {
      setLoading(false);
    }
  };

  const activeHighlight = copy.highlights[highlightIndex] || copy.highlights[0];
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-md p-0 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={
        mode === 'recovery'
          ? recCopy.heading
          : mode === 'login'
            ? copy.headingSignIn
            : copy.headingRegister
      }
      onClick={(e) => {
        if (e.target === e.currentTarget && mode !== 'recovery') onClose();
      }}
    >
      <div className="relative w-full sm:max-w-4xl lg:max-w-5xl max-h-[96vh] sm:max-h-[92vh] overflow-y-auto sm:overflow-hidden rounded-t-2xl sm:rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 auth-panel-enter">
        {/* Close Button (hidden during active password recovery until updated) */}
        {mode !== 'recovery' && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3.5 end-3.5 z-20 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Left Editorial Newsroom Visual Panel */}
        <aside className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 bg-slate-950 text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(2,132,199,0.28),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(16,185,129,0.16),transparent_50%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.15)_1px,transparent_1px)] bg-[size:28px_28px]"
          />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-sky-300 tracking-wide">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>{copy.livePulseLabel}</span>
            </div>

            <div className="rounded-xl bg-white/5 backdrop-blur-md border border-white/10 p-5 space-y-3">
              <LogoMark variant="footer" language={language} />
              <p className="text-xs text-slate-300 leading-relaxed">
                {copy.modalBadge}
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-5 my-8">
            <div className="min-h-[108px] space-y-2 transition-opacity duration-300">
              <h3 className="text-xl font-bold leading-snug text-white text-balance">
                {activeHighlight.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeHighlight.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Highlights">
              {copy.highlights.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={highlightIndex === idx}
                  onClick={() => setHighlightIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    highlightIndex === idx ? 'w-7 bg-sky-400' : 'w-2 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={SITE_CONFIG.emblems.flag}
                alt="Algeria Flag"
                referrerPolicy="no-referrer"
                className="w-7 h-5 object-cover rounded-[2px] border border-white/20"
              />
              <span
                dir="ltr"
                style={{ transform: 'none', unicodeBidi: 'isolate' }}
                className="w-7 h-6 rounded-[2px] bg-white/10 border border-sky-400/40 text-sky-300 text-sm font-bold flex items-center justify-center leading-none"
                title="Yaz — Amazigh Heritage"
              >
                ⵣ
              </span>
            </div>
            <span className="text-[11px] text-slate-400 text-end leading-snug">
              {copy.emblemCaption}
            </span>
          </div>
        </aside>

        {/* Right Interactive Auth Panel */}
        <div className="lg:col-span-7 flex flex-col max-h-[94vh] sm:max-h-[92vh] overflow-y-auto p-6 sm:p-8 lg:p-9 space-y-5">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center justify-between pe-10 pb-3 border-b border-slate-100 dark:border-slate-800">
            <LogoMark variant="header" language={language} />
            <span
              dir="ltr"
              style={{ transform: 'none', unicodeBidi: 'isolate' }}
              className="px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs font-bold"
            >
              ⵣ
            </span>
          </div>

          {!isSupabaseConfigured && (
            <div className="rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">{copy.supabaseMissingTitle}</p>
                <p className="leading-relaxed opacity-90">{copy.supabaseMissingBody}</p>
              </div>
            </div>
          )}

          {(mode === 'login' || mode === 'register') && (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-sm">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2 px-3 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white dark:bg-slate-800 text-blue-800 dark:text-sky-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {copy.tabSignIn}
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`py-2 px-3 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white dark:bg-slate-800 text-blue-800 dark:text-sky-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {copy.tabRegister}
              </button>
            </div>
          )}

          <div className="space-y-1.5 pe-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug text-balance">
              {mode === 'recovery'
                ? recCopy.heading
                : mode === 'login'
                  ? copy.headingSignIn
                  : mode === 'register'
                    ? copy.headingRegister
                    : mode === 'verify_otp'
                      ? copy.headingOtp
                      : copy.headingForgot}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {mode === 'recovery'
                ? recCopy.subtitle
                : mode === 'login'
                  ? copy.subSignIn
                  : mode === 'register'
                    ? copy.subRegister
                    : mode === 'verify_otp'
                      ? copy.subOtp
                      : copy.subForgot}
            </p>
          </div>

          {infoMsg && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{infoMsg}</span>
            </div>
          )}

          {smsNotice && (
            <div className="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50 dark:bg-sky-950/40 p-3 text-xs text-sky-900 dark:text-sky-200 flex items-start gap-2">
              <Phone className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{smsNotice}</span>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 dark:border-red-800/70 bg-red-50 dark:bg-red-950/40 p-3 text-xs text-red-800 dark:text-red-200 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{error}</span>
            </div>
          )}

          {(mode === 'login' || mode === 'register') && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={oauthLoading || loading}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer disabled:opacity-60"
              >
                {oauthLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
                ) : (
                  <GoogleIcon />
                )}
                <span>{copy.continueWithGoogle}</span>
              </button>

              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
                <span>{copy.orDivider}</span>
                <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
          )}

          {/* SIGN IN FORM (Multi-Identity: Email, @username, or Algerian Phone +213) */}
          {mode === 'login' && (
            <form onSubmit={handleSignIn} className="space-y-4 auth-panel-enter">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {idCopy.loginIdentifierLabel}
                </label>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  dir="ltr"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  placeholder={idCopy.loginIdentifierPlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.passwordLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    {copy.forgotLink}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="current-password"
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[44px] px-3.5 pe-11 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? copy.hidePassword : copy.showPassword}
                    className="absolute inset-y-0 end-0 px-3 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{copy.submitSignIn}</span>
              </button>

              <p className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400 hover:underline cursor-pointer"
                >
                  {copy.switchToRegisterPrompt}
                </button>
              </p>
            </form>
          )}

          {/* CREATE ACCOUNT FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4 auth-panel-enter">
              {/* Role Onboarding */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {copy.roleLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRequestedRole('reader')}
                    className={`p-3 rounded-xl border text-start transition-all cursor-pointer flex items-start gap-2.5 ${
                      requestedRole === 'reader'
                        ? 'border-blue-700 dark:border-sky-500 bg-blue-50/70 dark:bg-sky-950/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <BookOpen className="w-4 h-4 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {copy.roleReader}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {copy.roleReaderHint}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestedRole('pending_contributor')}
                    className={`p-3 rounded-xl border text-start transition-all cursor-pointer flex items-start gap-2.5 ${
                      requestedRole === 'pending_contributor'
                        ? 'border-blue-700 dark:border-sky-500 bg-blue-50/70 dark:bg-sky-950/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <Feather className="w-4 h-4 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {copy.rolePendingContributor}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {copy.rolePendingContributorHint}
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Structured Full Name Fields (First / Middle Optional / Last) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.firstNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={idCopy.firstNamePlaceholder}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.middleNameLabel}
                  </label>
                  <input
                    type="text"
                    value={middleName}
                    onChange={(e) => setMiddleName(e.target.value)}
                    placeholder={idCopy.middleNamePlaceholder}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.lastNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={idCopy.lastNamePlaceholder}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>
              </div>

              {/* Email + Editorial Desk */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.deskLabel}
                  </label>
                  <select
                    value={deskInterest}
                    onChange={(e) => setDeskInterest(e.target.value as EditorialDeskId)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  >
                    {EDITORIAL_DESK_IDS.map((deskId) => (
                      <option key={deskId} value={deskId}>
                        {copy.desks[deskId]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Global Username (@username) with Live Uniqueness Check + Auto-Generate */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {idCopy.usernameLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleAutoGenerateUsername}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>{idCopy.usernameAutoBtn}</span>
                  </button>
                </div>
                <div
                  dir="ltr"
                  className="flex items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus-within:border-sky-600 focus-within:ring-2 focus-within:ring-sky-600/20 overflow-hidden"
                >
                  <span className="px-3 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-r border-slate-200 dark:border-slate-700 text-slate-500">
                    <AtSign className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => {
                      setUsernameTouched(true);
                      setUsername(cleanUsernameInput(e.target.value));
                    }}
                    placeholder={idCopy.usernamePlaceholder}
                    className="flex-1 min-h-[42px] px-3 py-2 bg-transparent text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                  <div className="px-3 shrink-0 flex items-center">
                    {usernameStatus === 'checking' && (
                      <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
                    )}
                    {(usernameStatus === 'available' || usernameStatus === 'valid_local') && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    )}
                    {(usernameStatus === 'taken' || usernameStatus === 'invalid') && (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">
                    {idCopy.usernameRuleHint}
                  </span>
                  {usernameStatus === 'checking' && (
                    <span className="font-semibold text-sky-600 dark:text-sky-400">
                      {idCopy.usernameChecking}
                    </span>
                  )}
                  {usernameStatus === 'available' && (
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      ✓ {idCopy.usernameAvailable}
                    </span>
                  )}
                  {usernameStatus === 'valid_local' && (
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      ✓ {idCopy.usernameFormatOk}
                    </span>
                  )}
                  {usernameStatus === 'taken' && (
                    <span className="font-bold text-red-600 dark:text-red-400">
                      ✕ {idCopy.usernameTaken}
                    </span>
                  )}
                  {usernameStatus === 'invalid' && usernameErrorKey && (
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {idCopy.usernameErrors[usernameErrorKey]}
                    </span>
                  )}
                </div>
              </div>

              {/* Password + Strength Meter */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {copy.passwordLabel}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={copy.passwordPlaceholder}
                    className="w-full min-h-[42px] px-3.5 pe-11 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? copy.hidePassword : copy.showPassword}
                    className="absolute inset-y-0 end-0 px-3 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password && (
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex-1 grid grid-cols-4 gap-1 h-1.5">
                      {[0, 1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={`rounded-full transition-colors ${
                            step <= passwordScore
                              ? strengthBarColors[passwordScore]
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 shrink-0">
                      {copy.strengthLabels[passwordScore]}
                    </span>
                  </div>
                )}
              </div>

              {/* Algerian Mobile (+213) Input with Flag & Optional SMS OTP Toggle */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {copy.phoneLabel}
                  </label>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {copy.phoneOptionalHint}
                  </span>
                </div>
                <div
                  dir="ltr"
                  className="flex items-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus-within:border-sky-600 focus-within:ring-2 focus-within:ring-sky-600/20 overflow-hidden"
                >
                  <div className="flex items-center gap-1.5 px-3 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-r border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 shrink-0">
                    <img
                      src={SITE_CONFIG.emblems.flag}
                      alt="DZ"
                      referrerPolicy="no-referrer"
                      className="w-5 h-3.5 object-cover rounded-[2px]"
                    />
                    <span className="tabular-nums">+213</span>
                  </div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phoneLocal}
                    onChange={(e) => setPhoneLocal(e.target.value)}
                    placeholder={copy.phonePlaceholder}
                    className="flex-1 min-h-[42px] px-3 py-2 bg-transparent text-sm text-slate-900 dark:text-slate-100 focus:outline-none tabular-nums"
                  />
                </div>
                <label className="inline-flex items-center gap-2 pt-1 text-[11px] font-medium text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useSmsOtp}
                    onChange={(e) => {
                      setUseSmsOtp(e.target.checked);
                      setSmsNotice('');
                    }}
                    className="rounded border-slate-300 text-blue-700 focus:ring-sky-500"
                  />
                  <span>{copy.smsToggleLabel}</span>
                </label>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {copy.affiliationLabel}
                </label>
                <input
                  type="text"
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  placeholder={copy.affiliationPlaceholder}
                  className="w-full min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                />
              </div>

              {/* 2027 Human Verification (Anti-Bot) */}
              <HumanVerificationWidget
                language={language}
                verified={humanVerified}
                onChange={handleHumanChange}
                resetKey={captchaResetKey}
              />

              <button
                type="submit"
                disabled={loading || usernameStatus === 'taken'}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{copy.submitRegister}</span>
              </button>

              <p className="text-center pt-0.5">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400 hover:underline cursor-pointer"
                >
                  {copy.switchToSignInPrompt}
                </button>
              </p>
            </form>
          )}

          {/* 7-DIGIT EMAIL / SMS OTP VERIFICATION VIEW */}
          {mode === 'verify_otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-5 auth-panel-enter">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3">
                <MailCheck className="w-6 h-6 text-blue-700 dark:text-sky-400 shrink-0" />
                <div className="min-w-0 text-xs">
                  <p className="font-bold text-slate-900 dark:text-white truncate" dir="ltr">
                    {otpTarget || email}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    {otpChannel === 'sms' ? 'SMS OTP' : 'Email OTP'}
                  </p>
                </div>
              </div>

              <div dir="ltr" className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                    maxLength={7}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    onPaste={handleOtpPaste}
                    aria-label={`OTP digit ${idx + 1}`}
                    className="h-11 sm:h-14 text-center text-base sm:text-xl font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-blue-700 dark:focus:border-sky-400 focus:ring-2 focus:ring-sky-600/25 tabular-nums"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || otpDigits.join('').length !== 7}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ShieldCheck className="w-4 h-4" />
                )}
                <span>{copy.submitVerifyOtp}</span>
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  <BackIcon className="w-3.5 h-3.5" />
                  <span>{copy.backToSignIn}</span>
                </button>

                <button
                  type="button"
                  disabled={resendCooldown > 0 || loading}
                  onClick={handleResendOtp}
                  className="font-bold text-blue-700 dark:text-sky-400 hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer tabular-nums"
                >
                  {resendCooldown > 0 ? copy.resendIn(resendCooldown) : copy.resendOtp}
                </button>
              </div>
            </form>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-4 auth-panel-enter">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {copy.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.emailPlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                />
              </div>

              <HumanVerificationWidget
                language={language}
                verified={humanVerified}
                onChange={handleHumanChange}
                resetKey={captchaResetKey}
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{copy.submitResetPassword}</span>
              </button>

              <button
                type="button"
                onClick={() => switchMode('login')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer"
              >
                <BackIcon className="w-3.5 h-3.5" />
                <span>{copy.backToSignIn}</span>
              </button>
            </form>
          )}

          {/* SET NEW PASSWORD (PASSWORD RECOVERY) VIEW */}
          {mode === 'recovery' && (
            <form onSubmit={handleSetNewPassword} className="space-y-4 auth-panel-enter">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {recCopy.newPasswordLabel}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={copy.passwordPlaceholder}
                    className="w-full min-h-[44px] px-3.5 pe-11 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? copy.hidePassword : copy.showPassword}
                    className="absolute inset-y-0 end-0 px-3 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password && (
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex-1 grid grid-cols-4 gap-1 h-1.5">
                      {[0, 1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={`rounded-full transition-colors ${
                            step <= passwordScore
                              ? strengthBarColors[passwordScore]
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 shrink-0">
                      {copy.strengthLabels[passwordScore]}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {recCopy.confirmPasswordLabel}
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  dir="ltr"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ShieldCheck className="w-4 h-4" />
                )}
                <span>{recCopy.submitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
