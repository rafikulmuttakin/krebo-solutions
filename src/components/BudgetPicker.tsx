import React from 'react';
import { Wallet } from 'lucide-react';
import { BUDGET_OPTIONS } from '../data/content';
import { Lang } from '../types';

interface BudgetPickerProps {
  lang: Lang;
  budgetId: string;
  customBudget: string;
  onSelectBudget: (id: string) => void;
  onChangeCustomBudget: (value: string) => void;
  inputId?: string;
  compact?: boolean;
}

export function getBudgetSummaryLabel(
  lang: Lang,
  budgetId: string,
  customBudget: string
): string {
  if (budgetId === 'custom') {
    return customBudget.trim() || (lang === 'id' ? 'Sesuai kesepakatan' : 'Custom / Negotiable');
  }
  const found = BUDGET_OPTIONS.find((b) => b.id === budgetId);
  return found ? found.label[lang] : BUDGET_OPTIONS[0].label[lang];
}

export const BudgetPicker: React.FC<BudgetPickerProps> = ({
  lang,
  budgetId,
  customBudget,
  onSelectBudget,
  onChangeCustomBudget,
  inputId = 'custom-budget-input',
  compact = false,
}) => {
  const selected = BUDGET_OPTIONS.find((b) => b.id === budgetId) || BUDGET_OPTIONS[0];

  return (
    <div className="min-w-0">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 dark:text-slate-200">
          <Wallet className="h-3.5 w-3.5 shrink-0 text-maroon-600 dark:text-maroon-300" />
          <span>{lang === 'id' ? 'Target Budget Anda (Opsional):' : 'Your Target Budget (Optional):'}</span>
        </span>
      </div>

      <div
        className={`grid gap-1.5 ${
          compact
            ? 'grid-cols-2 min-[380px]:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-3'
        }`}
      >
        {BUDGET_OPTIONS.map((opt) => {
          const active = budgetId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectBudget(opt.id)}
              className={`min-h-[38px] min-w-0 rounded-xl border px-2.5 py-2 text-center text-[11px] font-bold leading-tight transition-all duration-200 active:scale-[0.98] ${
                active
                  ? 'border-maroon-600 bg-maroon-600 text-white shadow-[0_6px_14px_-4px_rgba(92,0,23,0.45)]'
                  : 'border-slate-200 bg-white text-slate-700 shadow-sm hover:border-maroon-300 hover:bg-maroon-50/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {opt.label[lang]}
            </button>
          );
        })}
      </div>

      {budgetId === 'custom' && (
        <div className="animate-panel-in mt-2.5">
          <input
            id={inputId}
            type="text"
            value={customBudget}
            onChange={(e) => onChangeCustomBudget(e.target.value)}
            placeholder={
              lang === 'id'
                ? 'Tulis budget Anda, misal: Rp 4,5 juta / Rp 12 juta bertahap'
                : 'Enter your budget, e.g.: IDR 5M / staged IDR 15M'
            }
            className="w-full rounded-xl border border-maroon-300 bg-white px-3.5 py-2.5 text-sm shadow-inner outline-none transition focus:border-maroon-600 dark:border-maroon-500/40 dark:bg-slate-950 dark:text-white"
          />
        </div>
      )}

      <p className="mt-2 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
        {selected.hint[lang]}
      </p>
    </div>
  );
};
