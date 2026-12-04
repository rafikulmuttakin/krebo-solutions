import React, { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { SERVICES_DATA } from '../data/content';
import { DomainId, Lang } from '../types';
import { BudgetPicker, getBudgetSummaryLabel } from './BudgetPicker';
import { Reveal } from './MotionReveal';
import { SectionHeader } from './SectionHeader';

interface ServicesAndEstimatorProps {
  lang: Lang;
  selectedModules: DomainId[];
  onToggleModule: (id: DomainId) => void;
  onClearModules: () => void;
}

type ScaleType = 'umkm' | 'bisnis' | 'enterprise';

export const ServicesAndEstimator: React.FC<ServicesAndEstimatorProps> = ({
  lang,
  selectedModules,
  onToggleModule,
  onClearModules,
}) => {
  const [scale, setScale] = useState<ScaleType>('bisnis');
  const [copied, setCopied] = useState(false);
  const [customRequestActive, setCustomRequestActive] = useState(false);
  const [customRequestText, setCustomRequestText] = useState('');
  const [budgetId, setBudgetId] = useState('flexible');
  const [customBudget, setCustomBudget] = useState('');

  const mult = scale === 'umkm' ? 0.75 : scale === 'bisnis' ? 1 : 1.5;
  const chosen = SERVICES_DATA.filter((s) => selectedModules.includes(s.id));
  const discount = chosen.length >= 2 ? 0.9 : 1;

  const minPrice = Math.round(chosen.reduce((a, s) => a + s.priceJuta[0] * mult, 0) * discount * 10) / 10;
  const maxPrice = Math.round(chosen.reduce((a, s) => a + s.priceJuta[1] * mult, 0) * discount * 10) / 10;

  const formatNum = (val: number) =>
    Number.isInteger(val)
      ? String(val)
      : lang === 'id'
        ? String(val).replace('.', ',')
        : String(val);

  const minWeeks = chosen.length
    ? Math.max(1, Math.round(chosen.reduce((a, s) => a + s.weeks[0], 0) * 0.7))
    : 0;
  const maxWeeks = chosen.length
    ? Math.max(2, Math.round(chosen.reduce((a, s) => a + s.weeks[1], 0) * 0.75))
    : 0;

  const scaleNames: Record<ScaleType, { id: string; en: string; shortId: string; shortEn: string }> = {
    umkm: { id: 'UMKM / Pemula', en: 'Starter / SME', shortId: 'UMKM', shortEn: 'Starter' },
    bisnis: { id: 'Bisnis Berkembang', en: 'Growing Business', shortId: 'Bisnis', shortEn: 'Business' },
    enterprise: { id: 'Perusahaan / Cabang', en: 'Multi-Branch / Corp', shortId: 'Perusahaan', shortEn: 'Enterprise' },
  };

  const hasCustomRequest = customRequestActive && customRequestText.trim().length > 0;
  const hasAnySelection = chosen.length > 0 || customRequestActive || budgetId !== 'flexible';
  const budgetSummary = getBudgetSummaryLabel(lang, budgetId, customBudget);
  const startupIdeaPresets =
    lang === 'id'
      ? ['MVP Aplikasi Startup', 'Web Portal SaaS / Internal', 'Otomasi Operasional AI', 'Integrasi Multi-Sistem']
      : ['Startup MVP App', 'SaaS / Internal Portal', 'AI Ops Automation', 'System Integrations'];

  const quoteSummary =
    lang === 'id'
      ? `Halo! Saya ingin mengajukan kebutuhan sistem bisnis / startup:\n• Skala Usaha: ${scaleNames[scale].id}\n• Target Budget: ${budgetSummary}\n• Layanan Dipilih: ${
          chosen.length ? chosen.map((c) => c.title.id).join(', ') : hasCustomRequest ? 'Request Custom Bisnis / Startup' : 'Diskusi / Custom'
        }${
          customRequestActive
            ? `\n• Detail Kebutuhan Custom: ${customRequestText.trim() || '(Akan dijelaskan saat chat)'}`
            : ''
        }\n• Perkiraan Standar Modul: ${
          chosen.length > 0
            ? `Rp ${formatNum(minPrice)} jt – Rp ${formatNum(maxPrice)} jt (${minWeeks}–${maxWeeks} minggu)`
            : 'Disesuaikan dengan target budget di atas'
        }\n\nMohon rekomendasi & rincian penawarannya.`
      : `Hello! I would like to discuss a business / startup tech project:\n• Business Scale: ${scaleNames[scale].en}\n• Target Budget: ${budgetSummary}\n• Selected Services: ${
          chosen.length ? chosen.map((c) => c.title.en).join(', ') : hasCustomRequest ? 'Custom Startup / Business Request' : 'Custom Scope'
        }${
          customRequestActive
            ? `\n• Custom Scope Notes: ${customRequestText.trim() || '(Will explain via chat)'}`
            : ''
        }\n• Standard Ballpark: ${
          chosen.length > 0
            ? `IDR ${formatNum(minPrice)}M – ${formatNum(maxPrice)}M (${minWeeks}–${maxWeeks} weeks)`
            : 'Tailored to target budget above'
        }\n\nPlease share recommended steps.`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(quoteSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-16 border-b border-slate-200 bg-[#f4f2f4] py-10 sm:py-14 lg:py-16 dark:border-slate-800/80 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'id' ? 'LAYANAN, CUSTOM STARTUP & BUDGET' : 'SERVICES, STARTUP SCOPE & BUDGET'}
          title={
            lang === 'id'
              ? 'Pilih Layanan atau Request Sesuai Kebutuhan & Budget'
              : 'Pick Services or Request Tailored Startup Scope & Budget'
          }
          subtitle={
            lang === 'id'
              ? 'Centang modul yang dibutuhkan (pilih 2+ hemat 10%), atau ajukan request custom bisnis & startup sesuai target anggaran Anda.'
              : 'Select ready modules (bundle 2+ for 10% off) or request a custom business/startup solution tailored to your target budget.'
          }
        />

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-12">
          {/* Raised Services Checklist Cards */}
          <Reveal delayMs={60} className="grid min-w-0 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {SERVICES_DATA.map((service) => {
              const active = selectedModules.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onToggleModule(service.id)}
                  className={`surface-card-sm flex h-full w-full min-w-0 flex-col justify-between p-4 text-left transition-all duration-300 ease-soft hover:-translate-y-0.5 active:scale-[0.99] ${
                    active
                      ? 'border-maroon-600 ring-2 ring-maroon-600/20 shadow-[0_14px_28px_-8px_rgba(92,0,23,0.18)]'
                      : 'hover:border-maroon-300 hover:shadow-[0_16px_32px_-8px_rgba(15,23,42,0.16)]'
                  }`}
                >
                  <div className="min-w-0 w-full">
                    <div className="flex items-start justify-between gap-2.5">
                      <h3 className="min-w-0 break-words text-sm font-extrabold leading-snug text-slate-900 dark:text-white">
                        {service.title[lang]}
                      </h3>
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                          active
                            ? 'border-maroon-600 bg-maroon-600 text-white'
                            : 'border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.plainBenefit[lang]}
                    </p>
                  </div>
                  <div className="mt-3.5 flex w-full min-w-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] dark:border-slate-800">
                    <span className="min-w-0 break-words font-medium leading-snug text-slate-400">
                      {service.examples[lang]}
                    </span>
                    <span className="shrink-0 rounded-md bg-maroon-50 px-2 py-0.5 font-bold text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-300">
                      {service.weeks[0]}–{service.weeks[1]} {lang === 'id' ? 'mgg' : 'wks'}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Raised Menu Request Khusus Bisnis & Startup */}
            <div
              className={`surface-card-sm min-w-0 p-4 transition-all duration-300 ease-soft sm:col-span-2 ${
                customRequestActive
                  ? 'border-maroon-600 ring-2 ring-maroon-600/20'
                  : 'border-dashed border-maroon-400/80 bg-white hover:border-maroon-500 dark:border-maroon-500/40 dark:bg-slate-900'
              }`}
            >
              <button
                type="button"
                onClick={() => setCustomRequestActive(!customRequestActive)}
                className="flex min-h-[44px] w-full items-start justify-between gap-3 text-left"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-extrabold text-maroon-600 dark:text-maroon-300">
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>
                      {lang === 'id'
                        ? 'Request Kebutuhan Bisnis & Startup (Custom)'
                        : 'Custom Startup & Business Request'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'id'
                      ? 'Ketuk untuk menjelaskan ide startup, MVP, atau kebutuhan sistem bisnis khusus Anda.'
                      : 'Tap to describe your custom startup MVP, internal platform, or tailored workflow.'}
                  </p>
                </div>
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                    customRequestActive
                      ? 'border-maroon-600 bg-maroon-600 text-white'
                      : 'border-maroon-300 bg-white dark:border-maroon-700 dark:bg-slate-900'
                  }`}
                >
                  {customRequestActive && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>

              {customRequestActive && (
                <div className="animate-panel-in mt-3 space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {startupIdeaPresets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setCustomRequestText(preset)}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:border-maroon-400 hover:bg-maroon-50/50 hover:text-maroon-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                      >
                        + {preset}
                      </button>
                    ))}
                  </div>
                  <label
                    htmlFor="custom-service-req"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'id'
                      ? 'Tuliskan kebutuhan bisnis / startup Anda:'
                      : 'Describe your business or startup requirements:'}
                  </label>
                  <textarea
                    id="custom-service-req"
                    rows={3}
                    value={customRequestText}
                    onChange={(e) => setCustomRequestText(e.target.value)}
                    placeholder={
                      lang === 'id'
                        ? 'Contoh: Kami startup logistik butuh web order + aplikasi kurir + integrasi WA & QRIS sesuai budget...'
                        : 'Example: Our startup needs a web portal + courier mobile app + QRIS & WA sync tailored to budget...'
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-maroon-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              )}
            </div>
          </Reveal>

          {/* Raised Sticky Estimator & Budget Card */}
          <Reveal delayMs={140} className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="surface-card overflow-hidden border-t-4 border-t-maroon-600 p-4 sm:p-6 dark:border-t-maroon-500">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {lang === 'id' ? 'Ringkasan Kebutuhan & Budget' : 'Scope & Budget Summary'}
                </h3>
                {hasAnySelection && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearModules();
                      setCustomRequestActive(false);
                      setCustomRequestText('');
                      setBudgetId('flexible');
                      setCustomBudget('');
                    }}
                    className="text-xs font-bold text-maroon-600 hover:underline dark:text-maroon-300"
                  >
                    {lang === 'id' ? 'Reset' : 'Reset'}
                  </button>
                )}
              </div>

              {/* Scale Selector */}
              <div className="mt-4">
                <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  {lang === 'id' ? 'Skala Usaha / Startup Anda:' : 'Business / Startup Stage:'}
                </div>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950">
                  {(['umkm', 'bisnis', 'enterprise'] as ScaleType[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setScale(s)}
                      className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-bold leading-tight transition-all duration-200 ${
                        scale === s
                          ? 'bg-maroon-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      <span className="sm:hidden">{lang === 'id' ? scaleNames[s].shortId : scaleNames[s].shortEn}</span>
                      <span className="hidden sm:inline">{scaleNames[s][lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Request Sesuai Budget */}
              <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                <BudgetPicker
                  lang={lang}
                  budgetId={budgetId}
                  customBudget={customBudget}
                  onSelectBudget={setBudgetId}
                  onChangeCustomBudget={setCustomBudget}
                  inputId="estimator-custom-budget"
                />
              </div>

              {/* Executive Price & Timeline Box */}
              <div className="mt-4 rounded-2xl border border-maroon-800/50 bg-gradient-to-br from-maroon-950 via-[#2b040f] to-slate-950 p-5 text-white shadow-[0_14px_28px_-8px_rgba(92,0,23,0.45)]">
                <div className="flex items-center justify-between gap-2 text-xs text-maroon-100/85">
                  <span>
                    {budgetId !== 'flexible'
                      ? lang === 'id'
                        ? `Target Budget: ${budgetSummary}`
                        : `Target Budget: ${budgetSummary}`
                      : lang === 'id'
                        ? 'Perkiraan Nilai Proyek'
                        : 'Estimated Scope Range'}
                  </span>
                  {chosen.length >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 font-bold text-amber-200">
                      <Sparkles className="h-3 w-3" /> {lang === 'id' ? 'Hemat 10%' : '10% Off'}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {chosen.length > 0
                    ? lang === 'id'
                      ? `Rp ${formatNum(minPrice)} – ${formatNum(maxPrice)} jt`
                      : `IDR ${formatNum(minPrice)}M – ${formatNum(maxPrice)}M`
                    : budgetId !== 'flexible'
                      ? budgetSummary
                      : customRequestActive
                        ? lang === 'id'
                          ? 'Sesuai Request'
                          : 'Custom Quote'
                        : lang === 'id'
                          ? 'Fleksibel'
                          : 'Flexible'}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-maroon-100/85">
                  <span>
                    {lang === 'id' ? 'Estimasi waktu:' : 'Est. timeline:'}{' '}
                    <strong className="font-bold text-amber-200">
                      {chosen.length > 0
                        ? `${minWeeks} – ${maxWeeks} ${lang === 'id' ? 'Minggu' : 'Weeks'}`
                        : lang === 'id'
                          ? 'Disesuaikan bertahap'
                          : 'Phased to scope'}
                    </strong>
                  </span>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {chosen.length} {lang === 'id' ? 'modul' : 'modules'}
                  </span>
                </div>
              </div>

              {/* Selected Pills */}
              <div className="mt-4">
                {!hasAnySelection ? (
                  <p className="text-xs leading-relaxed text-slate-500">
                    {lang === 'id'
                      ? 'Silakan pilih modul layanan, target budget, atau Request Khusus Startup.'
                      : 'Select any modules, target budget, or submit a Custom Startup Request.'}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {chosen.map((c) => (
                      <span
                        key={c.id}
                        className="animate-panel-in inline-flex items-center gap-1 rounded-lg bg-maroon-50 px-2.5 py-1 text-xs font-bold text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-200"
                      >
                        <Check className="h-3 w-3 shrink-0" />
                        <span>{c.title[lang]}</span>
                      </span>
                    ))}
                    {budgetId !== 'flexible' && (
                      <span className="animate-panel-in inline-flex items-center gap-1 rounded-lg border border-maroon-200 bg-white px-2.5 py-1 text-xs font-bold text-maroon-600 dark:border-maroon-500/40 dark:bg-slate-950 dark:text-maroon-200">
                        Budget: {budgetSummary}
                      </span>
                    )}
                    {customRequestActive && (
                      <span className="animate-panel-in inline-flex max-w-full items-center gap-1 break-words rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <Sparkles className="h-3 w-3 shrink-0 text-maroon-600 dark:text-maroon-300" />
                        <span>
                          {lang === 'id' ? 'Request Startup/Bisnis' : 'Custom Scope'}
                          {customRequestText.trim() ? `: ${customRequestText.trim()}` : ''}
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <a
                  href={buildWhatsAppUrl(quoteSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-maroon flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-sm font-bold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>
                    {lang === 'id'
                      ? `Ajukan via WhatsApp (${SITE_CONFIG.whatsappDisplay})`
                      : `Send via WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={copySummary}
                  className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 transition-all duration-200 hover:border-maroon-300 hover:bg-maroon-50/40 active:scale-[0.99] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-maroon-600 dark:text-maroon-300" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>
                    {copied
                      ? lang === 'id'
                        ? 'Ringkasan Tersalin!'
                        : 'Copied!'
                      : lang === 'id'
                        ? 'Salin Ringkasan'
                        : 'Copy Summary'}
                  </span>
                </button>
                <p className="text-[11px] leading-relaxed text-slate-400">
                  {lang === 'id'
                    ? '*Angka bersifat perkiraan awal dan fleksibel menyesuaikan fitur yang disepakati.'
                    : '*Indicative estimate, adjustable to your final scope.'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
