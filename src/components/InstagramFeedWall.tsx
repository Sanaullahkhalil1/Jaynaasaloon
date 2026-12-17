import React from 'react';
import { Instagram, ExternalLink, Play } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { ScrollReveal } from './ScrollReveal';
import { SmoothImage } from './SmoothImage';

import igSalonInterior from '../assets/images/ig_salon_interior_1788256771899.jpg';
import igFacialMask from '../assets/images/ig_facial_mask_1788256792863.jpg';
import igNailManicure from '../assets/images/ig_nail_manicure_1788256813514.jpg';
import igHairWash from '../assets/images/ig_hair_wash_1788256839949.jpg';
import igBridalHairBun from '../assets/images/ig_bridal_hair_bun_1788256860993.jpg';
import igCutCreaseEye from '../assets/images/ig_cut_crease_eye_1788256883395.jpg';

interface InstagramPost {
  id: string;
  image: string;
  tag: string;
  caption: string;
  isVideo?: boolean;
}

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: igSalonInterior,
    tag: '#SaloonSanctuary',
    caption: 'University Town Studio Interiors',
    isVideo: false,
  },
  {
    id: 'ig-2',
    image: igFacialMask,
    tag: '#HerbalHydraFacial',
    caption: 'Soothing Mask & Skin Hydration',
    isVideo: false,
  },
  {
    id: 'ig-3',
    image: igNailManicure,
    tag: '#ManiPediSpa',
    caption: 'Classic Red Gel Nail Finish',
    isVideo: false,
  },
  {
    id: 'ig-4',
    image: igHairWash,
    tag: '#HairSpaRitual',
    caption: 'Nourishing Wash & Silk Rinse',
    isVideo: true,
  },
  {
    id: 'ig-5',
    image: igBridalHairBun,
    tag: '#BridalHairdo',
    caption: 'Intricate Bridal Floral & Bun Pinning',
    isVideo: false,
  },
  {
    id: 'ig-6',
    image: igCutCreaseEye,
    tag: '#HDEyeArtistry',
    caption: 'Gold Shimmer & Cut-Crease Glamour',
    isVideo: true,
  },
];

export const InstagramFeedWall: React.FC<{ className?: string }> = ({ className = '' }) => {
  const instagramLink = SALON_INFO.instagramUrl;

  return (
    <section id="instagram-feed-section" className={`py-16 bg-[#faf6ee] dark:bg-[#09090c] border-b border-[#e3d5ba] dark:border-[#1e1c18] ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={20}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 text-center sm:text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fbf3e0] dark:bg-[#1e1810] border border-[#c89d3c] dark:border-[#d4af37]/40 text-xs text-[#8f6314] dark:text-[#dfba73] font-medium mb-2">
                <Instagram className="w-3.5 h-3.5" />
                <span>Follow Our Daily Glamour</span>
              </div>
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 justify-center sm:justify-start"
              >
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1f1811] dark:text-[#fbf8f2] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors break-all sm:break-normal">
                  {SALON_INFO.instagramHandle}
                </h2>
                <ExternalLink className="w-5 h-5 text-[#6d5c4b] dark:text-[#8e8577] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors opacity-0 group-hover:opacity-100 shrink-0" />
              </a>
              <p className="text-xs text-[#5c4c3c] dark:text-[#a69c8e] mt-1">
                Behind-the-scenes artistry, skincare rituals, and bridal looks from our University Town saloon, Peshawar.
              </p>
            </div>

            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full bg-white hover:bg-[#fbf3e0] dark:bg-[#181824] dark:hover:bg-[#252538] border border-[#c89d3c] dark:border-[#d4af37]/50 text-xs font-semibold text-[#1f1811] dark:text-[#f5ecd2] flex items-center gap-2.5 shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all cursor-pointer group shrink-0"
            >
              <Instagram className="w-4 h-4 text-[#8f6314] dark:text-[#dfba73] group-hover:scale-110 transition-transform" />
              <span>Follow On Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5c4c3c] dark:text-[#a69c8e] group-hover:text-[#8f6314] dark:group-hover:text-[#dfba73] transition-colors" />
            </a>
          </div>
        </ScrollReveal>

        {/* 6-Grid Square Image Wall */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <ScrollReveal
              key={post.id}
              direction="up"
              distance={20}
              delay={idx * 0.05}
              className="h-full"
            >
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View Jaynaan Beauty Saloon ${post.tag} on Instagram`}
                className="group relative aspect-square rounded-2xl overflow-hidden block bg-[#efe7d8] dark:bg-[#14141d] border border-[#dfd1b7] dark:border-[#25232d] hover:border-[#b58628] dark:hover:border-[#d4af37] shadow-md dark:shadow-lg hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300 cursor-pointer"
              >
                <SmoothImage
                  src={post.image}
                  alt={`Jaynaan Beauty Saloon ${post.caption}`}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-95 group-hover:brightness-75"
                  loading="lazy"
                />

                {post.isVideo && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 backdrop-blur-sm flex items-center justify-center text-white z-10 border border-white/20">
                    <Play className="w-3 h-3 fill-white ml-0.5" />
                  </div>
                )}

                <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-white z-20">
                  <div className="flex justify-between items-start gap-1">
                    <span className="text-[10px] font-bold text-[#dfba73] bg-black/60 px-2 py-0.5 rounded-full border border-[#d4af37]/40 truncate">
                      {post.tag}
                    </span>
                    <Instagram className="w-4 h-4 text-[#dfba73] shrink-0" />
                  </div>

                  <p className="text-[11px] font-medium text-center text-[#f5ecd2] leading-snug">
                    {post.caption}
                  </p>

                  <div className="text-[9px] text-center text-[#dfba73] font-semibold tracking-wider uppercase">
                    View Profile →
                  </div>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
