import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Landmark,
  Radio,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  FEATURES_2027_COPY,
  PaymentMethodId,
  getOfficialGatewayUrl,
} from '../config/features2027';
import { LANGUAGE_OPTIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';
import {
  DjezzyCashBrandLogo,
  EdahabiaBrandLogo,
  VisaBrandLogo,
} from './PaymentBrandLogos';

interface ExclusiveNewsDeskProps {
  language: LanguageCode;
}

function renderBrandLogo(id: PaymentMethodId, className = 'h-7 w-auto') {
  if (id === 'visa') return <VisaBrandLogo className={className} />;
  if (id === 'edahabia') return <EdahabiaBrandLogo className={className} />;
  return <DjezzyCashBrandLogo className={className} />;
}

export function ExclusiveNewsDesk({ language }: ExclusiveNewsDeskProps) {
  const c = FEATURES_2027_COPY[language] || FEATURES_2027_COPY.ar;
  const dir =
    LANGUAGE_OPTIONS.find((item) => item.code === language)?.dir || 'rtl';

  const [open, setOpen] = useState(false);
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState(c.sectors[0]);
  const [tier, setTier] = useState(c.tiers[0].id);
  const [selectedGateway, setSelectedGateway] = useState<PaymentMethodId>('edahabia');
  const [brief, setBrief] = useState('');
  const [redirectNotice, setRedirectNotice] = useState<{
    label: string;
    url: string;
  } | null>(null);

  const activeGatewayItem =
    c.paymentMethods.find((pm) => pm.id === selectedGateway) || c.paymentMethods[0];
  const activeGatewayUrl = getOfficialGatewayUrl(selectedGateway);

  const handleLogAndConfirmRedirect = (pmId: PaymentMethodId, label: string, url: string) => {
    setRedirectNotice({ label, url });
    // Best-effort non-blocking intent log (never blocks the official external gateway link)
    if (organization.trim() && email.trim()) {
      fetch('/api/exclusive-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organization: organization.trim(),
          email: email.trim(),
          sector,
          tier,
          paymentMethod: pmId,
          brief: brief.trim(),
          language,
        }),
      }).catch(() => {
        // ignore offline logging errors
      });
    }
  };

  return (
    <>
      {/* Top-of-Homepage Exclusive News Desk — APS Partnership & 3 Official Payment Gateways */}
      <section
        aria-label={c.deskTitle}
        className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white p-4 sm:p-5 shadow-xl shadow-slate-950/15 backdrop-blur-md space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-sky-400">
                <Radio className="w-3.5 h-3.5 animate-pulse shrink-0" />
                <span>{c.deskBadge}</span>
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-400/20 border border-amber-300/40 text-amber-200">
                <span>BETA · تجريبي</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                <Landmark className="w-3 h-3 shrink-0" />
                <span>{c.deskApsTag}</span>
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-snug">
              {c.deskTitle}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              {c.deskSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setRedirectNotice(null);
                setOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-extrabold transition-all shadow-md shadow-sky-500/20 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{c.deskCta}</span>
            </button>
          </div>
        </div>

        {/* Directly Visible 3 Official Payment Gateways with Brand Logos */}
        <div className="pt-3 border-t border-white/10 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
            <span className="font-bold text-slate-200">{c.deskDirectPayHeading}</span>
            <span className="text-[10.5px] text-slate-400">{c.deskDemoNotice}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {c.paymentMethods.map((pm) => {
              const url = getOfficialGatewayUrl(pm.id);
              return (
                <a
                  key={pm.id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleLogAndConfirmRedirect(pm.id, pm.label, url)}
                  className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-sky-400/60 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="shrink-0 bg-white rounded-lg p-1 shadow-xs flex items-center justify-center min-w-[60px] h-9">
                      {renderBrandLogo(pm.id, 'h-7 w-auto max-w-[82px]')}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {pm.label}
                      </p>
                      <p className="text-[10px] text-slate-300 truncate">
                        {pm.payBtnLabel}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-sky-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </a>
              );
            })}
          </div>

          {redirectNotice && !open && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-[11px] text-emerald-200">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {c.deskRedirectNotice} <strong>{redirectNotice.label}</strong>
                </span>
              </span>
              <span dir="ltr" className="font-mono text-[10px] text-emerald-300/90">
                {redirectNotice.url}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Licensing Details & Official Payment Gateway Redirect Modal */}
      {open && (
        <div
          dir={dir}
          role="dialog"
          aria-modal="true"
          aria-label={c.deskModalTitle}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            <div className="px-5 py-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-emerald-400">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>{c.deskApsTag}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold">{c.deskModalTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={c.deskClose}
                className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200 text-[11.5px] font-semibold flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
                <span>{c.deskDemoNotice}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {c.deskOrgLabel}
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="APS / ENTV / Channel"
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {c.deskEmailLabel}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="desk@channel.dz"
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {c.deskSectorLabel}
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                  >
                    {c.sectors.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {c.deskBriefLabel}
                  </label>
                  <input
                    type="text"
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs"
                  />
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {c.deskTierLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {c.tiers.map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => setTier(tr.id)}
                      className={`p-2.5 rounded-lg border text-start cursor-pointer transition-colors ${
                        tier === tr.id
                          ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                      }`}
                    >
                      <p className="font-bold text-[11px]">{tr.label}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {tr.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Exactly 3 Official Payment Gateways with Brand Logos */}
              <div>
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {c.deskPaymentLabel}
                </p>
                <div className="space-y-2">
                  {c.paymentMethods.map((pm) => {
                    const selected = selectedGateway === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setSelectedGateway(pm.id)}
                        className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-start transition-all cursor-pointer ${
                          selected
                            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-1 ring-emerald-500/40'
                            : 'border-slate-200 dark:border-slate-700 hover:border-sky-400'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="bg-white rounded-md p-1 border border-slate-200 dark:border-slate-700 shrink-0">
                            {renderBrandLogo(pm.id, 'h-7 w-auto')}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-xs text-slate-900 dark:text-white truncate">
                              {pm.label}
                            </p>
                            <p className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">
                              {pm.sub}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-[10.5px] font-bold px-2.5 py-1 rounded-md shrink-0 ${
                            selected
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {pm.payBtnLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {redirectNotice && (
                <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-[11px] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {c.deskRedirectNotice} <strong>{redirectNotice.label}</strong>
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <a
                  href={activeGatewayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleLogAndConfirmRedirect(
                      selectedGateway,
                      activeGatewayItem.label,
                      activeGatewayUrl
                    )
                  }
                  className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <span>{c.deskGoToGatewayBtn} ({activeGatewayItem.label})</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {c.deskClose}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
