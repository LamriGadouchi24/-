import { Calendar, ExternalLink, GraduationCap, Megaphone, Users } from 'lucide-react';
import { LanguageCode } from '../types/news';

interface NationalDevelopmentsSectionProps {
  language: LanguageCode;
}

interface NationalSpotlightCopy {
  sectionTitle: string;
  sectionSubtitle: string;
  youthBadge: string;
  youthTitle: string;
  youthDesc: string;
  prevTermLabel: string;
  prevTermValue: string;
  newTermLabel: string;
  newTermValue: string;
  termDurationNote: string;
  youthPortalCta: string;
  bacBadge: string;
  bacTitle: string;
  bacDesc: string;
  onecBtnLabel: string;
  ministryBtnLabel: string;
}

const SPOTLIGHT_COPY: Record<LanguageCode, NationalSpotlightCopy> = {
  ar: {
    sectionTitle: 'مستجدات وطنية بارزة — الجزائر 2027',
    sectionSubtitle: 'تغطية مواكبة للمواعيد الوطنية الكبرى والمنصات الرقمية الرسمية',
    youthBadge: 'إعلان وطني · المجلس الأعلى للشباب',
    youthTitle: 'انطلاق الترشح لانتخاب أعضاء المجلس الأعلى للشباب — العهدة الجديدة 2027–2032',
    youthDesc:
      'فتح باب التسجيل والترشح لتمثيل شباب الولايات في العهدة الجديدة للمجلس الأعلى للشباب، امتداداً للمسار المؤسساتي لتعزيز مشاركة الشباب في الحياة العامة وصناعة القرار.',
    prevTermLabel: 'العهدة السابقة',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'العهدة الجديدة',
    newTermValue: '2027 – 2032',
    termDurationNote: 'مدة العهدة الانتخابية: 5 سنوات كاملة',
    youthPortalCta: 'المنصة الرسمية (csj.gov.dz)',
    bacBadge: 'تربية وتعليم · بكالوريا 2027',
    bacTitle: 'تسجيلات الأحرار في بكالوريا 2027',
    bacDesc:
      'يمكن للمترشحين الأحرار الاطلاع على شروط التسجيل وتأكيد ملفاتهم ومتابعة الإعلانات الرسمية لامتحان شهادة البكالوريا دورة 2027 عبر البوابتين الرسميتين المعتمدتين.',
    onecBtnLabel: 'موقع الديوان الوطني للامتحانات والمسابقات (ONEC)',
    ministryBtnLabel: 'موقع وزارة التربية الوطنية',
  },
  zgh_tifinagh: {
    sectionTitle: 'ⵉⵙⴰⵍⵏ ⵉⵏⴰⵎⵓⵔⵏ ⵉⵎⵇⵔⴰⵏⵏ — ⴷⵣⴰⵢⵔ 2027',
    sectionSubtitle: 'ⴰⵙⵏⵓⴱⴳ ⵏ ⵉⵎⵓⵙⵙⵓⵜⵏ ⵉⵏⴰⵎⵓⵔⵏ ⴷ ⵜⵡⵡⵓⵔⴰ ⵜⵓⵏⵚⵉⴱⵉⵏ',
    youthBadge: 'ⴰⵍⵖⵓ ⴰⵏⴰⵎⵓⵔ · ⴰⵙⵇⵇⵉⵎ ⵓⵏⵏⵉⴳ ⵏ ⵉⵄⵔⵔⵉⵎⵏ',
    youthTitle: 'ⴰⵔⵥⴰⵎ ⵏ ⵓⵙⵜⴰⵢ ⵏ ⵉⴳⵎⴰⵎⵏ ⵏ ⵓⵙⵇⵇⵉⵎ ⵓⵏⵏⵉⴳ ⵏ ⵉⵄⵔⵔⵉⵎⵏ — 2027–2032',
    youthDesc:
      'ⴰⵔⵥⴰⵎ ⵏ ⵓⵙⵉⴳⴳⵣ ⵉ ⵓⵙⵎⴷⵢⴰ ⵏ ⵉⵄⵔⵔⵉⵎⵏ ⵏ ⵜⵡⵉⵍⴰⵢⵉⵏ ⴳ ⵜⵎⵜⵜⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ (5 ⵉⵙⴳⴳⵯⴰⵙⵏ).',
    prevTermLabel: 'ⵜⴰⵎⵜⵜⴰ ⵜⴰⵣⵡⴰⵔⵜ',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'ⵜⴰⵎⵜⵜⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ',
    newTermValue: '2027 – 2032',
    termDurationNote: 'ⵜⴰⵏⵣⴰⴳⵜ: 5 ⵉⵙⴳⴳⵯⴰⵙⵏ',
    youthPortalCta: 'ⵜⴰⵡⵡⵓⵔⵜ ⵜⵓⵏⵚⵉⴱⵜ (csj.gov.dz)',
    bacBadge: 'ⴰⵙⵙⵍⵎⴷ · ⴱⴰⴽ 2027',
    bacTitle: 'ⵉⵙⵉⴳⴳⵣⵏ ⵏ ⵉⵎⵣⴷⴰⵖⵏ ⵉⵍⴻⵍⵍⵉⵢⵏ — ⴱⴰⴽ 2027',
    bacDesc:
      'ⵉⵎⵙⵜⴰⵢⵏ ⵉⵍⴻⵍⵍⵉⵢⵏ ⵣⵎⵔⵏ ⴰⴷ ⵙⵉⴳⴳⵣⵏ ⴷ ⴰⴷ ⴹⴼⵕⵏ ⵉⵙⴰⵍⵏ ⵓⵏⵚⵉⴱⵏ ⵙⴳ ⵜⵡⵡⵓⵔⴰ ⵜⵓⵏⵚⵉⴱⵉⵏ.',
    onecBtnLabel: 'ONEC (bac.onec.dz)',
    ministryBtnLabel: 'ⵜⴰⵎⴰⵡⴰⵙⵜ ⵏ ⵓⵙⵙⵍⵎⴷ ⴰⵏⴰⵎⵓⵔ',
  },
  zgh_latin: {
    sectionTitle: 'Isallen iɣelnawen imeqqranen — Dzayer 2027',
    sectionSubtitle: 'Aḍfar n yisihar iɣelnawen d tɣerɣarin tunṣibin',
    youthBadge: 'Alɣu aɣelnaw · Asqamu Unnig n Yilmeẓyen',
    youthTitle: 'Alday n yisutren i tefranin n Usqamu Unnig n Yilmeẓyen — 2027–2032',
    youthDesc:
      'Alday n usekles i yilmeẓyen n twilayin deg tuzzya tamaynut n 5 n yiseggasen.',
    prevTermLabel: 'Tuzzya taqburt',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'Tuzzya tamaynut',
    newTermValue: '2027 – 2032',
    termDurationNote: 'Tanzagt: 5 n yiseggasen',
    youthPortalCta: 'Taɣerɣart tunṣibt (csj.gov.dz)',
    bacBadge: 'Asegmi · Bac 2027',
    bacTitle: 'Asekles n yimazwaren ilelliyen — Bac 2027',
    bacDesc:
      'Imazwaren ilelliyen zemren ad sseklsen yerna ad ḍefren ilɣa tunṣibin s tewwura tunṣibin.',
    onecBtnLabel: 'ONEC (bac.onec.dz)',
    ministryBtnLabel: 'Aɣlif n Usegmi Aɣelnaw',
  },
  en: {
    sectionTitle: 'Key National Developments — Algeria 2027',
    sectionSubtitle: 'Spotlighting major civic milestones and official digital portals',
    youthBadge: 'National Announcement · Superior Council of Youth',
    youthTitle: 'Nominations Open for Algeria’s Superior Council of Youth — 2027–2032 Term',
    youthDesc:
      'Official registration has opened for electing provincial youth representatives to Algeria’s Superior Council of Youth (CSJ), advancing institutional youth participation across all wilayas.',
    prevTermLabel: 'Previous Term',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'New Term',
    newTermValue: '2027 – 2032',
    termDurationNote: 'Mandate duration: 5-year term',
    youthPortalCta: 'Official Portal (csj.gov.dz)',
    bacBadge: 'Education · Baccalauréat 2027',
    bacTitle: 'Baccalauréat 2027 — Free / Private Candidates Registration',
    bacDesc:
      'Private candidates preparing for the 2027 Baccalauréat exam can verify eligibility, complete registration steps, and follow official updates via the two official national portals below.',
    onecBtnLabel: 'National Office of Exams & Contests (ONEC)',
    ministryBtnLabel: 'Ministry of National Education',
  },
  fr: {
    sectionTitle: 'Actualités nationales phares — Algérie 2027',
    sectionSubtitle: 'Suivi des échéances nationales majeures et portails officiels',
    youthBadge: 'Annonce nationale · Conseil Supérieur de la Jeunesse',
    youthTitle: 'Ouverture des candidatures au Conseil Supérieur de la Jeunesse — Mandat 2027–2032',
    youthDesc:
      'Lancement officiel des inscriptions pour l’élection des membres représentant la jeunesse des wilayas au sein du Conseil Supérieur de la Jeunesse (CSJ).',
    prevTermLabel: 'Mandat précédent',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'Nouveau mandat',
    newTermValue: '2027 – 2032',
    termDurationNote: 'Durée du mandat : 5 ans',
    youthPortalCta: 'Plateforme officielle (csj.gov.dz)',
    bacBadge: 'Éducation · Baccalauréat 2027',
    bacTitle: 'Inscriptions des candidats libres — Baccalauréat 2027',
    bacDesc:
      'Les candidats libres au Baccalauréat 2027 peuvent consulter les modalités officielles et suivre les inscriptions via les deux portails institutionnels ci-dessous.',
    onecBtnLabel: 'Office National des Examens et Concours (ONEC)',
    ministryBtnLabel: 'Ministère de l’Éducation Nationale',
  },
  zh: {
    sectionTitle: '国家重要动态 — 阿尔及利亚 2027',
    sectionSubtitle: '聚焦国家重大日程与官方数字服务门户',
    youthBadge: '国家公告 · 青年最高委员会',
    youthTitle: '阿尔及利亚青年最高委员会新成员选举提名启动 — 2027–2032 任期',
    youthDesc:
      '全国各省青年代表新一届选举登记正式启动，进一步巩固青年参与公共事务与国家决策的制度化渠道。',
    prevTermLabel: '上一任期',
    prevTermValue: '2021 – 2026',
    newTermLabel: '新一任期',
    newTermValue: '2027 – 2032',
    termDurationNote: '任期时长：5 年',
    youthPortalCta: '官方平台 (csj.gov.dz)',
    bacBadge: '教育动态 · 2027 高考',
    bacTitle: '2027 年阿尔及利亚高考社会考生报名',
    bacDesc:
      '社会考生（自由报考者）可通过以下两个官方门户查询 2027 年高考报名要求及官方通知。',
    onecBtnLabel: '国家考试与竞赛办公室 (ONEC)',
    ministryBtnLabel: '阿尔及利亚国民教育部',
  },
  es: {
    sectionTitle: 'Novedades nacionales destacadas — Argelia 2027',
    sectionSubtitle: 'Cobertura de los grandes hitos nacionales y portales oficiales',
    youthBadge: 'Anuncio nacional · Consejo Superior de la Juventud',
    youthTitle: 'Apertura de candidaturas al Consejo Superior de la Juventud — Mandato 2027–2032',
    youthDesc:
      'Se abre oficialmente el registro para elegir a los representantes juveniles de las provincias para el nuevo mandato de 5 años.',
    prevTermLabel: 'Mandato anterior',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'Nuevo mandato',
    newTermValue: '2027 – 2032',
    termDurationNote: 'Duración del mandato: 5 años',
    youthPortalCta: 'Portal oficial (csj.gov.dz)',
    bacBadge: 'Educación · Bachillerato 2027',
    bacTitle: 'Inscripciones de candidatos libres — Bachillerato 2027',
    bacDesc:
      'Los candidatos libres del Bachillerato 2027 pueden acceder directamente a las dos plataformas oficiales acreditadas.',
    onecBtnLabel: 'Oficina Nacional de Exámenes y Concursos (ONEC)',
    ministryBtnLabel: 'Ministerio de Educación Nacional',
  },
  tr: {
    sectionTitle: 'Öne Çıkan Ulusal Gelişmeler — Cezayir 2027',
    sectionSubtitle: 'Önemli ulusal takvimler ve resmî dijital portallar',
    youthBadge: 'Ulusal Duyuru · Yüksek Gençlik Konseyi',
    youthTitle: 'Yüksek Gençlik Konseyi Üyelik Seçimi Adaylıkları Başladı — 2027–2032 Dönemi',
    youthDesc:
      'Vilayet gençlik temsilcilerinin seçileceği 5 yıllık yeni dönem için resmî adaylık ve kayıt süreci açıldı.',
    prevTermLabel: 'Önceki Dönem',
    prevTermValue: '2021 – 2026',
    newTermLabel: 'Yeni Dönem',
    newTermValue: '2027 – 2032',
    termDurationNote: 'Görev süresi: 5 yıl',
    youthPortalCta: 'Resmî Platform (csj.gov.dz)',
    bacBadge: 'Eğitim · Bakalorya 2027',
    bacTitle: 'Bakalorya 2027 — Bağımsız Aday Kayıtları',
    bacDesc:
      '2027 Bakalorya sınavına dışarıdan katılacak adaylar aşağıdaki iki resmî portaldan kayıt ve duyurulara ulaşabilir.',
    onecBtnLabel: 'Ulusal Sınav ve Yarışmalar Ofisi (ONEC)',
    ministryBtnLabel: 'Millî Eğitim Bakanlığı',
  },
};

