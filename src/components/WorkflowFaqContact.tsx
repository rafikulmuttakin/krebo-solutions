import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { PROCESS_STEPS } from '../data/content';
import { Lang } from '../types';
import { BudgetPicker, getBudgetSummaryLabel } from './BudgetPicker';
import { KreboLogo } from './KreboLogo';
import { Reveal } from './MotionReveal';
import { SectionHeader } from './SectionHeader';

interface WorkflowFaqContactProps {
  lang: Lang;
}

type NeedKey =
  | 'startup'
  | 'website'
  | 'mobile'
  | 'ai'
  | 'pos'
  | 'infra'
  | 'iot';

export const WorkflowFaqContact: React.FC<WorkflowFaqContactProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [needKey, setNeedKey] = useState<NeedKey>('startup');
  const [customOrder, setCustomOrder] = useState('');
  const [budgetId, setBudgetId] = useState('flexible');
  const [customBudget, setCustomBudget] = useState('');
  const [message, setMessage] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);

  const quickNeeds: { key: NeedKey; id: string; en: string }[] = [
    { key: 'startup', id: 'Bisnis / Startup Custom', en: 'Custom Business / Startup' },
    { key: 'website', id: 'Website & Toko Online', en: 'Website & Online Store' },
    { key: 'mobile', id: 'Aplikasi Mobile (HP)', en: 'Mobile App (Android/iOS)' },
    { key: 'ai', id: 'AI Agent & Otomasi', en: 'AI Agent & Automation' },
    { key: 'pos', id: 'Kasir (POS) & Pembukuan', en: 'POS & Bookkeeping' },
    { key: 'infra', id: 'Jaringan & Server Kantor', en: 'Office Network & Server' },
    { key: 'iot', id: 'Alat Pintar IoT', en: 'Smart IoT Hardware' },
  ];

  const selectedNeedObj = quickNeeds.find((n) => n.key === needKey) || quickNeeds[0];
  const budgetLabel = getBudgetSummaryLabel(lang, budgetId, customBudget);

  const waMessage =
    lang === 'id'
      ? `Halo! Saya ${name || '(Nama)'}${business ? ` dari ${business}` : ''}.\n• Kebutuhan Utama: ${selectedNeedObj.id}${
          needKey === 'startup' && customOrder.trim() ? `\n• Judul Kebutuhan / Startup: ${customOrder.trim()}` : ''
        }\n• Target Budget: ${budgetLabel}\n• Penjelasan: ${
          message || 'Saya ingin konsultasi gratis mengenai pembuatan sistem sesuai kebutuhan dan budget usaha saya.'
        }`
      : `Hello! I am ${name || '(Name)'}${business ? ` from ${business}` : ''}.\n• Primary Need: ${selectedNeedObj.en}${
          needKey === 'startup' && customOrder.trim() ? `\n• Project / Startup Focus: ${customOrder.trim()}` : ''
        }\n• Target Budget: ${budgetLabel}\n• Details: ${
          message || 'I would like a free consultation about building a custom system matching my budget.'
        }`;

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.whatsappDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* 4 Structured Steps */}
      <section className="border-b border-slate-200 bg-[#f4f2f4] py-10 sm:py-14 lg:py-16 dark:border-slate-800/80 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'id' ? 'ALUR KERJA TERSTRUKTUR' : 'STRUCTURED DELIVERY'}
            title={lang === 'id' ? '4 Langkah dari Ide Hingga Siap Pakai' : '4 Clear Steps from Idea to Launch'}
          />

          <div className="relative mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((st, idx) => (
              <Reveal key={st.num} delayMs={idx * 65} className="h-full">
                <div className="surface-card-sm flex h-full flex-col p-5 transition-all duration-300 ease-soft hover:-translate-y-1 hover:border-maroon-300 hover:shadow-[0_18px_36px_-10px_rgba(15,23,42,0.16)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 min-w-[36px] items-center justify-center rounded-xl bg-maroon-600 px-2.5 font-mono text-xs font-extrabold text-white shadow-sm">
                      {st.num}
                    </span>
                    <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">
                    {st.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {st.desc[lang]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Budget Request */}
      <section
        id="contact"
        className="scroll-mt-16 bg-white py-10 sm:py-14 lg:py-16 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-10">
            <Reveal className="min-w-0 space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-maroon-600 dark:text-maroon-300">
                <span className="h-[2px] w-5 rounded-full bg-maroon-600 dark:bg-maroon-400" />
                <span>{lang === 'id' ? 'KONSULTASI & REQUEST BUDGET' : 'CONSULTATION & CUSTOM BUDGET'}</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'id'
                  ? 'Ajukan Kebutuhan Bisnis & Startup Sesuai Budget'
                  : 'Submit Your Business & Startup Needs Within Budget'}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {lang === 'id'
                  ? 'Konsultasi awal gratis tanpa ikatan. Tulis target fitur maupun budget Anda untuk mendapatkan skema pembangunan yang realistis dan terukur.'
                  : 'Free initial consultation with zero obligation. Share your target scope and budget to get a realistic, phased delivery plan.'}
              </p>

              <ul className="space-y-2.5 border-t border-slate-200/90 pt-4 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {[
                  {
                    id: 'Konsultasi arsitektur & rincian biaya transparan tanpa biaya awal',
                    en: 'Free architecture & transparent breakdown with zero upfront fee',
                  },
                  {
                    id: 'Fleksibel menyesuaikan target budget bisnis UMKM maupun startup',
                    en: 'Tailored to match SME or startup milestone budgets',
                  },
                  {
                    id: 'Melayani pengerjaan remote seluruh Indonesia & dukungan on-site',
                    en: 'Remote service across Indonesia & on-site deployment',
                  },
                ].map((pt) => (
                  <li key={pt.id} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-maroon-600 dark:text-maroon-300" />
                    <span>{pt[lang]}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <div className="surface-card-sm flex flex-wrap items-center justify-between gap-3 border-maroon-200 p-4 dark:border-maroon-500/30">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-3"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-600 text-white shadow-sm">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-maroon-600 dark:text-maroon-300">WhatsApp</div>
                      <div className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                        {SITE_CONFIG.whatsappDisplay}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={copyPhone}
                    className="btn-maroon inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                  >
                    {copiedPhone ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedPhone ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={90} className="min-w-0 lg:col-span-7">
              <div className="surface-card overflow-hidden border-t-4 border-t-maroon-600 p-4 sm:p-6 lg:p-7 dark:border-t-maroon-500">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      {lang === 'id' ? 'Nama Anda' : 'Your Name'}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'id' ? 'Nama lengkap' : 'Full name'}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm shadow-inner outline-none transition focus:border-maroon-600 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-biz" className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      {lang === 'id' ? 'Nama Usaha / Startup' : 'Business / Startup Name'}
                    </label>
                    <input
                      id="c-biz"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder={lang === 'id' ? 'Opsional' : 'Optional'}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm shadow-inner outline-none transition focus:border-maroon-600 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <span className="mb-2 block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                    {lang === 'id' ? 'Pilih Kebutuhan Utama:' : 'Primary Need:'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickNeeds.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setNeedKey(item.key)}
                        className={`min-h-[38px] max-w-full break-words rounded-xl border px-3 py-2 text-left text-xs font-bold leading-snug transition-all duration-200 active:scale-[0.98] ${
                          needKey === item.key
                            ? 'border-maroon-700 bg-maroon-600 text-white shadow-[0_6px_14px_-4px_rgba(92,0,23,0.45)]'
                            : 'border-slate-200 bg-slate-50 text-slate-700 shadow-sm hover:border-maroon-300 hover:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {item[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                {needKey === 'startup' && (
                  <div className="animate-panel-in mt-4">
                    <label htmlFor="c-custom-order" className="mb-1.5 block text-xs font-bold text-maroon-600 dark:text-maroon-300">
                      {lang === 'id' ? 'Bidang Bisnis / Konsep Sistem Startup Anda:' : 'Your Business / Startup System Concept:'}
                    </label>
                    <input
                      id="c-custom-order"
                      type="text"
                      value={customOrder}
                      onChange={(e) => setCustomOrder(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? 'Contoh: MVP aplikasi booking layanan / Portal manajemen mitra / Dashboard SaaS'
                          : 'Example: Service booking MVP app / Partner portal / Custom SaaS platform'
                      }
                      className="w-full rounded-xl border border-maroon-300 bg-maroon-50/35 px-3.5 py-2.5 text-sm shadow-inner outline-none transition focus:border-maroon-600 dark:border-maroon-500/40 dark:bg-maroon-950/20 dark:text-white"
                    />
                  </div>
                )}

                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <BudgetPicker
                    lang={lang}
                    budgetId={budgetId}
                    customBudget={customBudget}
                    onSelectBudget={setBudgetId}
                    onChangeCustomBudget={setCustomBudget}
                    inputId="contact-custom-budget"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    {lang === 'id' ? 'Ceritakan Target & Fitur yang Diinginkan:' : 'Describe Your Goals & Target Features:'}
                  </label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'id'
                        ? 'Contoh: Kami ingin sistem startup tahap awal (MVP) yang bisa web & mobile dulu, lalu dikembangkan bertahap sesuai budget...'
                        : 'Example: We need an initial startup MVP on web first, scaled cleanly in phases...'
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm shadow-inner outline-none transition focus:border-maroon-600 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-maroon mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-bold"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>
                    {lang === 'id'
                      ? `Kirim Request via WhatsApp (${SITE_CONFIG.whatsappDisplay})`
                      : `Send Request via WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clean Compact Executive Footer */}
      <footer className="border-t-2 border-t-maroon-600 bg-slate-50 py-7 sm:py-8 dark:border-t-maroon-500 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <KreboLogo className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {SITE_CONFIG.brandName}{' '}
                  <span className="text-maroon-600 dark:text-maroon-300">{SITE_CONFIG.brandSuffix}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {SITE_CONFIG.brandTagline[lang]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <a href="#demos" className="transition hover:text-maroon-600 dark:hover:text-maroon-300">
                {lang === 'id' ? 'Demo' : 'Demos'}
              </a>
              <a href="#services" className="transition hover:text-maroon-600 dark:hover:text-maroon-300">
                {lang === 'id' ? 'Layanan' : 'Services'}
              </a>
              <a href="#portfolio" className="transition hover:text-maroon-600 dark:hover:text-maroon-300">
                {lang === 'id' ? 'Karya' : 'Work'}
              </a>
              <a href="#contact" className="transition hover:text-maroon-600 dark:hover:text-maroon-300">
                {lang === 'id' ? 'Kontak' : 'Contact'}
              </a>
              <a
                href="#hero"
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 shadow-sm transition hover:border-maroon-300 hover:bg-maroon-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <span>{lang === 'id' ? 'Ke Atas' : 'Top'}</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-2 pr-16 text-xs text-slate-500 min-[380px]:pr-44 sm:flex-row sm:items-center dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p>
                &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} {SITE_CONFIG.brandSuffix}.{' '}
                {lang === 'id' ? 'Seluruh hak cipta dilindungi.' : 'All rights reserved.'}
              </p>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-maroon-600 dark:text-maroon-300" />
                {SITE_CONFIG.location}
              </span>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-maroon-600 hover:underline dark:text-maroon-300"
            >
              WhatsApp: {SITE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
