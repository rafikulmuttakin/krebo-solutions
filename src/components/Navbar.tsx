import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { UI_COPY } from '../data/content';
import { Lang } from '../types';
import { KreboLogo } from './KreboLogo';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  selectedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  darkMode,
  onToggleDark,
  selectedCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const links = [
    { href: '#demos', label: UI_COPY.nav.demos[lang] },
    { href: '#services', label: UI_COPY.nav.services[lang], badge: selectedCount },
    { href: '#portfolio', label: UI_COPY.nav.portfolio[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-t-maroon-600 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors duration-300 dark:border-b-slate-800/90 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 min-[380px]:px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-2 min-[380px]:gap-2.5"
        >
          <KreboLogo className="h-8 w-8 min-[380px]:h-9 min-[380px]:w-9 shrink-0 shadow-sm transition-transform duration-300 ease-soft group-hover:scale-105 sm:h-10 sm:w-10" />
          <span className="whitespace-nowrap text-[13px] min-[380px]:text-sm font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-white">
            {SITE_CONFIG.brandName}{' '}
            <span className="text-maroon-600 dark:text-maroon-300">{SITE_CONFIG.brandSuffix}</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-maroon-50 hover:text-maroon-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-maroon-300"
            >
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-maroon-600 px-1.5 text-[11px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="flex h-8 min-[380px]:h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 min-[380px]:px-2.5 text-[11px] min-[380px]:text-xs font-bold text-slate-700 transition-all duration-200 hover:border-maroon-300 hover:bg-maroon-50/50 active:scale-95 sm:h-10 sm:px-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span className={lang === 'id' ? 'text-maroon-600 dark:text-maroon-300' : 'opacity-45'}>ID</span>
            <span className="opacity-30">/</span>
            <span className={lang === 'en' ? 'text-maroon-600 dark:text-maroon-300' : 'opacity-45'}>EN</span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Light mode' : 'Dark mode'}
            className="flex h-8 w-8 min-[380px]:h-9 min-[380px]:w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:border-maroon-300 hover:bg-maroon-50/50 active:scale-95 sm:h-10 sm:w-10 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-400 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-maroon hidden items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{UI_COPY.nav.cta[lang]}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 min-[380px]:h-9 min-[380px]:w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-200 hover:bg-slate-50 active:scale-95 sm:h-10 sm:w-10 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="animate-panel-in border-t border-slate-200 bg-white px-4 py-4 sm:px-6 lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto grid max-w-6xl gap-2 sm:grid-cols-2">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-800 transition-colors hover:bg-maroon-50 hover:text-maroon-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="rounded-full bg-maroon-600 px-2 py-0.5 text-xs font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-maroon-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-maroon-600/20 transition hover:bg-maroon-700 sm:col-span-2 sm:hidden"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {UI_COPY.nav.cta[lang]} ({SITE_CONFIG.whatsappDisplay})
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