export function NationalDevelopmentsSection({
  language,
}: NationalDevelopmentsSectionProps) {
  const c = SPOTLIGHT_COPY[language] || SPOTLIGHT_COPY.ar;

  return (
    <section
      aria-label={c.sectionTitle}
      className="space-y-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1">
            <Megaphone className="w-3.5 h-3.5" />
            <span>{c.sectionSubtitle}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            {c.sectionTitle}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Superior Council of Youth (CSJ) New Term Elections 2027–2032 */}
        <article className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
          <div className="relative aspect-[16/9] bg-emerald-950 overflow-hidden">
            <img
              src="/assets/aistudio/images_0b8da478.jpeg"
              alt={c.youthTitle}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>{c.youthBadge}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {c.youthTitle}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {c.youthDesc}
              </p>

              {/* Term Duration Calculation Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {c.prevTermLabel}
                  </span>
                  <span dir="ltr" className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 font-mono">
                    {c.prevTermValue}
                  </span>
                </div>

                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    {c.newTermLabel}
                  </span>
                  <span dir="ltr" className="text-xs sm:text-sm font-extrabold text-emerald-900 dark:text-emerald-200 font-mono">
                    {c.newTermValue}
                  </span>
                </div>
              </div>

              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{c.termDurationNote}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <a
                href="https://csj.gov.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
              >
                <span>{c.youthPortalCta}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </article>

        {/* 2. Baccalauréat 2027 Free / Private Candidates Registration */}
        <article className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
          <div className="relative aspect-[16/9] bg-teal-950 overflow-hidden">
            <img
              src="/assets/aistudio/Dzds.dz_00long-1024x538_3402ade7.webp"
              alt={c.bacTitle}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-[11px] font-bold text-teal-800 dark:text-teal-300">
                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                <span>{c.bacBadge}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {c.bacTitle}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {c.bacDesc}
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <a
                href="https://bac.onec.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold transition-colors"
              >
                <span>{c.onecBtnLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href="https://www.education.gov.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-teal-700 dark:border-teal-500 text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-xs font-bold transition-colors"
              >
                <span>{c.ministryBtnLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
