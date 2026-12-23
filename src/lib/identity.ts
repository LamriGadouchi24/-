export const RESERVED_USERNAMES = new Set([
  'admin',
  'administrator',
  'madar',
  'madarpress',
  'support',
  'root',
  'moderator',
  'mod',
  'aps',
  'system',
  'official',
  'editor',
  'staff',
  'newsroom',
  'help',
  'security',
  'api',
  'auth',
]);

export type UsernameValidationError =
  | 'empty'
  | 'too_short'
  | 'too_long'
  | 'invalid_chars'
  | 'edge_dot_or_underscore'
  | 'consecutive_dots'
  | 'reserved';

export function cleanUsernameInput(raw: string): string {
  return raw
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/\s+/g, '');
}

export function validateUsernameFormat(
  raw: string
): { valid: true; normalized: string } | { valid: false; reason: UsernameValidationError; normalized: string } {
  const normalized = cleanUsernameInput(raw);
  if (!normalized) {
    return { valid: false, reason: 'empty', normalized };
  }
  if (normalized.length < 3) {
    return { valid: false, reason: 'too_short', normalized };
  }
  if (normalized.length > 24) {
    return { valid: false, reason: 'too_long', normalized };
  }
  if (!/^[a-z0-9._]+$/.test(normalized)) {
    return { valid: false, reason: 'invalid_chars', normalized };
  }
  if (/^[._]|[._]$/.test(normalized)) {
    return { valid: false, reason: 'edge_dot_or_underscore', normalized };
  }
  if (normalized.includes('..')) {
    return { valid: false, reason: 'consecutive_dots', normalized };
  }
  if (RESERVED_USERNAMES.has(normalized)) {
    return { valid: false, reason: 'reserved', normalized };
  }
  return { valid: true, normalized };
}

/**
 * Generates a clean Latin username suggestion from email prefix or structured full name.
 * Example: "lamri.gadouchi@gmail.com" -> "lamri_gadouchi"
 */
export function suggestUsername(params: {
  email?: string;
  firstName?: string;
  lastName?: string;
  addSuffix?: boolean;
}): string {
  let base = '';

  if (params.email && params.email.includes('@')) {
    base = params.email.split('@')[0];
  } else {
    base = [params.firstName || '', params.lastName || ''].filter(Boolean).join('_');
  }

  // Transliterate accented Latin letters and replace unsupported characters
  let cleaned = base
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^[._]+|[._]+$/g, '');

  if (cleaned.length < 3 || RESERVED_USERNAMES.has(cleaned)) {
    const suffix = Math.floor(100 + Math.random() * 899);
    cleaned = cleaned.length >= 2 ? `${cleaned}_${suffix}` : `reader_${suffix}`;
  } else if (params.addSuffix) {
    const suffix = Math.floor(10 + Math.random() * 89);
    cleaned = `${cleaned.slice(0, 20)}_${suffix}`;
  }

  return cleaned.slice(0, 24).replace(/[._]+$/g, '') || 'madar_reader';
}

export function buildDisplayName(
  firstName?: string,
  middleName?: string,
  lastName?: string,
  fallback?: string
): string {
  const parts = [firstName, middleName, lastName]
    .map((v) => (v || '').trim())
    .filter(Boolean);
  if (parts.length > 0) return parts.join(' ');
  return (fallback || '').trim();
}

