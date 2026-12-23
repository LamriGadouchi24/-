import { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Bookmark,
  CheckCircle2,
  Globe2,
  Headphones,
  Radio,
  ShieldCheck,
  Smartphone,
  WifiOff,
  Zap,
} from 'lucide-react';
import { LanguageCode } from '../types/news';

interface MadarLivePageProps {
  language: LanguageCode;
  onBackHome: () => void;
  onOpenCinema?: () => void;
}

const LIVE_COPY: Record<
  LanguageCode,
  {
    back: string;
    betaBadge: string;
    title: string;
    subtitle: string;
    installNote: string;
    pwaCta: string;
    pwaSaved: string;
    cinemaLink: string;
    phoneHeader: string;
    phoneLiveLabel: string;
    phoneAlert1: string;
    phoneAlert2: string;
    phoneAlert3: string;
    featuresTitle: string;
    features: { title: string; desc: string }[];
    honestyNote: string;
    previewTabs: { alerts: string; briefings: string; offline: string };
  }
> = {
  ar: {
    back: 'العودة إلى الرئيسية',
    betaBadge: 'نسخة بيتا تجريبية — تطبيق ويب مرافق (PWA)',
    title: 'تطبيق «مدار لايف» للأخبار الفورية',
    subtitle:
      'التجربة المحمولة المرافقة لمنصة «مدار برس»: تنبيهات عاجلة مصنّفة حسب الأولوية، موجزات بـ 8 لغات، حفظ الملفات، وقراءة مريحة دون انقطاع عبر الهاتف.',
    installNote:
      'لا توجد حالياً روابط متجر Google Play أو App Store — هذه الصفحة عرض تعريفي للنسخة التجريبية القابلة للتثبيت لاحقاً كتطبيق ويب تقدمي (PWA).',
    pwaCta: 'احفظ إشعار الإطلاق التجريبي',
    pwaSaved: 'تم تسجيل اهتمامك محلياً في المتصفح (نسخة تجريبية).',
    cinemaLink: 'استكشف منصة «مدار سينما» →',
    phoneHeader: 'مدار لايف',
    phoneLiveLabel: 'مباشر الآن · قسنطينة / الجزائر',
    phoneAlert1: 'الجزائر تعزّز منظومة الطاقات المتجددة والربط الرقمي في آفاق 2027',
    phoneAlert2: 'موجز صباحي بـ 8 لغات: أبرز التطورات المغاربية والإفريقية والدولية',
    phoneAlert3: 'ملف محفوظ للقراءة دون إنترنت: الصحافة الإلكترونية في الجزائر',
    featuresTitle: 'مزايا «مدار لايف»',
    features: [
      {
        title: 'تنبيهات عاجلة ذكية ومصنّفة',
        desc: 'تحكّم دقيق في الإشعارات حسب القسم (الوطني، الاقتصادي، المحلي، أو الدبلوماسي) دون إزعاج.',
      },
      {
        title: 'موجزات فورية بـ 8 لغات',
        desc: 'انتقل بضغطة واحدة بين العربية، الأمازيغية (تيفيناغ واللاتينية)، الإنجليزية، الفرنسية، الصينية، الإسبانية، والتركية.',
      },
      {
        title: 'خزنة الملفات المحفوظة',
        desc: 'احفظ التحقيقات والتقارير المطوّلة في قائمة قراءة خاصة مع مزامنة المفضلة عبر المتصفح.',
      },
      {
        title: 'قراءة مريحة دون انقطاع',
        desc: 'دعم الوضع الليلي وSepia والتحكم في حجم الخط لتجربة مريحة للعين في التنقل والعمل.',
      },
    ],
    honestyNote:
      'تنبيه شفافية: تطبيق «مدار لايف» حالياً واجهة معاينة تجريبية ضمن مشروع «مدار برس» ولا يرتبط بروابط متاجر تطبيقات مدفوعة أو خارجية وهمية.',
    previewTabs: { alerts: 'العاجل', briefings: 'الموجزات', offline: 'المحفوظات' },
  },
  en: {
    back: 'Back to Home',
    betaBadge: 'BETA PREVIEW — Companion Web App Showcase',
    title: 'Madar Live Companion App',
    subtitle:
      'The mobile-first companion to Madar Press: prioritized breaking alerts, 8-language briefings, saved dossiers, and distraction-free reading on the go.',
    installNote:
      'No fake App Store or Google Play links — this is an honest Beta preview of the companion experience engineered for progressive web installability.',
    pwaCta: 'Bookmark Beta Launch Notice',
    pwaSaved: 'Interest saved locally in your browser (Beta demo).',
    cinemaLink: 'Explore Madar Cinema →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: 'LIVE · Constantine / Algiers',
    phoneAlert1: 'Algeria accelerates renewable energy & digital connectivity roadmap for 2027',
    phoneAlert2: 'Morning 8-language briefing: Maghreb, Sahel & global highlights',
    phoneAlert3: 'Saved for offline reading: Digital journalism standards in Algeria',
    featuresTitle: 'Madar Live Highlights',
    features: [
      {
        title: 'Smart Prioritized Alerts',
        desc: 'Subscribe selectively to national, economy, regional, or diplomatic flash updates.',
      },
      {
        title: '8-Language Briefings',
        desc: 'Switch seamlessly between Arabic, Amazigh (Tifinagh & Latin), English, French, Chinese, Spanish, and Turkish.',
      },
      {
        title: 'Saved Dossiers Vault',
        desc: 'Organize long-form investigations and reports inside your private reading queue.',
      },
      {
        title: 'Comfort & Offline Reading',
        desc: 'Optimized typography, Sepia/Dark comfort modes, and print-ready offline dossiers.',
      },
    ],
    honestyNote:
      'Transparency notice: Madar Live is currently a Beta showcase inside Madar Press with no fabricated store listings or live push-notification backend claims.',
    previewTabs: { alerts: 'Alerts', briefings: 'Briefings', offline: 'Saved' },
  },
  fr: {
    back: 'Retour à l’accueil',
    betaBadge: 'APERÇU BÊTA — Application compagnon Web',
    title: 'Application compagnon « Madar Live »',
    subtitle:
      'L’expérience mobile dédiée à Madar Press : alertes classées par priorité, briefings en 8 langues, dossiers enregistrés et lecture confortable.',
    installNote:
      'Aucun faux lien App Store ou Google Play — cette page présente l’aperçu Bêta honnête de l’application compagnon.',
    pwaCta: 'Enregistrer la notification Bêta',
    pwaSaved: 'Intérêt enregistré localement dans le navigateur (démo Bêta).',
    cinemaLink: 'Découvrir Madar Cinema →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: 'DIRECT · Constantine / Alger',
    phoneAlert1: 'L’Algérie accélère les énergies renouvelables et la connectivité 2027',
    phoneAlert2: 'Briefing matinal en 8 langues : Maghreb, Sahel et international',
    phoneAlert3: 'Enregistré hors ligne : journalisme numérique en Algérie',
    featuresTitle: 'Fonctionnalités clés',
    features: [
      {
        title: 'Alertes intelligentes',
        desc: 'Filtrez les notifications par rubrique : national, économie, local ou diplomatie.',
      },
      {
        title: 'Briefings en 8 langues',
        desc: 'Passez instantanément entre les 8 langues prises en charge par Madar Press.',
      },
      {
        title: 'Dossiers sauvegardés',
        desc: 'Conservez vos enquêtes et analyses dans votre liste de lecture personnelle.',
      },
      {
        title: 'Confort de lecture',
        desc: 'Modes clair, sépia et sombre avec réglage global de la taille du texte.',
      },
    ],
    honestyNote:
      'Transparence : Madar Live est un aperçu Bêta sans liens de boutiques fictifs ni promesse de téléchargement store actif.',
    previewTabs: { alerts: 'Alertes', briefings: 'Briefings', offline: 'Sauvegardés' },
  },
  zgh_tifinagh: {
    back: 'ⵓⵖⵓⵍ ⵖⵔ ⵜⴰⵙⵏⴰ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ',
    betaBadge: 'BETA — ⴰⵙⵏⴼⴰⵔ ⵏ ⵎⴰⴷⴰⵔ ⵍⴰⵢⴼ',
    title: 'ⴰⵙⵏⴰⵙ «ⵎⴰⴷⴰⵔ ⵍⴰⵢⴼ»',
    subtitle: 'ⵜⴰⵡⵍⴰⴼⵜ ⵏ ⵜⵉⵍⵉⴼⵓⵏ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ: ⵉⵏⵖⵎⵉⵙⵏ ⵙ 8 ⵏ ⵜⵓⵜⵍⴰⵢⵉⵏ ⴷ ⵓⵃⵟⵟⵓ ⵏ ⵉⵙⴰⵜⴰⵍⵏ.',
    installNote: 'ⵡⴰⵔ ⵉⵍⵍⵉ ⵓⵣⴷⴰⵢ ⵏ Play Store ⵏⵖ App Store — ⵜⴰⵙⵏⴰ ⴰⴷ ⵜⴳⴰ ⵜⴰⵡⵍⴰⴼⵜ ⵏ Beta.',
    pwaCta: 'ⵙⵎⴽⵜⵉ ⴰⵏⵏⴰⵢ ⵏ Beta',
    pwaSaved: 'ⵉⵜⵜⵓⵃⵟⵟⵓ ⵓⵎⵙⴰⵙⴰ ⵏⵏⴽ ⴳ ⵓⵎⵙⵙⴰⴽⵯ.',
    cinemaLink: 'ⵎⴰⴷⴰⵔ ⵙⵉⵏⵉⵎⴰ →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: 'LIVE · ⵇⵙⵏⵟⵉⵏⴰ / ⴷⵣⴰⵢⵔ',
    phoneAlert1: 'ⴷⵣⴰⵢⵔ ⵜⵙⵙⵉⴳⴳⵣ ⵜⵉⵣⵎⵎⴰⵔ ⵜⵉⵏⴰⴼⵓⵖⵉⵏ 2027',
    phoneAlert2: 'ⴰⵙⵉⵡⴹ ⵏ 8 ⵏ ⵜⵓⵜⵍⴰⵢⵉⵏ ⵅⴼ ⵜⵎⴰⵣⵖⴰ ⴷ ⵓⵎⴰⴹⴰⵍ',
    phoneAlert3: 'ⴰⴼⴰⵢⵍⵓ ⵉⵜⵜⵓⵃⵟⵟⵓⵏ ⵉ ⵜⵖⵔⵉ',
    featuresTitle: 'ⵜⵉⵎⵥⵍⴰⵢ',
    features: [
      { title: 'ⵉⵙⵉⵡⴹⵏ ⵉⵔⵓⵔⴰⴷⵏ', desc: 'ⵉⵙⵉⵡⴹⵏ ⵙ ⵜⵓⴳⴳⵓⵜ ⵏ ⵉⴳⵔⴰⵏ.' },
      { title: '8 ⵏ ⵜⵓⵜⵍⴰⵢⵉⵏ', desc: 'ⵜⴰⵎⴰⵣⵉⵖⵜ, ⵜⴰⵄⵕⴰⴱⵜ ⴷ ⵜⵓⵜⵍⴰⵢⵉⵏ ⵏ ⵓⵎⴰⴹⴰⵍ.' },
      { title: 'ⴰⵃⵟⵟⵓ ⵏ ⵉⵙⴰⵜⴰⵍⵏ', desc: 'ⵃⵟⵟⵓ ⵉⵎⴰⴳⵔⴰⴷⵏ ⵉ ⵜⵖⵔⵉ ⵜⴰⵏⴳⴳⴰⵔⵓⵜ.' },
      { title: 'ⵜⴰⵖⵔⵉ ⵜⴰⵎⵣⴷⴰⵖⵜ', desc: 'ⴰⵏⴰⵡ ⴰⵎⵍⵍⴰⵍ, ⵙⵉⴱⵢⴰ ⴷ ⵓⵙⵎⵖⵔ ⵏ ⵓⵙⴽⴽⵉⵍ.' },
    ],
    honestyNote: 'BETA: ⵡⴰⵔ ⵉⵍⵍⵉ ⵓⵣⴷⴰⵢ ⵏ ⵓⵙⵏⵓⴱⴳ ⵏ App Store ⵏⵖ Google Play.',
    previewTabs: { alerts: 'ⵉⵙⵉⵡⴹⵏ', briefings: 'ⵉⵎⵣⵡⴰ', offline: 'ⵉⵜⵜⵓⵃⵟⵟⵓⵏ' },
  },
  zgh_latin: {
    back: 'Uɣul ɣer usebter amezwaru',
    betaBadge: 'BETA — Asnas n Madar Live',
    title: 'Madar Live App',
    subtitle: 'Tajribat n tilifun n Madar Press: ilɣa s 8 n tutlayin d uḥraz n yisatalen.',
    installNote: 'Ulac izdayen n Play Store neɣ App Store — d tazwara n Beta kan.',
    pwaCta: 'Ḥrez alɣu n Beta',
    pwaSaved: 'Yettwakles deg yiminig-ik (Beta).',
    cinemaLink: 'Madar Cinema →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: 'LIVE · Qsenṭina / Dzayer',
    phoneAlert1: 'Dzayer tesnerni taẓwert tatrart akked uẓeṭṭa umḍin 2027',
    phoneAlert2: 'Asiwel n 8 n tutlayin: Tamazɣa, Saḥel d umaḍal',
    phoneAlert3: 'Yettwḥrez i tɣuri mebla internet',
    featuresTitle: 'Timahalin',
    features: [
      { title: 'Ilɣa iruraden', desc: 'Aferren n yisalan s yigrawen.' },
      { title: '8 n tutlayin', desc: 'Tamaziɣt, Taɛrabt, English, Français, 中文, ES, TR.' },
      { title: 'Aḥraz n yisatalen', desc: 'Ḥrez imagraden imeqranen.' },
      { title: 'Taɣuri taḥlawant', desc: 'Aḍris yeshel i tɣuri deg yiḍ neɣ ass.' },
    ],
    honestyNote: 'Askar n Beta: ulac izdayen n tḥuna n yisnasen.',
    previewTabs: { alerts: 'Ilɣa', briefings: 'Isiwalen', offline: 'Yettwḥrez' },
  },
  zh: {
    back: '返回首页',
    betaBadge: '测试版预览 — 配套 Web 应用',
    title: 'Madar Live 移动快讯应用',
    subtitle: 'Madar Press 配套移动端体验：分级突发提醒、8 语言简报、离线收藏阅读。',
    installNote: '当前无应用商店下载链接，本页面为 Beta 概念展示。',
    pwaCta: '记录测试版上线提醒',
    pwaSaved: '已在浏览器本地记录（Beta 演示）。',
    cinemaLink: '探索 Madar Cinema →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: '直播 · 君士坦丁 / 阿尔及尔',
    phoneAlert1: '阿尔及利亚加速推进 2027 可再生能源与数字互联计划',
    phoneAlert2: '8 语言晨间简报：马格里布、萨赫勒与国际动态',
    phoneAlert3: '已保存离线阅读：阿尔及利亚数字新闻标准',
    featuresTitle: '核心亮点',
    features: [
      { title: '智能分级提醒', desc: '按频道订阅重要突发资讯。' },
      { title: '8 语言简报', desc: '一键切换全部 8 种界面语言。' },
      { title: '专题收藏夹', desc: '随时保存深度调查与报告。' },
      { title: '护眼阅读', desc: '支持深色、护眼纸质色及字号缩放。' },
    ],
    honestyNote: '透明说明：Madar Live 目前仅为 Beta 演示界面，不包含虚假商店链接。',
    previewTabs: { alerts: '快讯', briefings: '简报', offline: '收藏' },
  },
  es: {
    back: 'Volver al inicio',
    betaBadge: 'VISTA BETA — App web complementaria',
    title: 'App complementaria «Madar Live»',
    subtitle:
      'Alertas prioritarias, resúmenes en 8 idiomas, dosieres guardados y lectura cómoda desde cualquier dispositivo.',
    installNote:
      'Sin enlaces ficticios a tiendas — vista previa Beta honesta de la experiencia móvil.',
    pwaCta: 'Guardar aviso Beta',
    pwaSaved: 'Guardado localmente en el navegador (demo Beta).',
    cinemaLink: 'Explorar Madar Cinema →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: 'EN VIVO · Constantina / Argel',
    phoneAlert1: 'Argelia acelera su hoja de ruta digital y energética 2027',
    phoneAlert2: 'Resumen matinal en 8 idiomas: Magreb, Sahel y mundo',
    phoneAlert3: 'Guardado sin conexión: periodismo digital en Argelia',
    featuresTitle: 'Funciones principales',
    features: [
      { title: 'Alertas inteligentes', desc: 'Filtra avisos por sección editorial.' },
      { title: 'Resúmenes en 8 idiomas', desc: 'Cambio instantáneo entre idiomas.' },
      { title: 'Dosieres guardados', desc: 'Organiza reportajes para leer después.' },
      { title: 'Lectura cómoda', desc: 'Modos claro, sepia y oscuro.' },
    ],
    honestyNote:
      'Transparencia: Madar Live es una vista previa Beta sin enlaces falsos de tiendas.',
    previewTabs: { alerts: 'Alertas', briefings: 'Resúmenes', offline: 'Guardados' },
  },
  tr: {
    back: 'Ana sayfaya dön',
    betaBadge: 'BETA ÖNİZLEME — Eşlikçi Web Uygulaması',
    title: '«Madar Live» Eşlikçi Uygulaması',
    subtitle:
      'Öncelikli son dakika uyarıları, 8 dilde özetler, kayıtlı dosyalar ve kesintisiz okuma deneyimi.',
    installNote:
      'Sahte mağaza bağlantısı yoktur — bu sayfa Beta konsept önizlemesidir.',
    pwaCta: 'Beta Bildirimini Kaydet',
    pwaSaved: 'Tarayıcınızda yerel olarak kaydedildi (Beta demo).',
    cinemaLink: 'Madar Cinema’yı Keşfet →',
    phoneHeader: 'Madar Live',
    phoneLiveLabel: 'CANLI · Konstantin / Cezayir',
    phoneAlert1: 'Cezayir 2027 yenilenebilir enerji ve dijital bağlantı hedeflerini hızlandırıyor',
    phoneAlert2: '8 dilde sabah özeti: Mağrip, Sahel ve dünya gündemi',
    phoneAlert3: 'Çevrimdışı okuma için kaydedildi: Cezayir’de dijital gazetecilik',
    featuresTitle: 'Öne Çıkan Özellikler',
    features: [
      { title: 'Akıllı Uyarılar', desc: 'Bölüm bazlı anlık bildirim kontrolü.' },
      { title: '8 Dilde Özetler', desc: 'Tüm platform dilleri arasında anında geçiş.' },
      { title: 'Kayıtlı Dosyalar', desc: 'Uzun araştırmaları listenizde saklayın.' },
      { title: 'Konforlu Okuma', desc: 'Açık, sepya ve koyu okuma modları.' },
    ],
    honestyNote:
      'Şeffaflık notu: Madar Live şu an sahte mağaza bağlantısı içermeyen bir Beta önizlemesidir.',
    previewTabs: { alerts: 'Uyarılar', briefings: 'Özetler', offline: 'Kayıtlı' },
  },
};

function MadarLiveLogoSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12 shrink-0"
      aria-label="Madar Live Logo"
      role="img"
    >
      <rect width="64" height="64" rx="16" fill="#0f172a" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#0ea5e9" strokeWidth="2.5" opacity="0.35" />
      <circle cx="32" cy="32" r="14" fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.7" />
      <circle cx="32" cy="32" r="7" fill="#ef4444" />
      <circle cx="49" cy="15" r="4" fill="#38bdf8" />
    </svg>
  );
}

export function MadarLivePage({
  language,
  onBackHome,
  onOpenCinema,
}: MadarLivePageProps) {
  const c = LIVE_COPY[language] || LIVE_COPY.ar;
  const [previewTab, setPreviewTab] = useState<'alerts' | 'briefings' | 'offline'>('alerts');
  const [savedNotice, setSavedNotice] = useState(false);

  const featureIcons = [BellRing, Globe2, Bookmark, WifiOff];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>{c.back}</span>
        </button>

        {onOpenCinema && (
          <button
            type="button"
            onClick={onOpenCinema}
            className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
          >
            {c.cinemaLink}
          </button>
        )}
      </div>

      {/* Hero Showcase */}
      <section className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-700/60 text-sky-300 text-[11px] font-bold">
            <Radio className="w-3.5 h-3.5 animate-pulse text-red-400" />
            <span>{c.betaBadge}</span>
          </div>

          <div className="flex items-center gap-4">
            <MadarLiveLogoSvg />
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {c.title}
              </h1>
              <p className="text-xs text-sky-400 font-semibold mt-1">
                مدار برس · Companion Experience 2027
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {c.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSavedNotice(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>{c.pwaCta}</span>
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                <span>{c.pwaSaved}</span>
              </span>
            )}
          </div>

          <p className="text-[11px] text-slate-400 border-s-2 border-amber-500 ps-3 leading-relaxed">
            {c.installNote}
          </p>
        </div>

        {/* Interactive Phone Mockup */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[300px] rounded-[2rem] border-4 border-slate-700 bg-slate-900 shadow-2xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-extrabold text-white">
                  {c.phoneHeader}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-sky-400">
                8 LANG
              </span>
            </div>

            <div className="text-[10px] font-bold text-red-400 flex items-center gap-1">
              <Zap className="w-3 h-3" />
              <span>{c.phoneLiveLabel}</span>
            </div>

            <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[10px] font-bold">
              {(['alerts', 'briefings', 'offline'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPreviewTab(tab)}
                  className={`py-1 rounded cursor-pointer transition-colors ${
                    previewTab === tab
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {c.previewTabs[tab]}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 min-h-[170px]">
              {previewTab === 'alerts' && (
                <>
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-1">
                    <span className="text-[9px] font-bold text-red-400">09:42 · DZ</span>
                    <p className="text-xs font-semibold text-slate-100 leading-snug">
                      {c.phoneAlert1}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/70 space-y-1">
                    <span className="text-[9px] font-bold text-sky-400">08:15 · MAGHREB</span>
                    <p className="text-xs text-slate-200 leading-snug">
                      {c.phoneAlert2}
                    </p>
                  </div>
                </>
              )}
              {previewTab === 'briefings' && (
                <div className="p-3 rounded-xl bg-sky-950/60 border border-sky-800/70 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-sky-300">
                    <Headphones className="w-3.5 h-3.5" />
                    <span>AR · ⵜⴰⵎⴰⵣⵉⵖⵜ · EN · FR</span>
                  </div>
                  <p className="text-xs text-slate-100 leading-relaxed">
                    {c.phoneAlert2}
                  </p>
                </div>
              )}
              {previewTab === 'offline' && (
                <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-800/70 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-300">
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>OFFLINE READY</span>
                  </div>
                  <p className="text-xs text-slate-100 leading-relaxed">
                    {c.phoneAlert3}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {c.featuresTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {c.features.map((feat, idx) => {
            const Icon = featureIcons[idx] || BellRing;
            return (
              <div
                key={feat.title}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex items-center justify-center text-sky-700 dark:text-sky-400">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparency Footer Box */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
        <p>{c.honestyNote}</p>
      </div>
    </div>
  );
}
