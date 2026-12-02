import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { Lang, PortfolioProject } from '../types';

interface PortfolioSectionProps {
  lang: Lang;
  onSelectProject: (project: PortfolioProject) => void;
}

type FilterKey = 'all' | PortfolioProject['category'];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filters: { id: FilterKey; label: { id: string; en: string } }[] = [
    { id: 'all', label: { id: 'Semua Karya', en: 'All Projects' } },
    { id: 'website_biz', label: { id: 'Website & Kasir', en: 'Web & POS' } },
    { id: 'ai', label: { id: 'AI Agent', en: 'AI Agent' } },
    { id: 'mobile', label: { id: 'Aplikasi HP', en: 'Mobile App' } },
    { id: 'infra', label: { id: 'Jaringan & Server', en: 'Network & Server' } },
    { id: 'iot', label: { id: 'Alat Pintar IoT', en: 'Smart IoT' } },
  ];

  const items =
    filter === 'all' ? PORTFOLIO_DATA : PORTFOLIO_DATA.filter((p) => p.category === filter);

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {lang === 'id' ? 'CONTOH PROYEK NYATA' : 'PROVEN CASE STUDIES'}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {lang === 'id' ? 'Hasil Sistem yang Sudah Membantu Usaha' : 'Real Systems Helping Businesses Run Better'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {lang === 'id'
              ? 'Klik kartu mana saja untuk melihat detail masalah, solusi, hasil nyata, dan mencoba simulasinya.'
              : 'Tap any card to explore the challenge, outcome, and interactive demo.'}
          </p>
        </div>

        {/* Clean wrapping filter bar so nothing clips on small screens */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold transition sm:px-4 ${
                filter === f.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {f.label[lang]}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {items.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-5 text-left transition hover:-translate-y-1 hover:border-blue-400 hover:bg-white hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50 dark:hover:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-blue-100/80 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {project.categoryLabel[lang]}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
                </div>

                <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {project.title[lang]}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <div className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  ✓ {project.resultBadge[lang]}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-blue-600 dark:text-blue-400">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{lang === 'id' ? 'Coba Demo & Detail' : 'Open Demo & Details'}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
