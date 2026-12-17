import React, { useState, useRef, useEffect } from 'react';
import { LUXURY_IMAGES } from '../data/salonData';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  scriptAccent?: string;
  currentPageTitle?: string;
  onNavigateHome?: () => void;
  bgImage?: string;
  showBreadcrumb?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  scriptAccent,
  bgImage = LUXURY_IMAGES.salonInterior,
}) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [bgImage]);

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-[#121116] border-b border-[#e3d5ba] dark:border-[#211f1c] overflow-hidden">
      {/* Background Image with Soft Placeholder & 50% Black Overlay Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#191720] via-[#121116] to-[#0b0c10]">
        <img
          ref={imgRef}
          src={bgImage}
          alt={title}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`w-full h-full object-cover object-center scale-100 transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Script Accent */}
        {scriptAccent && (
          <p className="font-script text-2xl sm:text-3xl md:text-4xl text-[#dfba73] mb-2 drop-shadow-sm">
            {scriptAccent}
          </p>
        )}

        {/* Main Title */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#fbf8f2] font-semibold tracking-tight uppercase max-w-4xl mx-auto leading-tight drop-shadow-md">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-4 text-xs sm:text-sm md:text-base text-[#ded8cb] max-w-2xl mx-auto leading-relaxed font-normal drop-shadow-sm">
            {subtitle}
          </p>
        )}

        {/* Gold ornamental center divider */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
          <div className="w-2 h-2 rotate-45 bg-[#d4af37]" />
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
        </div>
      </div>
    </section>
  );
};
