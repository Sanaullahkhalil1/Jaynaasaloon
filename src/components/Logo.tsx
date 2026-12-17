import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'circle' | 'horizontal' | 'compact';
  className?: string;
  onClick?: () => void;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'circle',
  className = '',
  onClick,
  showText = true,
}) => {
  const sizeMap = {
    sm: { diameter: 46, textScale: 'text-sm', subScale: 'text-[9px]' },
    md: { diameter: 62, textScale: 'text-base', subScale: 'text-[10px]' },
    lg: { diameter: 92, textScale: 'text-xl', subScale: 'text-xs' },
    xl: { diameter: 136, textScale: 'text-2xl', subScale: 'text-sm' },
  };

  const { diameter } = sizeMap[size];

  // Precision vector rendering of Jaynaan's Official Black & Gold Emblem
  const EmblemSVG = (
    <svg
      viewBox="0 0 300 300"
      className="w-full h-full drop-shadow-md select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Background deep luxury black gradient */}
        <radialGradient id="logoBlackBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#141416" />
          <stop offset="85%" stopColor="#08080a" />
          <stop offset="100%" stopColor="#040405" />
        </radialGradient>

        {/* Rich Shimmering Gold Gradient */}
        <linearGradient id="goldShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#faecd0" />
          <stop offset="20%" stopColor="#e7c376" />
          <stop offset="50%" stopColor="#c59837" />
          <stop offset="80%" stopColor="#f3d793" />
          <stop offset="100%" stopColor="#a37622" />
        </linearGradient>

        {/* Ring Gold Gradient */}
        <linearGradient id="goldRing" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c59837" />
          <stop offset="30%" stopColor="#faecd0" />
          <stop offset="70%" stopColor="#c59837" />
          <stop offset="100%" stopColor="#faecd0" />
        </linearGradient>
      </defs>

      {/* Outer Black Circular Background */}
      <circle cx="150" cy="150" r="146" fill="url(#logoBlackBg)" />

      {/* Double Gold Ring Border */}
      <circle cx="150" cy="150" r="143" fill="none" stroke="url(#goldRing)" strokeWidth="4.5" />
      <circle cx="150" cy="150" r="136" fill="none" stroke="url(#goldShimmer)" strokeWidth="1.2" opacity="0.8" />

      {/* Royal 5-Point Crown */}
      <g transform="translate(150, 48) scale(0.65)">
        <path
          d="M -42 0 L -30 -24 L -12 -8 L 0 -30 L 12 -8 L 30 -24 L 42 0 C 25 6 -25 6 -42 0 Z"
          fill="url(#goldShimmer)"
        />
        {/* Crown Jewels (5 pearls/diamonds) */}
        <circle cx="-30" cy="-26" r="3" fill="url(#goldRing)" />
        <circle cx="-12" cy="-10" r="2.5" fill="url(#goldRing)" />
        <circle cx="0" cy="-33" r="3.5" fill="url(#goldRing)" />
        <circle cx="12" cy="-10" r="2.5" fill="url(#goldRing)" />
        <circle cx="30" cy="-26" r="3" fill="url(#goldRing)" />
        {/* Crown Base Arch */}
        <path d="M -40 2 C -20 7 20 7 40 2" stroke="url(#goldRing)" strokeWidth="1.5" fill="none" />
      </g>

      {/* Central Monogram Circle with Baroque Scroll Flourishes */}
      <circle cx="150" cy="104" r="38" fill="none" stroke="url(#goldRing)" strokeWidth="3" />

      {/* Left Filigree Scroll Wing */}
      <path
        d="M 112 104 C 95 104 78 88 65 98 C 55 106 58 122 74 122 C 90 122 105 110 116 112"
        fill="none"
        stroke="url(#goldShimmer)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 80 114 C 70 120 62 128 55 125 C 48 122 52 110 65 108"
        fill="none"
        stroke="url(#goldShimmer)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="60" cy="120" r="2.2" fill="url(#goldShimmer)" />

      {/* Right Filigree Scroll Wing */}
      <path
        d="M 188 104 C 205 104 222 88 235 98 C 245 106 242 122 226 122 C 210 122 195 110 184 112"
        fill="none"
        stroke="url(#goldShimmer)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 220 114 C 230 120 238 128 245 125 C 252 122 248 110 235 108"
        fill="none"
        stroke="url(#goldShimmer)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="240" cy="120" r="2.2" fill="url(#goldShimmer)" />

      {/* Monogram J */}
      <text
        x="150"
        y="124"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="54"
        fontWeight="bold"
        fill="url(#goldShimmer)"
        textAnchor="middle"
      >
        J
      </text>

      {/* Brand Title: JAYNAAN */}
      <text
        x="150"
        y="178"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="34"
        fontWeight="bold"
        letterSpacing="4"
        fill="url(#goldShimmer)"
        textAnchor="middle"
      >
        JAYNAAN
      </text>

      {/* Subtitle: BEAUTY SALOON & MAKEUP STUDIO */}
      <text
        x="150"
        y="198"
        fontFamily="'Montserrat', 'Helvetica Neue', Arial, sans-serif"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="2.2"
        fill="url(#goldRing)"
        textAnchor="middle"
      >
        BEAUTY SALOON &amp; MAKEUP STUDIO
      </text>

      {/* Elegant Ornamental Divider with Center Knot */}
      <g transform="translate(150, 210)">
        <line x1="-80" y1="0" x2="-22" y2="0" stroke="url(#goldShimmer)" strokeWidth="1.2" />
        {/* Infinity loop / petal center */}
        <ellipse cx="-11" cy="0" rx="6" ry="3.5" fill="none" stroke="url(#goldShimmer)" strokeWidth="1.2" />
        <circle cx="0" cy="0" rx="3" ry="3" fill="url(#goldShimmer)" />
        <ellipse cx="11" cy="0" rx="6" ry="3.5" fill="none" stroke="url(#goldShimmer)" strokeWidth="1.2" />
        <line x1="22" y1="0" x2="80" y2="0" stroke="url(#goldShimmer)" strokeWidth="1.2" />
      </g>

      {/* Woman's Profile Silhouette with Leaves (Bottom Emblem Motif) */}
      <g transform="translate(150, 222) scale(0.6)">
        {/* Hair and face outline */}
        <path
          d="M -12 0 C -18 10 -25 25 -20 40 C -18 48 -10 56 -2 60 C -10 52 -12 40 -6 32 C 0 24 10 20 14 12 C 16 8 16 0 10 -4 C 4 -8 -6 -8 -12 0 Z"
          fill="url(#goldShimmer)"
          opacity="0.9"
        />
        {/* Delicate face profile line */}
        <path
          d="M 6 12 C 10 18 14 26 12 34 C 11 38 7 40 8 44 C 9 46 12 48 10 52 C 8 55 4 58 -2 60"
          fill="none"
          stroke="url(#goldRing)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Flowing hair curls */}
        <path
          d="M -16 16 C -28 32 -26 52 -18 64 C -12 72 -4 78 4 80"
          fill="none"
          stroke="url(#goldShimmer)"
          strokeWidth="1.6"
        />
        <path
          d="M -22 30 C -32 46 -28 62 -22 72"
          fill="none"
          stroke="url(#goldShimmer)"
          strokeWidth="1.2"
        />
        {/* Floral leaf / blossom in hair */}
        <path
          d="M 18 24 C 28 20 32 26 24 32 C 32 36 28 42 20 38 C 16 46 10 40 14 34 Z"
          fill="url(#goldShimmer)"
        />
      </g>
    </svg>
  );

  if (variant === 'compact' && showText) {
    return (
      <div
        id="jaynaan-logo-header"
        onClick={onClick}
        className={`flex items-center gap-2 sm:gap-3 cursor-pointer select-none group min-w-0 ${className}`}
      >
        <div
          style={{ width: diameter, height: diameter }}
          className="relative shrink-0 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_15px_rgba(212,175,55,0.35)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] group-hover:scale-105 transition-all duration-300"
        >
          {EmblemSVG}
        </div>
        <div className="flex flex-col text-left min-w-0">
          <span className="font-serif text-sm sm:text-lg lg:text-xl tracking-[0.14em] sm:tracking-[0.18em] font-bold text-[#1f1811] dark:text-[#fbf8f2] uppercase group-hover:text-[#966917] dark:group-hover:text-[#dfba73] transition-colors leading-tight truncate">
            Jaynaan
          </span>
          <span className="text-[8px] sm:text-[9px] lg:text-[10px] tracking-[0.16em] sm:tracking-[0.22em] text-[#8f6314] dark:text-[#d4af37] uppercase font-semibold truncate">
            Beauty Saloon &amp; Studio
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      id="jaynaan-logo-circle"
      onClick={onClick}
      className={`relative inline-flex flex-col items-center justify-center cursor-pointer select-none group ${className}`}
    >
      <div
        style={{ width: diameter, height: diameter }}
        className="relative shrink-0 rounded-full shadow-[0_6px_25px_rgba(0,0,0,0.6),0_0_20px_rgba(212,175,55,0.35)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] group-hover:scale-105 transition-all duration-300"
      >
        {EmblemSVG}
      </div>
    </div>
  );
};
