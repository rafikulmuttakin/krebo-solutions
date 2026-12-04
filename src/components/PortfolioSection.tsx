import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/content';
import { Lang, PortfolioProject } from '../types';
import { Reveal } from './MotionReveal';
import { SectionHeader } from './SectionHeader';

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
      className="scroll-mt-16 border-b border-slate-200 bg-white py-10 sm:py-14 lg:py-16 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'id' ? 'CONTOH PROYEK NYATA' : 'PROVEN CASE STUDIES'}
          title={
            lang === 'id'
              ? 'Hasil Sistem yang Sudah Membantu Usaha'
              : 'Real Systems Helping Businesses Run Better'
          }
          subtitle={
            lang === 'id'
              ? 'Klik kartu mana saja untuk melihat detail masalah, solusi, hasil nyata, dan mencoba simulasinya.'
              : 'Tap any card to explore the challenge, outcome, and interactive demo.'
          }
        />

        {/* Clean wrapping filter bar */}
        <Reveal delayMs={70}>
          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 ease-soft active:scale-[0.98] sm:px-4 ${
                  filter === f.id
                    ? 'bg-maroon-600 text-white shadow-md shadow-maroon-900/20'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-maroon-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {f.label[lang]}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div key={filter} className="animate-panel-in mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {items.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 45} className="h-full">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="surface-card-sm group flex h-full w-full flex-col justify-between p-5 text-left transition-all duration-300 ease-soft hover:-translate-y-1 hover:border-maroon-400 hover:shadow-[0_22px_42px_-10px_rgba(15,23,42,0.18),0_8px_16px_-4px_rgba(92,0,23,0.10)] active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-slate-400">
                        0{idx + 1}
                      </span>
                      <span className="rounded-lg bg-maroon-50 px-2.5 py-1 text-[11px] font-bold text-maroon-600 dark:bg-maroon-950/60 dark:text-maroon-200">
                        {project.categoryLabel[lang]}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon-600 dark:group-hover:text-maroon-300" />
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-maroon-600 dark:text-white dark:group-hover:text-maroon-200">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/80 px-3 py-2 text-xs font-bold text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
                    ✓ {project.resultBadge[lang]}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-maroon-600 dark:text-maroon-300">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{lang === 'id' ? 'Lihat Detail & Demo' : 'Open Demo & Details'}</span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
