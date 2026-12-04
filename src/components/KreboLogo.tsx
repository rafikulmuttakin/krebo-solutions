import React from 'react';

interface KreboLogoProps {
  className?: string;
}

/**
 * Custom emblem inspired by "Krebo" (male curly/afro hair silhouette)
 * combined with sleek tech visor glasses for Krebo Solutions.
 */
export const KreboLogo: React.FC<KreboLogoProps> = ({ className = 'h-9 w-9' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="krebo-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7A0926" />
          <stop offset="55%" stopColor="#5C0017" />
          <stop offset="100%" stopColor="#29030C" />
        </linearGradient>
      </defs>

      {/* Rounded Badge */}
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#krebo-bg)" />

      {/* Curly "Krebo" Hair Crown Silhouette */}
      <g fill="#FFFFFF">
        <circle cx="24" cy="14" r="6.8" />
        <circle cx="16.2" cy="16.2" r="5.8" />
        <circle cx="31.8" cy="16.2" r="5.8" />
        <circle cx="11.8" cy="22.5" r="5" />
        <circle cx="36.2" cy="22.5" r="5" />
        <circle cx="13" cy="28.2" r="3.6" />
        <circle cx="35" cy="28.2" r="3.6" />
        <circle cx="24" cy="20" r="8.8" />
      </g>

      {/* Neck & Collar Hint */}
      <path
        d="M17.5 40.5C18.5 37.5 21 36.2 24 36.2C27 36.2 29.5 37.5 30.5 40.5"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />

      {/* Minimalist Face Silhouette */}
      <path
        d="M16 24.5C16 21.8 18.4 20.5 24 20.5C29.6 20.5 32 21.8 32 24.5V29.5C32 34.4 28.4 37.8 24 37.8C19.6 37.8 16 34.4 16 29.5V24.5Z"
        fill="#111827"
      />

      {/* Forehead Curly Bangs */}
      <circle cx="19.5" cy="21.5" r="2.6" fill="#FFFFFF" />
      <circle cx="24" cy="21" r="2.8" fill="#FFFFFF" />
      <circle cx="28.5" cy="21.5" r="2.6" fill="#FFFFFF" />

      {/* Smart Tech Glasses / Visor */}
      <rect x="17.2" y="25.6" width="5.8" height="4.2" rx="1.5" fill="#FDE68A" />
      <rect x="25" y="25.6" width="5.8" height="4.2" rx="1.5" fill="#FDE68A" />
      <path d="M23 27.4H25" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

      {/* Friendly Smile */}
      <path
        d="M21.4 33C22.2 34.1 25.8 34.1 26.6 33"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Subtle Gold/Rose Tech Node Accent */}
      <circle cx="38.5" cy="9.8" r="2.3" fill="#FBBF24" />
    </svg>
  );
};
