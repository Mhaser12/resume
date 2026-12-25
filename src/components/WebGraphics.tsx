import type { SkillCategoryId } from '../data/portfolio';

/**
 * Original detailed geometric spider emblem (no copyrighted Marvel trademark).
 */
export function SpiderEmblemSvg({
  className = 'h-8 w-8',
  bodyColor = 'currentColor',
  accentColor = '#E62429',
}: {
  className?: string;
  bodyColor?: string;
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Upper leg pair 1 */}
      <path
        d="M27 25 L19 16 L17 6 M37 25 L45 16 L47 6"
        stroke={bodyColor}
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Upper leg pair 2 */}
      <path
        d="M25 29 L13 22 L9 14 M39 29 L51 22 L55 14"
        stroke={bodyColor}
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Lower leg pair 3 */}
      <path
        d="M25 34 L12 39 L8 50 M39 34 L52 39 L56 50"
        stroke={bodyColor}
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Lower leg pair 4 */}
      <path
        d="M27 38 L18 46 L18 58 M37 38 L46 46 L46 58"
        stroke={bodyColor}
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Cephalothorax */}
      <polygon points="32,18 37,25 32,31 27,25" fill={bodyColor} />
      {/* Abdomen */}
      <polygon points="32,30 39,39 32,52 25,39" fill={accentColor} stroke={bodyColor} strokeWidth="1.6" />
      {/* Inner faceted highlight */}
      <polygon points="32,35 35,40 32,46 29,40" fill="#F5F5F5" fillOpacity="0.88" />
    </svg>
  );
}

export function CornerWebSvg({
  className = '',
  strokeColor = 'rgba(245,245,245,0.22)',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Radial anchor strands */}
      <line x1="0" y1="0" x2="280" y2="20" stroke={strokeColor} strokeWidth="1.3" />
      <line x1="0" y1="0" x2="262" y2="100" stroke={strokeColor} strokeWidth="1.3" />
      <line x1="0" y1="0" x2="215" y2="184" stroke={strokeColor} strokeWidth="1.3" />
      <line x1="0" y1="0" x2="136" y2="245" stroke={strokeColor} strokeWidth="1.3" />
      <line x1="0" y1="0" x2="44" y2="275" stroke={strokeColor} strokeWidth="1.3" />

      {/* Concentric scalloped web arcs */}
      <path
        d="M52 4 Q48 16 49 19 Q41 29 40 34 Q29 42 25 45 Q13 48 8 51"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M104 8 Q95 30 98 38 Q81 56 80 68 Q58 84 50 90 Q28 96 16 102"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M156 12 Q144 46 147 57 Q122 83 120 102 Q88 125 75 135 Q42 146 24 153"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M210 16 Q192 62 196 76 Q162 110 160 136 Q118 165 100 180 Q56 196 32 204"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M262 19 Q240 78 245 94 Q202 138 200 170 Q148 208 125 225 Q70 246 40 256"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
    </svg>
  );
}

/**
 * Spiderweb radial motif placed subtly behind section headings.
 */
export function HeadingWebBackdrop({
  className = '',
  strokeColor = 'rgba(230,36,41,0.22)',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="110" cy="70" r="24" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="110" cy="70" r="46" stroke={strokeColor} strokeWidth="1" />
      <circle cx="110" cy="70" r="68" stroke={strokeColor} strokeWidth="0.9" />
      {[0, 30, 60, 90, 120, 150].map((deg) => (
        <line
          key={deg}
          x1="110"
          y1="70"
          x2={110 + Math.cos((deg * Math.PI) / 180) * 106}
          y2={70 + Math.sin((deg * Math.PI) / 180) * 106}
          stroke={strokeColor}
          strokeWidth="0.9"
        />
      ))}
      {[180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="110"
          y1="70"
          x2={110 + Math.cos((deg * Math.PI) / 180) * 106}
          y2={70 + Math.sin((deg * Math.PI) / 180) * 106}
          stroke={strokeColor}
          strokeWidth="0.9"
        />
      ))}
    </svg>
  );
}

/**
 * Web-shaped scalloped SVG divider between comic chapters.
 */
