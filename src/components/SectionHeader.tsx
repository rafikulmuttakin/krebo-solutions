import React from 'react';
import { Reveal } from './MotionReveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <Reveal>
      <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
        <div
          className={`inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-maroon-600 dark:text-maroon-300 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-[2px] w-5 rounded-full bg-maroon-600 dark:bg-maroon-400" />
          <span>{eyebrow}</span>
        </div>

        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
};
