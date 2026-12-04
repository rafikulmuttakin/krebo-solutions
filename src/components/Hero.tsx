import React, { useState } from 'react';
import {
  ArrowDown,
  Award,
  Bot,
  Calculator,
  CheckCircle2,
  Clock,
  Cpu,
  Globe,
  Headphones,
  MessageCircle,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { HERO_GOALS, UI_COPY } from '../data/content';
import { DomainId, HeroGoalOption, Lang } from '../types';
import { BudgetPicker, getBudgetSummaryLabel } from './BudgetPicker';
import { Reveal } from './MotionReveal';

interface HeroProps {
  lang: Lang;
  onJumpToDemo: (tab: HeroGoalOption['demoTab']) => void;
}

const GOAL_ICONS: Partial<Record<DomainId, React.ReactNode>> = {
  website: <Globe className="h-4 w-4 shrink-0" />,
  ai: <Bot className="h-4 w-4 shrink-0" />,
  mobile: <Smartphone className="h-4 w-4 shrink-0" />,
  business: <Store className="h-4 w-4 shrink-0" />,
  network: <Network className="h-4 w-4 shrink-0" />,
  iot: <Cpu className="h-4 w-4 shrink-0" />,
};

export const Hero: React.FC<HeroProps> = ({ lang, onJumpToDemo }) => {
  const [selectedGoal, setSelectedGoal] = useState<HeroGoalOption>(HERO_GOALS[0]);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customRequest, setCustomRequest] = useState('');
  const [budgetId, setBudgetId] = useState('flexible');
  const [customBudget, setCustomBudget] = useState('');

  const budgetLabel = getBudgetSummaryLabel(lang, budgetId, customBudget);

  const waPrompt = isCustomMode
    ? lang === 'id'
      ? `Halo! Saya ingin Request Kebutuhan Bisnis / Startup (Custom):\n• Kebutuhan: ${
          customRequest.trim() || 'Diskusi sistem bisnis / startup sesuai kebutuhan.'
        }\n• Target Budget: ${budgetLabel}`
      : `Hello! I would like to submit a Custom Business / Startup Request:\n• Scope: ${
          customRequest.trim() || 'Discuss tailored business or startup system.'
        }\n• Target Budget: ${budgetLabel}`
    : lang === 'id'
      ? `Halo! Saya tertarik berkonsultasi mengenai kebutuhan "${selectedGoal.shortLabel.id}" (${selectedGoal.headline.id}).`
      : `Hello! I would like to discuss "${selectedGoal.shortLabel.en}" (${selectedGoal.headline.en}).`;

  const customIdeas =
    lang === 'id'
      ? ['MVP Aplikasi Startup', 'Portal SaaS / Internal', 'AI Agent Operasional', 'Integrasi Web + Kasir']
      : ['Startup MVP App', 'SaaS / Internal Portal', 'Ops AI Agent', 'Web + POS Sync'];

  const trustPillars = [
    {
      icon: <ShieldCheck className="h-4 w-4 text-maroon-600 dark:text-maroon-300" />,
      title: { id: 'Milik Penuh 100%', en: '100% Ownership' },
      desc: { id: 'Domain, server & source code jadi hak Anda', en: 'Full source code, domain & server control' },
    },
    {
      icon: <Headphones className="h-4 w-4 text-maroon-600 dark:text-maroon-300" />,
      title: { id: 'Bimbingan & Garansi', en: 'Training & Warranty' },
      desc: { id: 'Tim dipandu sampai mahir + garansi perbaikan', en: 'Staff training included + bug-fix warranty' },
    },
    {
      icon: <Award className="h-4 w-4 text-maroon-600 dark:text-maroon-300" />,
      title: { id: 'Sesuai Budget Anda', en: 'Budget-Tailored' },
      desc: { id: 'Scope bertahap & transparan sesuai anggaran', en: 'Flexible phased scope matching your budget' },
    },
    {
      icon: <CheckCircle2 className="h-4 w-4 text-maroon-600 dark:text-maroon-300" />,
      title: { id: 'Bisnis & Startup Ready', en: 'Business & Startup Ready' },
      desc: { id: 'Dari UMKM hingga skala startup & korporasi', en: 'Built for SMEs, growing startups & enterprises' },
    },
  ];

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200 bg-[#f4f2f4] py-9 sm:py-14 lg:py-16 dark:border-slate-800/90 dark:bg-slate-950"
    >
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-80"
      />
      <div
        aria-hidden="true"
        className="animate-breathe pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_10%,rgba(92,0,23,0.11),transparent_48%)] dark:bg-[radial-gradient(circle_at_88%_10%,rgba(143,36,61,0.18),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left: Clear Executive Message */}
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-maroon-300/80 bg-white px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-maroon-600 shadow-sm dark:border-maroon-500/35 dark:bg-maroon-950/80 dark:text-maroon-200">
              <span className="animate-pulse-soft h-2 w-2 shrink-0 rounded-full bg-maroon-600 dark:bg-maroon-400" />
              <span>{UI_COPY.hero.badge[lang]}</span>
            </div>

            <h1 className="mt-4 text-[1.68rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-slate-900 sm:text-4xl lg:text-[2.65rem] dark:text-white">
              {UI_COPY.hero.title[lang]}
            </h1>

            <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[17px] dark:text-slate-300">
              {UI_COPY.hero.subtitle[lang]}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-maroon inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>{UI_COPY.hero.primaryBtn[lang]}</span>
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.12)] transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:border-maroon-400 hover:bg-maroon-50/50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Calculator className="h-4 w-4 shrink-0 text-maroon-600 dark:text-maroon-300" />
                <span>{UI_COPY.hero.secondaryBtn[lang]}</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900 dark:text-slate-100">
                <span className="h-2 w-2 rounded-full bg-maroon-600 dark:bg-maroon-400" />
                WhatsApp {SITE_CONFIG.whatsappDisplay}
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span>
                {lang === 'id'
                  ? 'Konsultasi langsung dengan tim engineer kami'
                  : 'Direct engineering consultation without middlemen'}
              </span>
            </div>
          </Reveal>

          {/* Right: Raised Executive Advisor Card */}
          <Reveal delayMs={100} className="min-w-0 lg:col-span-6">
            <div className="surface-card overflow-hidden border-t-4 border-t-maroon-600 p-4 sm:p-6 dark:border-t-maroon-500">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-maroon-600 dark:text-maroon-300">
                    {lang === 'id' ? 'RANCANG KEBUTUHAN BISNIS / STARTUP' : 'PLAN YOUR BUSINESS / STARTUP NEED'}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'id'
                      ? 'Pilih bidang atau kirim request custom sesuai budget:'
                      : 'Select a focus area or submit a budget-matched custom request:'}
                  </p>
                </div>
                <span className="rounded-lg border border-maroon-200 bg-maroon-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-maroon-600 dark:border-maroon-500/30 dark:bg-maroon-950/70 dark:text-maroon-200">
                  {lang === 'id' ? 'Custom Ready' : 'Custom Ready'}
                </span>
              </div>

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
                      className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold leading-snug transition-all duration-200 ease-soft active:scale-[0.98] ${
                        active
                          ? 'border-maroon-700 bg-maroon-600 text-white shadow-[0_8px_18px_-5px_rgba(92,0,23,0.48)]'
                          : 'border-slate-200 bg-slate-50 text-slate-700 shadow-sm hover:border-maroon-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className={active ? 'text-maroon-100' : 'text-maroon-600 dark:text-maroon-300'}>
                        {GOAL_ICONS[goal.id]}
                      </span>
                      <span className="min-w-0 break-words">{goal.shortLabel[lang]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Menu Request Kebutuhan Bisnis / Startup */}
              <button
                type="button"
                onClick={() => setIsCustomMode(true)}
                className={`mt-2.5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-center text-xs font-extrabold transition-all duration-200 ease-soft active:scale-[0.99] ${
                  isCustomMode
                    ? 'border-maroon-700 bg-maroon-600 text-white shadow-[0_8px_18px_-5px_rgba(92,0,23,0.48)]'
                    : 'border-dashed border-maroon-400 bg-maroon-50/80 text-maroon-600 shadow-sm hover:bg-maroon-100/80 dark:border-maroon-500/40 dark:bg-maroon-950/40 dark:text-maroon-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {lang === 'id'
                    ? 'Request Khusus Bisnis & Startup (Sesuai Kebutuhan & Budget)'
                    : 'Custom Startup & Business Request (Scope & Budget Fit)'}
                </span>
              </button>

              {/* Selected Result Container */}
              <div
                key={isCustomMode ? 'custom-box' : selectedGoal.id}
                className="animate-panel-in mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-inner sm:p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                {isCustomMode ? (
                  <div className="space-y-3.5">
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {lang === 'id'
                          ? 'Request Sistem Bisnis / Startup Sesuai Kebutuhan'
                          : 'Request a Custom Business or Startup System'}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {lang === 'id'
                          ? 'Dari MVP startup baru hingga sistem internal perusahaan — ceritakan kebutuhan dan budget Anda.'
                          : 'From new startup MVPs to internal platforms — specify your workflow and target budget.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {customIdeas.map((idea) => (
                        <button
                          key={idea}
                          type="button"
                          onClick={() => setCustomRequest(idea)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 shadow-sm transition hover:border-maroon-400 hover:text-maroon-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        >
                          + {idea}
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={2}
                      value={customRequest}
                      onChange={(e) => setCustomRequest(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? 'Contoh: Saya ingin bangun MVP aplikasi marketplace/jasa untuk startup dengan budget bertahap...'
                          : 'Example: I want to build an MVP app for my startup within a phased budget...'
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition focus:border-maroon-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />

                    <BudgetPicker
                      lang={lang}
                      budgetId={budgetId}
                      customBudget={customBudget}
                      onSelectBudget={setBudgetId}
                      onChangeCustomBudget={setCustomBudget}
                      inputId="hero-custom-budget"
                      compact
                    />

                    <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                      <a
                        href={buildWhatsAppUrl(waPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-maroon inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>{lang === 'id' ? 'Ajukan ke WhatsApp' : 'Submit via WhatsApp'}</span>
                      </a>
                      <a
                        href="#services"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition-all duration-200 hover:border-maroon-300 hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                      >
                        <span>{lang === 'id' ? 'Atur Layanan & Budget' : 'Pick Modules + Budget'}</span>
                        <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon-100 px-2.5 py-1 text-[11px] font-bold text-maroon-600 dark:bg-maroon-950/70 dark:text-maroon-200">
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
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-maroon-600 dark:text-maroon-300" />
                          <span>{b[lang]}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <a
                        href={buildWhatsAppUrl(waPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-maroon inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>{lang === 'id' ? 'Tanya Ini di WhatsApp' : 'Ask via WhatsApp'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onJumpToDemo(selectedGoal.demoTab)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition-all duration-200 hover:border-maroon-300 hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                      >
                        <span>{lang === 'id' ? 'Coba Demo Live' : 'Try Live Demo'}</span>
                        <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Raised Trust Pillars Strip */}
        <Reveal delayMs={150}>
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200/90 pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800/90">
            {trustPillars.map((item) => (
              <div
                key={item.title.id}
                className="surface-card-sm flex items-start gap-3 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-maroon-300"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-maroon-200/70 bg-maroon-50 dark:border-maroon-500/30 dark:bg-maroon-950/70">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {item.title[lang]}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                    {item.desc[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
