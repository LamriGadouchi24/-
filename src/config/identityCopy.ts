import { LanguageCode } from '../types/news';

export interface IdentityAuthCopy {
  firstNameLabel: string;
  firstNamePlaceholder: string;
  middleNameLabel: string;
  middleNamePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  usernameLabel: string;
  usernamePlaceholder: string;
  usernameAutoBtn: string;
  usernameChecking: string;
  usernameAvailable: string;
  usernameTaken: string;
  usernameFormatOk: string;
  usernameErrors: {
    empty: string;
    too_short: string;
    too_long: string;
    invalid_chars: string;
    edge_dot_or_underscore: string;
    consecutive_dots: string;
    reserved: string;
  };
  usernameRuleHint: string;
  loginIdentifierLabel: string;
  loginIdentifierPlaceholder: string;
  loginIdentifierNotFound: string;
  humanVerifyRequired: string;
  reactivatedNotice: string;
}

export const IDENTITY_AUTH_COPY: Record<LanguageCode, IdentityAuthCopy> = {
  ar: {
    firstNameLabel: 'الاسم الأول *',
    firstNamePlaceholder: 'مثال: أمين',
    middleNameLabel: 'الاسم الأوسط (اختياري)',
    middleNamePlaceholder: 'اختياري',
    lastNameLabel: 'اللقب (الاسم الأخير) *',
    lastNamePlaceholder: 'مثال: بن علي',
    usernameLabel: 'اسم المستخدم (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'توليد اسم مقترح',
    usernameChecking: 'جاري التحقق...',
    usernameAvailable: 'متاح للاستخدام',
    usernameTaken: 'مستخدم بالفعل — اختر اسماً آخر',
    usernameFormatOk: 'صيغة صالحة',
    usernameErrors: {
      empty: 'يرجى إدخال اسم المستخدم.',
      too_short: 'يجب أن لا يقل عن 3 أحرف.',
      too_long: 'الحد الأقصى 24 حرفاً.',
      invalid_chars: 'يُسمح فقط بحروف لاتينية صغيرة (a-z) وأرقام و(_) و(.).',
      edge_dot_or_underscore: 'لا يجوز أن يبدأ أو ينتهي بنقطة أو شرطة سفلية.',
      consecutive_dots: 'لا يُسمح بنقطتين متتاليتين (..).',
      reserved: 'هذا الاسم محجوز للنظام، يرجى اختيار غيره.',
    },
    usernameRuleHint: '3–24 حرفاً (a-z، 0-9، _، نقطة مفردة .). يمكنك أيضاً استخدام زر التوليد التلقائي.',
    loginIdentifierLabel: 'البريد الإلكتروني أو اسم المستخدم أو الهاتف (+213)',
    loginIdentifierPlaceholder: 'name@example.com أو @username أو 0551234567',
    loginIdentifierNotFound: 'تعذّر العثور على حساب مطابق لاسم المستخدم أو رقم الهاتف. جرّب البريد الإلكتروني.',
    humanVerifyRequired: 'يرجى إتمام التحقق البشري قبل المتابعة.',
    reactivatedNotice: 'تمت إعادة تنشيط حسابك تلقائياً! مرحباً بعودتك إلى مدار برس.',
  },
  en: {
    firstNameLabel: 'First Name *',
    firstNamePlaceholder: 'e.g., Amine',
    middleNameLabel: 'Middle Name (optional)',
    middleNamePlaceholder: 'Optional',
    lastNameLabel: 'Last Name *',
    lastNamePlaceholder: 'e.g., Benali',
    usernameLabel: 'Username (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'Auto-generate',
    usernameChecking: 'Checking...',
    usernameAvailable: 'Available',
    usernameTaken: 'Already taken',
    usernameFormatOk: 'Valid format',
    usernameErrors: {
      empty: 'Please enter a username.',
      too_short: 'Must be at least 3 characters.',
      too_long: 'Maximum 24 characters.',
      invalid_chars: 'Only lowercase letters (a-z), numbers, _, and . allowed.',
      edge_dot_or_underscore: 'Cannot start or end with a dot or underscore.',
      consecutive_dots: 'Consecutive dots (..) are not allowed.',
      reserved: 'This username is reserved by the platform.',
    },
    usernameRuleHint: '3–24 chars (a-z, 0-9, _, single dot .).',
    loginIdentifierLabel: 'Email, Username, or Algerian Phone (+213)',
    loginIdentifierPlaceholder: 'name@example.com, @username, or +213551234567',
    loginIdentifierNotFound: 'No account matched that username or phone number. Try signing in with email.',
    humanVerifyRequired: 'Please complete human verification before continuing.',
    reactivatedNotice: 'Your account has been reactivated automatically! Welcome back.',
  },
  fr: {
    firstNameLabel: 'Prénom *',
    firstNamePlaceholder: 'ex : Amine',
    middleNameLabel: 'Deuxième prénom (optionnel)',
    middleNamePlaceholder: 'Optionnel',
    lastNameLabel: 'Nom de famille *',
    lastNamePlaceholder: 'ex : Benali',
    usernameLabel: 'Nom d’utilisateur (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'Générer',
    usernameChecking: 'Vérification...',
    usernameAvailable: 'Disponible',
    usernameTaken: 'Déjà pris',
    usernameFormatOk: 'Format valide',
    usernameErrors: {
      empty: 'Veuillez saisir un nom d’utilisateur.',
      too_short: 'Au moins 3 caractères.',
      too_long: 'Maximum 24 caractères.',
      invalid_chars: 'Uniquement lettres minuscules (a-z), chiffres, _ et .',
      edge_dot_or_underscore: 'Ne peut pas commencer ou finir par . ou _.',
      consecutive_dots: 'Les points consécutifs (..) sont interdits.',
      reserved: 'Ce nom d’utilisateur est réservé.',
    },
    usernameRuleHint: '3–24 caractères (a-z, 0-9, _, point simple .).',
    loginIdentifierLabel: 'E-mail, nom d’utilisateur ou mobile (+213)',
    loginIdentifierPlaceholder: 'nom@exemple.com, @username ou 0551234567',
    loginIdentifierNotFound: 'Aucun compte ne correspond à cet identifiant. Essayez avec votre e-mail.',
    humanVerifyRequired: 'Veuillez valider la vérification humaine avant de continuer.',
    reactivatedNotice: 'Votre compte a été réactivé automatiquement ! Bon retour.',
  },
  zgh_tifinagh: {
    firstNameLabel: 'ⵉⵙⵎ ⴰⵎⵣⵡⴰⵔⵓ *',
    firstNamePlaceholder: 'ⴰⵎⵉⵏ',
    middleNameLabel: 'ⵉⵙⵎ ⴰⵏⴰⵎⵎⴰⵙ',
    middleNamePlaceholder: 'ⴰⴼⵔⴰⵏ',
    lastNameLabel: 'ⵉⵙⵎ ⵏ ⵜⵡⴰⵛⵓⵍⵜ *',
    lastNamePlaceholder: 'ⴱⵏ ⵄⵍⵉ',
    usernameLabel: 'ⵉⵙⵎ ⵏ ⵓⵙⵎⵔⴰⵙ (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'ⵙⵏⵓⵍⴼⵓ',
    usernameChecking: 'ⴰⵙⴼⵇⴷ...',
    usernameAvailable: 'ⵉⵍⵍⴰ',
    usernameTaken: 'ⵉⵜⵜⵓⵙⵎⵔⴰⵙ',
    usernameFormatOk: 'ⵉⵃⵍⴰ',
    usernameErrors: {
      empty: 'ⵙⵙⴽⵛⵎ ⵉⵙⵎ ⵏ ⵓⵙⵎⵔⴰⵙ.',
      too_short: '3 ⵉⵙⴽⴽⵉⵍⵏ.',
      too_long: '24 ⵉⵙⴽⴽⵉⵍⵏ.',
      invalid_chars: 'a-z, 0-9, _, .',
      edge_dot_or_underscore: 'ⵓⵔ ⵉⴱⴷⴷⵓ ⵙ . ⵏⵖ _.',
      consecutive_dots: 'ⵓⵔ ⵉⵜⵜⵓⵄⴰⵡⴰⴷ ..',
      reserved: 'ⵉⵜⵜⵓⵃⴹⴰ.',
    },
    usernameRuleHint: '3–24 (a-z, 0-9, _, .).',
    loginIdentifierLabel: 'ⵉⵎⴰⵢⵍ, @username, ⵏⵖ +213',
    loginIdentifierPlaceholder: 'name@example.com / @username / +213',
    loginIdentifierNotFound: 'ⵓⵔ ⵉⵜⵜⵓⵢⴰⴼⴰ.',
    humanVerifyRequired: 'ⵙⴼⵇⴷ ⴰⴼⴳⴰⵏ.',
    reactivatedNotice: 'ⴰⵎⵉⴹⴰⵏ-ⵏⵏⴽ ⵢⵓⵖⴰⵍ ⵢⵔⵎⴷ!',
  },
  zgh_latin: {
    firstNameLabel: 'Isem amezwaru *',
    firstNamePlaceholder: 'Amine',
    middleNameLabel: 'Isem alemmas (afran)',
    middleNamePlaceholder: 'Afran',
    lastNameLabel: 'Isem n twacult *',
    lastNamePlaceholder: 'Benali',
    usernameLabel: 'Isem n useqdac (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'Snulfu',
    usernameChecking: 'Asqed...',
    usernameAvailable: 'Yella',
    usernameTaken: 'Yettuseqdec',
    usernameFormatOk: 'Yelha',
    usernameErrors: {
      empty: 'Sekcem isem n useqdac.',
      too_short: '3 n yisekkilen.',
      too_long: '24 n yisekkilen.',
      invalid_chars: 'a-z, 0-9, _, .',
      edge_dot_or_underscore: 'Ur ibeddu ara s . neɣ _.',
      consecutive_dots: 'Ur ilaq ara ..',
      reserved: 'Isem-agi yettuḥrez.',
    },
    usernameRuleHint: '3–24 (a-z, 0-9, _, .).',
    loginIdentifierLabel: 'Imayl, @username neɣ +213',
    loginIdentifierPlaceholder: 'name@example.com / @username / +213',
    loginIdentifierNotFound: 'Ur yettwaf ara umiḍan.',
    humanVerifyRequired: 'Fak asqed n umdan.',
    reactivatedNotice: 'Amiḍan-ik yermed tikkelt-nniḍen!',
  },
  zh: {
    firstNameLabel: '名 *',
    firstNamePlaceholder: '例：Amine',
    middleNameLabel: '中间名（选填）',
    middleNamePlaceholder: '选填',
    lastNameLabel: '姓 *',
    lastNamePlaceholder: '例：Benali',
    usernameLabel: '用户名 (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: '自动生成',
    usernameChecking: '检查中...',
    usernameAvailable: '可用',
    usernameTaken: '已被占用',
    usernameFormatOk: '格式有效',
    usernameErrors: {
      empty: '请输入用户名。',
      too_short: '至少 3 个字符。',
      too_long: '最多 24 个字符。',
      invalid_chars: '仅允许小写字母 (a-z)、数字、_ 和 .。',
      edge_dot_or_underscore: '不能以 . 或 _ 开头或结尾。',
      consecutive_dots: '不能包含连续点号 (..)。',
      reserved: '该用户名为系统保留。',
    },
    usernameRuleHint: '3–24 位（a-z、0-9、_、单个 .）。',
    loginIdentifierLabel: '邮箱、用户名或阿尔及利亚手机号 (+213)',
    loginIdentifierPlaceholder: 'name@example.com / @username / +213551234567',
    loginIdentifierNotFound: '未找到匹配的用户名或手机号，请尝试使用邮箱登录。',
    humanVerifyRequired: '请先完成人机验证。',
    reactivatedNotice: '您的账号已自动重新激活！欢迎回来。',
  },
  es: {
    firstNameLabel: 'Nombre *',
    firstNamePlaceholder: 'ej.: Amine',
    middleNameLabel: 'Segundo nombre (opcional)',
    middleNamePlaceholder: 'Opcional',
    lastNameLabel: 'Apellido *',
    lastNamePlaceholder: 'ej.: Benali',
    usernameLabel: 'Nombre de usuario (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'Generar',
    usernameChecking: 'Comprobando...',
    usernameAvailable: 'Disponible',
    usernameTaken: 'No disponible',
    usernameFormatOk: 'Formato válido',
    usernameErrors: {
      empty: 'Introduce un nombre de usuario.',
      too_short: 'Mínimo 3 caracteres.',
      too_long: 'Máximo 24 caracteres.',
      invalid_chars: 'Solo minúsculas (a-z), números, _ y .',
      edge_dot_or_underscore: 'No puede empezar ni terminar con . o _.',
      consecutive_dots: 'No se permiten puntos consecutivos (..).',
      reserved: 'Este nombre está reservado.',
    },
    usernameRuleHint: '3–24 caracteres (a-z, 0-9, _, punto único .).',
    loginIdentifierLabel: 'Correo, usuario o móvil (+213)',
    loginIdentifierPlaceholder: 'nombre@ejemplo.com, @username o 0551234567',
    loginIdentifierNotFound: 'No encontramos una cuenta con ese usuario o móvil. Prueba con correo.',
    humanVerifyRequired: 'Completa la verificación humana antes de continuar.',
    reactivatedNotice: '¡Tu cuenta ha sido reactivada automáticamente! Bienvenido.',
  },
  tr: {
    firstNameLabel: 'Ad *',
    firstNamePlaceholder: 'ör.: Amine',
    middleNameLabel: 'İkinci ad (isteğe bağlı)',
    middleNamePlaceholder: 'İsteğe bağlı',
    lastNameLabel: 'Soyad *',
    lastNamePlaceholder: 'ör.: Benali',
    usernameLabel: 'Kullanıcı Adı (@username) *',
    usernamePlaceholder: 'amine_benali',
    usernameAutoBtn: 'Öner',
    usernameChecking: 'Kontrol...',
    usernameAvailable: 'Kullanılabilir',
    usernameTaken: 'Alınmış',
    usernameFormatOk: 'Geçerli format',
    usernameErrors: {
      empty: 'Lütfen bir kullanıcı adı girin.',
      too_short: 'En az 3 karakter.',
      too_long: 'En fazla 24 karakter.',
      invalid_chars: 'Yalnızca küçük harf (a-z), rakam, _ ve .',
      edge_dot_or_underscore: '. veya _ ile başlayamaz/bitemez.',
      consecutive_dots: 'Ardışık nokta (..) kullanılamaz.',
      reserved: 'Bu kullanıcı adı ayrılmıştır.',
    },
    usernameRuleHint: '3–24 karakter (a-z, 0-9, _, tek .).',
    loginIdentifierLabel: 'E-posta, Kullanıcı Adı veya Telefon (+213)',
    loginIdentifierPlaceholder: 'ad@ornek.com, @username veya 0551234567',
    loginIdentifierNotFound: 'Bu kullanıcı adı veya telefonla eşleşen hesap bulunamadı.',
    humanVerifyRequired: 'Lütfen devam etmeden önce insan doğrulamasını tamamlayın.',
    reactivatedNotice: 'Hesabınız otomatik olarak yeniden etkinleştirildi! Hoş geldiniz.',
  },
};