export function getInitials(name: string): string {
  const parts = (name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'MP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export interface AlgerianWilaya {
  code: string;
  ar: string;
  latin: string;
}

export const ALGERIAN_WILAYAS: AlgerianWilaya[] = [
  { code: '01', ar: 'أدرار', latin: 'Adrar' },
  { code: '02', ar: 'الشلف', latin: 'Chlef' },
  { code: '03', ar: 'الأغواط', latin: 'Laghouat' },
  { code: '04', ar: 'أم البواقي', latin: 'Oum El Bouaghi' },
  { code: '05', ar: 'باتنة', latin: 'Batna' },
  { code: '06', ar: 'بجاية', latin: 'Béjaïa' },
  { code: '07', ar: 'بسكرة', latin: 'Biskra' },
  { code: '08', ar: 'بشار', latin: 'Béchar' },
  { code: '09', ar: 'البليدة', latin: 'Blida' },
  { code: '10', ar: 'البويرة', latin: 'Bouira' },
  { code: '11', ar: 'تمنراست', latin: 'Tamanrasset' },
  { code: '12', ar: 'تبسة', latin: 'Tébessa' },
  { code: '13', ar: 'تلمسان', latin: 'Tlemcen' },
  { code: '14', ar: 'تيارت', latin: 'Tiaret' },
  { code: '15', ar: 'تيزي وزو', latin: 'Tizi Ouzou' },
  { code: '16', ar: 'الجزائر', latin: 'Algiers / Alger' },
  { code: '17', ar: 'الجلفة', latin: 'Djelfa' },
  { code: '18', ar: 'جيجل', latin: 'Jijel' },
  { code: '19', ar: 'سطيف', latin: 'Sétif' },
  { code: '20', ar: 'سعيدة', latin: 'Saïda' },
  { code: '21', ar: 'سكيكدة', latin: 'Skikda' },
  { code: '22', ar: 'سيدي بلعباس', latin: 'Sidi Bel Abbès' },
  { code: '23', ar: 'عنابة', latin: 'Annaba' },
  { code: '24', ar: 'قالمة', latin: 'Guelma' },
  { code: '25', ar: 'قسنطينة', latin: 'Constantine' },
  { code: '26', ar: 'المدية', latin: 'Médéa' },
  { code: '27', ar: 'مستغانم', latin: 'Mostaganem' },
  { code: '28', ar: 'المسيلة', latin: 'M’Sila' },
  { code: '29', ar: 'معسكر', latin: 'Mascara' },
  { code: '30', ar: 'ورقلة', latin: 'Ouargla' },
  { code: '31', ar: 'وهران', latin: 'Oran' },
  { code: '32', ar: 'البيض', latin: 'El Bayadh' },
  { code: '33', ar: 'إليزي', latin: 'Illizi' },
  { code: '34', ar: 'برج بوعريريج', latin: 'Bordj Bou Arréridj' },
  { code: '35', ar: 'بومرداس', latin: 'Boumerdès' },
  { code: '36', ar: 'الطارف', latin: 'El Tarf' },
  { code: '37', ar: 'تندوف', latin: 'Tindouf' },
  { code: '38', ar: 'تيسمسيلت', latin: 'Tissemsilt' },
  { code: '39', ar: 'الوادي', latin: 'El Oued' },
  { code: '40', ar: 'خنشلة', latin: 'Khenchela' },
  { code: '41', ar: 'سوق أهراس', latin: 'Souk Ahras' },
  { code: '42', ar: 'تيبازة', latin: 'Tipaza' },
  { code: '43', ar: 'ميلة', latin: 'Mila' },
  { code: '44', ar: 'عين الدفلى', latin: 'Aïn Defla' },
  { code: '45', ar: 'النعامة', latin: 'Naâma' },
  { code: '46', ar: 'عين تموشنت', latin: 'Aïn Témouchent' },
  { code: '47', ar: 'غرداية', latin: 'Ghardaïa' },
  { code: '48', ar: 'غليزان', latin: 'Relizane' },
  { code: '49', ar: 'تيميمون', latin: 'Timimoun' },
  { code: '50', ar: 'برج باجي مختار', latin: 'Bordj Badji Mokhtar' },
  { code: '51', ar: 'أولاد جلال', latin: 'Ouled Djellal' },
  { code: '52', ar: 'بني عباس', latin: 'Béni Abbès' },
  { code: '53', ar: 'عين صالح', latin: 'In Salah' },
  { code: '54', ar: 'عين قزام', latin: 'In Guezzam' },
  { code: '55', ar: 'تقرت', latin: 'Touggourt' },
  { code: '56', ar: 'جانت', latin: 'Djanet' },
  { code: '57', ar: 'المغير', latin: 'El M’Ghair' },
  { code: '58', ar: 'المنيعة', latin: 'El Meniaa' },
];
