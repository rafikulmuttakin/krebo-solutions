import React, { useState } from 'react';
import {
  ArrowDown,
  Calculator,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { HERO_GOALS, UI_COPY } from '../data/content';
import { HeroGoalOption, Lang } from '../types';

interface HeroProps {
  lang: Lang;
  onJumpToDemo: (tab: HeroGoalOption['demoTab']) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onJumpToDemo }) => {
  const [selectedGoal, setSelectedGoal] = useState<HeroGoalOption>(HERO_GOALS[0]);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customRequest, setCustomRequest] = useState('');

  const waPrompt = isCustomMode
    ? lang === 'id'
      ? `Halo! Saya ingin Request Khusus proyek/order sesuai kebutuhan saya:\n"${
          customRequest.trim() || 'Saya punya kebutuhan sistem khusus yang ingin didiskusikan.'
        }"`
      : `Hello! I would like to submit a Custom Request:\n"${
          customRequest.trim() || 'I have a custom project need I would like to discuss.'
        }"`
    : lang === 'id'
      ? `Halo! Saya tertarik berkonsultasi mengenai kebutuhan "${selectedGoal.shortLabel.id}" (${selectedGoal.headline.id}).`
      : `Hello! I would like to discuss "${selectedGoal.shortLabel.en}" (${selectedGoal.headline.en}).`;

  const customIdeas =
    lang === 'id'
      ? ['Sistem Antrean Klinik', 'Bot Rekap Telegram', 'Integrasi Excel ke Web']
      : ['Clinic Queue System', 'Telegram Recap Bot', 'Excel-to-Web Portal'];

  return (
    <section
      id="hero"
      className="scroll-mt-16 border-b border-slate-200/80 bg-gradient-to-b from-white via-white to-slate-50 py-10 sm:py-14 lg:py-20 dark:border-slate-800/80 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        {/* Left: Clear Human Message */}
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold leading-snug text-emerald-700 sm:rounded-full dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />
            <span>{UI_COPY.hero.badge[lang]}</span>
          </div>

          <h1 className="mt-5 text-[1.75rem] font-extrabold leading-[1.18] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-white">
            {UI_COPY.hero.title[lang]}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg dark:text-slate-300">
            {UI_COPY.hero.subtitle[lang]}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>{UI_COPY.hero.primaryBtn[lang]}</span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-blue-400 hover:bg-slate-50 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Calculator className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <span>{UI_COPY.hero.secondaryBtn[lang]}</span>
            </a>
          </div>

          <p className="mt-4 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            WhatsApp:{' '}
            <span className="font-bold text-slate-800 dark:text-slate-200">
              {SITE_CONFIG.whatsappDisplay}
            </span>{' '}
            •{' '}
            {lang === 'id'
              ? 'Balasan cepat & langsung dengan pembuat sistemnya'
              : 'Direct response from the builders'}
          </p>
        </div>

        {/* Right: Interactive Business Helper Card */}
        <div className="min-w-0 lg:col-span-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/50 sm:p-6 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <div className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {lang === 'id' ? 'PILIH KEBUTUHAN BISNIS ANDA' : 'PICK WHAT YOUR BUSINESS NEEDS'}
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'id'
                ? 'Ketuk salah satu tujuan di bawah untuk melihat apa saja yang Anda dapatkan:'
                : 'Tap any goal below to see what you get:'}
            </p>

            {/* Goal Pills */}
            <div className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {HERO_GOALS.map((goal) => {
                const active = !isCustomMode && selectedGoal.id === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => {
                      setIsCustomMode(false);
                      setSelectedGoal(goal);
                    }}
                    className={`flex min-h-[44px] items-center rounded-xl border px-3 py-2.5 text-left text-xs font-bold leading-snug transition ${
                      active
                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {goal.shortLabel[lang]}
                  </button>
                );
              })}
            </div>

            {/* Menu Request Khusus */}
            <button
              type="button"
              onClick={() => setIsCustomMode(true)}
              className={`mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition ${
                isCustomMode
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-dashed border-indigo-300 bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100/70 dark:border-indigo-500/40 dark:bg-indigo-950/30 dark:text-indigo-300'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>
                {lang === 'id'
                  ? 'Request Khusus (Belum Ada di Menu? Order di Sini)'
                  : 'Custom Request (Need Something Else? Request Here)'}
              </span>
            </button>

            {/* Selected Result */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
              {isCustomMode ? (
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {lang === 'id'
                      ? 'Tulis Kebutuhan atau Order Khusus Anda'
                      : 'Describe Your Custom Need or Order'}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'id'
                      ? 'Apa pun kebutuhan teknologinya, tulis saja di bawah ini — kami bantu wujudkan.'
                      : 'Whatever system or tool you need, write it below and we will help build it.'}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {customIdeas.map((idea) => (
                      <button
                        key={idea}
                        type="button"
                        onClick={() => setCustomRequest(idea)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        + {idea}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows={3}
                    value={customRequest}
                    onChange={(e) => setCustomRequest(e.target.value)}
                    placeholder={
                      lang === 'id'
                        ? 'Contoh: Saya mau order sistem antrean klinik yang bisa cetak nomor & panggil suara otomatis...'
                        : 'Example: I want to order a clinic queue system with ticket printing & voice calls...'
                    }
                    className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={buildWhatsAppUrl(waPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{lang === 'id' ? 'Kirim Request ke WhatsApp' : 'Send Request via WhatsApp'}</span>
                    </a>
                    <a
                      href="#services"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <span>{lang === 'id' ? 'Pilih + Gabung Layanan' : 'Combine with Services'}</span>
                      <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {selectedGoal.timeline[lang]}
                    </span>
                    <h2 className="text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                      {selectedGoal.headline[lang]}
                    </h2>
                  </div>

                  <ul className="mt-3.5 space-y-2.5">
                    {selectedGoal.benefits.map((b) => (
                      <li
                        key={b.id}
                        className="flex items-start gap-2.5 text-sm leading-snug text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{b[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={buildWhatsAppUrl(waPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{lang === 'id' ? 'Tanya Ini di WhatsApp' : 'Ask via WhatsApp'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onJumpToDemo(selectedGoal.demoTab)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <span>{lang === 'id' ? 'Coba Demo Live' : 'Try Live Demo'}</span>
                      <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