export interface PasswordRecoveryCopy {
  heading: string;
  subtitle: string;
  newPasswordLabel: string;
  confirmPasswordLabel: string;
  submitBtn: string;
  mismatchError: string;
  tooShortError: string;
  successToast: string;
  noSessionError: string;
}

export const PASSWORD_RECOVERY_COPY: Record<LanguageCode, PasswordRecoveryCopy> = {
  ar: {
    heading: 'تعيين كلمة مرور جديدة',
    subtitle: 'تم التحقق من رابط الاستعادة. أدخل كلمة المرور الجديدة لإكمال تأمين حسابك.',
    newPasswordLabel: 'كلمة المرور الجديدة',
    confirmPasswordLabel: 'تأكيد كلمة المرور الجديدة',
    submitBtn: 'حفظ كلمة المرور الجديدة',
    mismatchError: 'كلمتا المرور غير متطابقتين.',
    tooShortError: 'يجب أن لا تقل كلمة المرور عن 8 أحرف.',
    successToast: 'تم تحديث كلمة المرور بنجاح! يمكنك متابعة التصفح الآن.',
    noSessionError: 'تعذّر التحقق من جلسة الاستعادة أو انتهت صلاحية الرابط. اطلب رابطاً جديداً.',
  },
  en: {
    heading: 'Set New Password',
    subtitle: 'Your recovery link was verified. Enter a new password to secure your account.',
    newPasswordLabel: 'New Password',
    confirmPasswordLabel: 'Confirm New Password',
    submitBtn: 'Save New Password',
    mismatchError: 'Passwords do not match.',
    tooShortError: 'Password must be at least 8 characters.',
    successToast: 'Password updated successfully! You can continue browsing.',
    noSessionError: 'Recovery session not found or link expired. Please request a new reset link.',
  },
  fr: {
    heading: 'Définir un nouveau mot de passe',
    subtitle: 'Votre lien de récupération est vérifié. Saisissez un nouveau mot de passe.',
    newPasswordLabel: 'Nouveau mot de passe',
    confirmPasswordLabel: 'Confirmer le mot de passe',
    submitBtn: 'Enregistrer le mot de passe',
    mismatchError: 'Les mots de passe ne correspondent pas.',
    tooShortError: 'Le mot de passe doit contenir au moins 8 caractères.',
    successToast: 'Mot de passe mis à jour avec succès !',
    noSessionError: 'Session de récupération introuvable ou lien expiré. Demandez un nouveau lien.',
  },
  zgh_tifinagh: {
    heading: 'ⵙⴱⴷⴷ ⵜⴰⴳⵓⵔⵉ ⵏ ⵓⵣⵔⵉ ⵜⴰⵎⴰⵢⵏⵓⵜ',
    subtitle: 'ⵙⵙⴽⵛⵎ ⵜⴰⴳⵓⵔⵉ ⵏ ⵓⵣⵔⵉ ⵜⴰⵎⴰⵢⵏⵓⵜ ⴰⴼⴰⴷ ⴰⴷ ⵜⵃⴹⵓⵜ ⴰⵎⵉⴹⴰⵏ-ⵏⵏⴽ.',
    newPasswordLabel: 'ⵜⴰⴳⵓⵔⵉ ⵜⴰⵎⴰⵢⵏⵓⵜ',
    confirmPasswordLabel: 'ⵙⵙⵏⵜⵎ ⵜⴰⴳⵓⵔⵉ',
    submitBtn: 'ⵃⴹⵓ ⵜⴰⴳⵓⵔⵉ',
    mismatchError: 'ⵜⵉⴳⵓⵔⵉⵡⵉⵏ ⵓⵔ ⵎⵎⵙⴰⵡⴰⵏⵜ.',
    tooShortError: '8+ ⵏ ⵉⵙⴽⴽⵉⵍⵏ.',
    successToast: 'ⵜⴰⴳⵓⵔⵉ ⵏ ⵓⵣⵔⵉ ⵜⵜⵓⵙⵏⴼⵍ!',
    noSessionError: 'ⴰⵙⴰⵖ ⵉⵎⵎⵓⵜ. ⵙⵙⵓⵜⵔ ⴰⵙⴰⵖ ⴰⵎⴰⵢⵏⵓ.',
  },
  zgh_latin: {
    heading: 'Sbedd awal uffir amaynut',
    subtitle: 'Aseɣwen n uqbel yettusqed. Sekcem awal uffir amaynut.',
    newPasswordLabel: 'Awal uffir amaynut',
    confirmPasswordLabel: 'Sentem awal uffir',
    submitBtn: 'Ḥrez awal uffir',
    mismatchError: 'Awalen uffiren ur mmsawan ara.',
    tooShortError: '8+ n yisekkilen.',
    successToast: 'Awal uffir yettusnifel!',
    noSessionError: 'Aseɣwen yemmut. Suter aseɣwen amaynut.',
  },
  zh: {
    heading: '设置新密码',
    subtitle: '已验证您的恢复链接，请输入新密码以保护您的账户。',
    newPasswordLabel: '新密码',
    confirmPasswordLabel: '确认新密码',
    submitBtn: '保存新密码',
    mismatchError: '两次输入的密码不一致。',
    tooShortError: '密码长度至少为 8 位。',
    successToast: '密码已成功更新！',
    noSessionError: '未找到恢复会话或链接已过期，请重新请求重置链接。',
  },
  es: {
    heading: 'Establecer nueva contraseña',
    subtitle: 'Tu enlace de recuperación ha sido verificado. Introduce tu nueva contraseña.',
    newPasswordLabel: 'Nueva contraseña',
    confirmPasswordLabel: 'Confirmar contraseña',
    submitBtn: 'Guardar nueva contraseña',
    mismatchError: 'Las contraseñas no coinciden.',
    tooShortError: 'La contraseña debe tener al menos 8 caracteres.',
    successToast: '¡Contraseña actualizada correctamente!',
    noSessionError: 'Sesión de recuperación no encontrada o enlace caducado. Solicita uno nuevo.',
  },
  tr: {
    heading: 'Yeni Parola Belirle',
    subtitle: 'Kurtarma bağlantınız doğrulandı. Hesabınız için yeni bir parola girin.',
    newPasswordLabel: 'Yeni Parola',
    confirmPasswordLabel: 'Yeni Parolayı Onayla',
    submitBtn: 'Yeni Parolayı Kaydet',
    mismatchError: 'Parolalar eşleşmiyor.',
    tooShortError: 'Parola en az 8 karakter olmalıdır.',
    successToast: 'Parola başarıyla güncellendi!',
    noSessionError: 'Kurtarma oturumu bulunamadı veya bağlantı süresi doldu. Yeni bağlantı isteyin.',
  },
};

