import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  MessageCircle,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { FAQ_DATA, PROCESS_STEPS } from '../data/content';
import { Lang } from '../types';
import { KreboLogo } from './KreboLogo';

interface WorkflowFaqContactProps {
  lang: Lang;
}

type NeedKey =
  | 'website'
  | 'mobile'
  | 'ai'
  | 'pos'
  | 'infra'
  | 'iot'
  | 'custom';

export const WorkflowFaqContact: React.FC<WorkflowFaqContactProps> = ({ lang }) => {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_DATA[0].id);
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [needKey, setNeedKey] = useState<NeedKey>('website');
  const [customOrder, setCustomOrder] = useState('');
  const [message, setMessage] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);

  const quickNeeds: { key: NeedKey; id: string; en: string }[] = [
    { key: 'website', id: 'Website & Toko Online', en: 'Website & Online Store' },
    { key: 'mobile', id: 'Aplikasi Mobile (HP)', en: 'Mobile App (Android/iOS)' },
    { key: 'ai', id: 'AI Agent & Otomasi', en: 'AI Agent & Automation' },
    { key: 'pos', id: 'Kasir (POS) & Pembukuan', en: 'POS & Bookkeeping' },
    { key: 'infra', id: 'Jaringan & Server Kantor', en: 'Office Network & Server' },
    { key: 'iot', id: 'Alat Pintar IoT', en: 'Smart IoT Hardware' },
    { key: 'custom', id: 'Request Khusus (Order Sesuai Kebutuhan)', en: 'Custom Request (Order Anything)' },
  ];

  const selectedNeedObj = quickNeeds.find((n) => n.key === needKey) || quickNeeds[0];

  const waMessage =
    lang === 'id'
      ? `Halo! Saya ${name || '(Nama)'}${business ? ` dari ${business}` : ''}.\n• Kebutuhan: ${selectedNeedObj.id}${
          needKey === 'custom' && customOrder.trim() ? `\n• Judul Request Khusus: ${customOrder.trim()}` : ''
        }\n• Penjelasan: ${
          message || 'Saya ingin konsultasi gratis mengenai pembuatan sistem untuk usaha saya.'
        }`
      : `Hello! I am ${name || '(Name)'}${business ? ` from ${business}` : ''}.\n• Need: ${selectedNeedObj.en}${
          needKey === 'custom' && customOrder.trim() ? `\n• Custom Request: ${customOrder.trim()}` : ''
        }\n• Details: ${
          message || 'I would like a free consultation about building a system for my business.'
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
      {/* 4 Simple Steps */}
      <section className="border-b border-slate-200/80 bg-slate-50 py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {lang === 'id' ? 'CARA KERJA YANG MUDAH' : 'SIMPLE 4-STEP PROCESS'}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {lang === 'id' ? '4 Langkah dari Ide Hingga Siap Pakai' : '4 Clear Steps from Idea to Launch'}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((st) => (
              <div
                key={st.num}
                className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="inline-block rounded-xl bg-blue-600 px-3 py-1 font-mono text-xs font-extrabold text-white">
                    {st.num}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                  {st.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {st.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            {lang === 'id' ? 'Pertanyaan yang Sering Ditanyakan' : 'Frequently Asked Questions'}
          </h2>
          <div className="mt-7 space-y-3">
            {FAQ_DATA.map((faq) => {
              const open = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? '' : faq.id)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-3 p-4 text-left sm:p-5"
                  >
                    <span className="text-sm font-extrabold leading-snug text-slate-900 dark:text-white">
                      {faq.question[lang]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition ${
                        open ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="border-t border-slate-200/70 bg-white px-4 py-4 text-sm leading-relaxed text-slate-600 sm:px-5 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                      {faq.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-16 bg-slate-50 py-12 sm:py-16 lg:py-20 dark:bg-slate-900/50"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                {lang === 'id' ? 'KONSULTASI GRATIS' : 'FREE CONSULTATION'}
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'id'
                  ? 'Ceritakan Kebutuhan Bisnis Anda Sekarang'
                  : 'Tell Us What Your Business Needs'}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {lang === 'id'
                  ? 'Tidak ada biaya konsultasi. Langsung ngobrol santai melalui WhatsApp untuk mendapatkan saran solusi dan kisaran biaya terbaik.'
                  : 'Zero consultation fees. Chat directly on WhatsApp for honest recommendations and clear pricing.'}
              </p>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-3"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">WhatsApp</div>
                      <div className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                        {SITE_CONFIG.whatsappDisplay}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={copyPhone}
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
                  >
                    {copiedPhone ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedPhone ? (lang === 'id' ? 'Tersalin' : 'Copied') : lang === 'id' ? 'Salin' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="c-biz" className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    {lang === 'id' ? 'Nama Usaha / Instansi' : 'Business / Organization'}
                  </label>
                  <input
                    id="c-biz"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder={lang === 'id' ? 'Opsional' : 'Optional'}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <span className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {lang === 'id' ? 'Pilih Kebutuhan Utama:' : 'Primary Need:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickNeeds.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setNeedKey(item.key)}
                      className={`min-h-[38px] max-w-full break-words rounded-xl px-3 py-2 text-left text-xs font-bold leading-snug transition ${
                        needKey === item.key
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item[lang]}
                    </button>
                  ))}
                </div>
              </div>

              {needKey === 'custom' && (
                <div className="mt-4">
                  <label htmlFor="c-custom-order" className="mb-1.5 block text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    {lang === 'id' ? 'Apa yang ingin Anda request / order?' : 'What custom item do you want to order?'}
                  </label>
                  <input
                    id="c-custom-order"
                    type="text"
                    value={customOrder}
                    onChange={(e) => setCustomOrder(e.target.value)}
                    placeholder={
                      lang === 'id'
                        ? 'Contoh: Sistem antrean pasien / Bot laporan Telegram / Alat absen kartu'
                        : 'Example: Patient queue system / Telegram report bot / Custom tool'
                    }
                    className="w-full rounded-xl border border-indigo-300 bg-indigo-50/40 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-indigo-500/40 dark:bg-indigo-950/20 dark:text-white"
                  />
                </div>
              )}

              <div className="mt-4">
                <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {lang === 'id' ? 'Ceritakan Keinginan Anda:' : 'Describe Your Goal:'}
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Contoh: Saya ingin website usaha + AI Agent otomatis + kasir yang stoknya sinkron...'
                      : 'Example: I need a business website + AI Agent automation + synced inventory POS...'
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'id'
                    ? `Kirim Pesan via WhatsApp (${SITE_CONFIG.whatsappDisplay})`
                    : `Send via WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer & Copyright */}
      <footer className="border-t border-slate-200 bg-white py-10 pb-24 sm:pb-12 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-6 sm:flex-row sm:items-center dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <KreboLogo className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {SITE_CONFIG.brandName}{' '}
                  <span className="text-blue-600 dark:text-blue-400">{SITE_CONFIG.brandSuffix}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {SITE_CONFIG.brandTagline[lang]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <a href="#demos" className="hover:text-blue-600 dark:hover:text-blue-400">
                {lang === 'id' ? 'Demo' : 'Demos'}
              </a>
              <a href="#services" className="hover:text-blue-600 dark:hover:text-blue-400">
                {lang === 'id' ? 'Layanan' : 'Services'}
              </a>
              <a href="#portfolio" className="hover:text-blue-600 dark:hover:text-blue-400">
                {lang === 'id' ? 'Karya' : 'Work'}
              </a>
              <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400">
                {lang === 'id' ? 'Kontak' : 'Contact'}
              </a>
              <a
                href="#hero"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
              >
                <span>{lang === 'id' ? 'Ke Atas' : 'Top'}</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center dark:text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} {SITE_CONFIG.brandSuffix}.{' '}
              {lang === 'id' ? 'Seluruh hak cipta dilindungi.' : 'All rights reserved.'}
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              WhatsApp: {SITE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