export function WebSectionDivider({
  topColor = '#071426',
  bottomColor = '#F5F5F5',
  accentColor = '#E62429',
}: {
  topColor?: string;
  bottomColor?: string;
  accentColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative -my-px w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16"
      >
        {/* Scalloped web festoon fill */}
        <path
          d="M0,72 L0,20 Q120,66 240,18 Q360,66 480,18 Q600,66 720,18 Q840,66 960,18 Q1080,66 1200,18 Q1320,66 1440,20 L1440,72 Z"
          fill={bottomColor}
        />
        {/* Crisp silk web outline */}
        <path
          d="M0,20 Q120,66 240,18 Q360,66 480,18 Q600,66 720,18 Q840,66 960,18 Q1080,66 1200,18 Q1320,66 1440,20"
          fill="none"
          stroke={accentColor}
          strokeWidth="3"
        />
        <path
          d="M0,8 Q120,52 240,6 Q360,52 480,6 Q600,52 720,6 Q840,52 960,6 Q1080,52 1200,6 Q1320,52 1440,8"
          fill="none"
          stroke="rgba(245,245,245,0.28)"
          strokeWidth="1.2"
        />
        {/* Vertical web drop pins */}
        {[240, 480, 720, 960, 1200].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="20" stroke={accentColor} strokeWidth="2" />
        ))}
      </svg>
    </div>
  );
}

export function ComicMarqueeDivider({
  items,
  variant = 'red',
}: {
  items: string[];
  variant?: 'red' | 'blue' | 'dark';
}) {
  const repeated = [...items, ...items, ...items, ...items];
  const bgClass =
    variant === 'red'
      ? 'bg-[var(--theme-accent)] text-[#F5F5F5] border-y-2 border-[#071426]'
      : variant === 'blue'
        ? 'bg-[var(--theme-secondary)] text-[#F5F5F5] border-y-2 border-[#071426]'
        : 'bg-[var(--theme-surface)] text-[#F5F5F5] border-y-2 border-[#F5F5F5]/15';

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden py-2.5 select-none ${bgClass}`}
    >
      <div className="flex w-max animate-comic-marquee items-center gap-8 whitespace-nowrap font-display text-lg font-extrabold tracking-[0.14em] uppercase">
        {repeated.map((item, index) => (
          <span key={`${item}-${index}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <SpiderEmblemSvg
              className="h-4 w-4 opacity-90"
              bodyColor="#F5F5F5"
              accentColor="#071426"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function PowerEmblem({
  categoryId,
  className = 'h-7 w-7',
}: {
  categoryId: Exclude<SkillCategoryId, 'all'>;
  className?: string;
}) {
  switch (categoryId) {
    case 'programming':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M11 8L4 16L11 24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
          <path d="M21 8L28 16L21 24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
          <line x1="18.5" y1="6" x2="13.5" y2="26" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    case 'frontend':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="5" width="24" height="17" stroke="currentColor" strokeWidth="2.4" />
          <line x1="4" y1="10.5" x2="28" y2="10.5" stroke="currentColor" strokeWidth="2" />
          <line x1="16" y1="22" x2="16" y2="27" stroke="currentColor" strokeWidth="2.4" />
          <line x1="10" y1="27" x2="22" y2="27" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    case 'backend':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5" stroke="currentColor" strokeWidth="2.4" />
          <polygon points="16,10 22,13.2 22,19.8 16,23 10,19.8 10,13.2" fill="currentColor" />
        </svg>
      );
    case 'databases':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8" rx="10" ry="4" stroke="currentColor" strokeWidth="2.4" />
          <path d="M6 8V16C6 18.2 10.5 20 16 20C21.5 20 26 18.2 26 16V8" stroke="currentColor" strokeWidth="2.4" />
          <path d="M6 16V24C6 26.2 10.5 28 16 28C21.5 28 26 26.2 26 24V16" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
    case 'data-analytics':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="17" width="6" height="11" stroke="currentColor" strokeWidth="2.2" />
          <rect x="13" y="11" width="6" height="17" stroke="currentColor" strokeWidth="2.2" />
          <rect x="22" y="5" width="6" height="23" stroke="currentColor" strokeWidth="2.2" />
          <path d="M5 13L13 8L20 10L28 3" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'tools':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
          <line x1="16" y1="2" x2="16" y2="8" stroke="currentColor" strokeWidth="2.4" />
          <line x1="16" y1="24" x2="16" y2="30" stroke="currentColor" strokeWidth="2.4" />
          <line x1="2" y1="16" x2="8" y2="16" stroke="currentColor" strokeWidth="2.4" />
          <line x1="24" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      );
  }
}
