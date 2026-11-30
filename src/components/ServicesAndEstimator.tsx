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

  const mult = scale === 'umkm' ? 0.75 : scale === 'bisnis' ? 1 : 1.5;
  const chosen = SERVICES_DATA.filter((s) => selectedModules.includes(s.id));
  const discount = chosen.length >= 2 ? 0.9 : 1;

  const minPrice = Math.round(chosen.reduce((a, s) => a + s.priceJuta[0] * mult, 0) * discount * 10) / 10;
  const maxPrice = Math.round(chosen.reduce((a, s) => a + s.priceJuta[1] * mult, 0) * discount * 10) / 10;

  const minWeeks = chosen.length
    ? Math.max(1, Math.round(chosen.reduce((a, s) => a + s.weeks[0], 0) * 0.7))
    : 0;
  const maxWeeks = chosen.length
    ? Math.max(2, Math.round(chosen.reduce((a, s) => a + s.weeks[1], 0) * 0.75))
    : 0;

  const scaleNames: Record<ScaleType, { id: string; en: string }> = {
    umkm: { id: 'UMKM / Pemula', en: 'Starter / SME' },
    bisnis: { id: 'Bisnis Berkembang', en: 'Growing Business' },
    enterprise: { id: 'Perusahaan / Cabang', en: 'Multi-Branch / Corp' },
  };

  const hasCustomRequest = customRequestActive && customRequestText.trim().length > 0;
  const hasAnySelection = chosen.length > 0 || customRequestActive;

  const quoteSummary = `Halo! Saya tertarik membangun proyek teknologi berikut:\n• Skala Usaha: ${scaleNames[scale].id}\n• Layanan Dipilih: ${
    chosen.length ? chosen.map((c) => c.title.id).join(', ') : hasCustomRequest ? 'Request Khusus' : 'Belum memilih layanan'
  }${
    customRequestActive
      ? `\n• Request Khusus / Order Tambahan: ${customRequestText.trim() || '(Akan dijelaskan saat chat)'}`
      : ''
  }\n• Perkiraan Awal: ${
    chosen.length > 0
      ? `Rp ${minPrice} jt – Rp ${maxPrice} jt (${minWeeks}–${maxWeeks} minggu)`
      : 'Menyesuaikan detail request khusus'
  }\n\nMohon info penawaran & langkah selanjutnya.`;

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
      className="border-b border-slate-200/80 bg-slate-50 py-14 sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {lang === 'id' ? 'LAYANAN & ESTIMASI CEPAT' : 'SERVICES & QUICK ESTIMATE'}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {lang === 'id'
              ? 'Pilih Layanan yang Dibutuhkan & Lihat Perkiraannya'
              : 'Select What You Need & View Instant Estimates'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {lang === 'id'
              ? 'Centang satu atau beberapa kebutuhan di bawah. Jika memilih 2 layanan atau lebih, estimasi otomatis mendapat hemat paket terpadu 10%.'
              : 'Pick one or multiple solutions below. Bundling 2+ services automatically applies a 10% integrated discount.'}
          </p>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          {/* Services Checklist Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {SERVICES_DATA.map((service) => {
              const active = selectedModules.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onToggleModule(service.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-blue-600 bg-white ring-2 ring-blue-600/20 shadow-sm dark:bg-slate-900'
                      : 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {service.title[lang]}
                      </h3>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white'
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
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] dark:border-slate-800">
                    <span className="truncate pr-2 font-medium text-slate-400">
                      {service.examples[lang]}
                    </span>
                    <span className="shrink-0 font-bold text-blue-600 dark:text-blue-400">
                      {service.weeks[0]}–{service.weeks[1]} {lang === 'id' ? 'mgg' : 'wks'}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* 1 Menu Request Khusus (untuk kebutuhan di luar daftar) */}
            <div
              className={`rounded-2xl border p-4 transition sm:col-span-2 ${
                customRequestActive
                  ? 'border-indigo-600 bg-white ring-2 ring-indigo-600/20 shadow-sm dark:bg-slate-900'
                  : 'border-dashed border-indigo-300 bg-indigo-50/50 dark:border-indigo-500/40 dark:bg-indigo-950/20'
              }`}
            >
              <button
                type="button"
                onClick={() => setCustomRequestActive(!customRequestActive)}
                className="flex w-full items-start justify-between gap-3 text-left"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                    <Sparkles className="h-4 w-4" />
                    <span>
                      {lang === 'id'
                        ? 'Request Khusus / Kebutuhan Lain yang Belum Ada?'
                        : 'Custom Request / Need Something Not Listed?'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'id'
                      ? 'Ketuk di sini jika ingin memesan sistem, alat, atau fitur khusus sesuai keinginan dan alur bisnis Anda sendiri.'
                      : 'Tap here to request any custom software, automation, or hardware tailored to your workflow.'}
                  </p>
                </div>
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    customRequestActive
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-indigo-300 bg-white dark:border-indigo-700 dark:bg-slate-900'
                  }`}
                >
                  {customRequestActive && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>

              {customRequestActive && (
                <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <label
                    htmlFor="custom-service-req"
                    className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'id'
                      ? 'Tuliskan yang ingin Anda request atau order:'
                      : 'Describe what you want to request or order:'}
                  </label>
                  <textarea
                    id="custom-service-req"
                    rows={3}
                    value={customRequestText}
                    onChange={(e) => setCustomRequestText(e.target.value)}
                    placeholder={
                      lang === 'id'
                        ? 'Contoh: Saya butuh sistem antrean klinik + layar TV panggil, atau bot pencatat laporan ke Google Sheets...'
                        : 'Example: I need a clinic queue display + voice call system, or a bot syncing orders to Google Sheets...'
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Sticky Estimator Summary */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6 lg:sticky lg:top-24 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {lang === 'id' ? 'Ringkasan Kebutuhan Anda' : 'Your Estimate Summary'}
              </h3>
              {hasAnySelection && (
                <button
                  type="button"
                  onClick={() => {
                    onClearModules();
                    setCustomRequestActive(false);
                    setCustomRequestText('');
                  }}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  {lang === 'id' ? 'Reset' : 'Reset'}
                </button>
              )}
            </div>

            {/* Scale Selector */}
            <div className="mt-4">
              <div className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                {lang === 'id' ? 'Skala Usaha Anda:' : 'Your Business Scale:'}
              </div>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
                {(['umkm', 'bisnis', 'enterprise'] as ScaleType[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setScale(s)}
                    className={`rounded-lg py-2 px-1 text-[11px] font-bold transition sm:text-xs ${
                      scale === s
                        ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {scaleNames[s][lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Price & Timeline Box */}
            <div className="mt-4 rounded-2xl bg-slate-900 p-5 text-white dark:bg-slate-950">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{lang === 'id' ? 'Perkiraan Investasi' : 'Ballpark Estimate'}</span>
                {chosen.length >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                    <Sparkles className="h-3 w-3" /> {lang === 'id' ? 'Hemat 10%' : '10% Off'}
                  </span>
                )}
              </div>
              <div className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {chosen.length > 0
                  ? `Rp ${minPrice} – ${maxPrice} jt`
                  : customRequestActive
                    ? lang === 'id'
                      ? 'Sesuai Request'
                      : 'Custom Quote'
                    : 'Rp 0'}
              </div>
              <div className="mt-2 text-xs text-slate-300">
                {lang === 'id' ? 'Estimasi waktu pengerjaan: ' : 'Est. timeline: '}
                <span className="font-bold text-emerald-400">
                  {chosen.length > 0
                    ? `${minWeeks} – ${maxWeeks} ${lang === 'id' ? 'Minggu' : 'Weeks'}`
                    : customRequestActive
                      ? lang === 'id'
                        ? 'Dibahas saat konsultasi'
                        : 'Discussed on consultation'
                      : '—'}
                </span>
              </div>
            </div>

            {/* Selected Pills */}
            <div className="mt-4">
              {!hasAnySelection ? (
                <p className="text-xs text-slate-500">
                  {lang === 'id'
                    ? 'Silakan centang layanan di sebelah kiri atau pilih Request Khusus.'
                    : 'Please select any service or use Custom Request.'}
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {chosen.map((c) => (
                    <span
                      key={c.id}
                      className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                    >
                      ✓ {c.title[lang]}
                    </span>
                  ))}
                  {customRequestActive && (
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      ✨ {lang === 'id' ? 'Request Khusus' : 'Custom Request'}
                      {customRequestText.trim() ? `: ${customRequestText.trim().slice(0, 40)}${customRequestText.trim().length > 40 ? '...' : ''}` : ''}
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === 'id'
                    ? `Kirim ke WhatsApp (${SITE_CONFIG.whatsappDisplay})`
                    : `Send to WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
                </span>
              </a>

              <button
                type="button"
                onClick={copySummary}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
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
              <p className="text-[11px] text-slate-400">
                {lang === 'id'
                  ? '*Angka bersifat perkiraan awal dan fleksibel menyesuaikan fitur yang disepakati.'
                  : '*Indicative estimate, adjustable to your final scope.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
