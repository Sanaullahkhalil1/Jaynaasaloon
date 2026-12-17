import React, { useState } from 'react';
import { PageId, GalleryItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { InstagramFeedWall } from '../components/InstagramFeedWall';
import { ScrollReveal } from '../components/ScrollReveal';
import { SmoothImage } from '../components/SmoothImage';
import { GALLERY_ITEMS, LUXURY_IMAGES } from '../data/salonData';
import { Sparkles, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (serviceTitle?: string, category?: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <div id="gallery-page-container" className="bg-[#faf6ee] dark:bg-[#09090c] text-[#1f1811] dark:text-[#ece6dc]">
      <PageHeader
        title="Visual Showcase & Portfolio"
        scriptAccent="Moments of Elegance"
        subtitle="A visual exploration of our signature Pakistani bridal looks, dimensional hair colors, glowing skin transformations, and University Town saloon ambiance."
        currentPageTitle="Gallery"
        onNavigateHome={() => onNavigate('home')}
        bgImage={LUXURY_IMAGES.heroBridal}
        showBreadcrumb={false}
      />

      <section className="py-14 bg-[#f3ece0] dark:bg-[#0c0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <ScrollReveal direction="up" distance={20} className="flex justify-center mb-12">
            <div className="p-1.5 rounded-2xl bg-white dark:bg-[#14141d] border border-[#dfd1b7] dark:border-[#272534] shadow-sm dark:shadow-none inline-flex flex-wrap justify-center gap-2">
              {[
                { id: 'all', label: 'All Showcase' },
                { id: 'bridal', label: 'Bridal Looks' },
                { id: 'makeup', label: 'Party Glamour' },
                { id: 'hair', label: 'Hair & Color' },
                { id: 'skin', label: 'Skin & Facials' },
                { id: 'studio', label: 'Studio Tour' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setActiveCategory(pill.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeCategory === pill.id
                      ? 'bg-[#d4af37] text-black shadow-md'
                      : 'text-[#4a3b2c] dark:text-[#a89e90] hover:text-[#1f1811] dark:hover:text-white'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Masonry / Grid of Photos with Intersection Observer animations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-25px' }}
                transition={{
                  duration: 0.55,
                  delay: Math.min((idx % 6) * 0.08, 0.4),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedItem(item)}
                className="group relative rounded-3xl overflow-hidden bg-[#121218] border border-[#dfd1b7] dark:border-[#262423] cursor-pointer gold-card-hover h-80 flex flex-col justify-end"
              >
                <SmoothImage
                  src={item.image}
                  alt={item.title}
                  wrapperClassName="absolute inset-0 w-full h-full"
                  className={`w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90 group-hover:brightness-100 ${
                    item.category === 'bridal' || item.category === 'makeup' ? 'object-face-top' : 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                {/* Hover Reveal Overlay */}
                <div className="relative p-6 z-10 space-y-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#d4af37]/25 border border-[#d4af37]/50 text-[#f5ecd2] text-[10px] uppercase font-bold tracking-wider inline-block">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#fbf8f2] group-hover:text-[#dfba73] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#cfc5b5] line-clamp-2 font-light">
                    {item.caption}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#dfba73] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Click to view larger & details</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Banner */}
          <ScrollReveal direction="up" distance={20} delay={0.15}>
            <div className="mt-16 p-8 rounded-3xl bg-white dark:bg-[#121218] border border-[#dfd1b7] dark:border-[#2d2922] shadow-[0_8px_24px_rgba(36,27,18,0.06)] dark:shadow-none text-center space-y-4 max-w-3xl mx-auto">
              <Sparkles className="w-6 h-6 text-[#966917] dark:text-[#d4af37] mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-[#1f1811] dark:text-[#fbf8f2]">
                Love What You See?
              </h3>
              <p className="text-xs text-[#5c4c3c] dark:text-[#a69c8e] max-w-xl mx-auto">
                Our specialists at Jaynaan Beauty Saloon in University Town can customize any of these signature hairstyles, party looks, or facial treatments for you.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  onClick={() => onOpenBooking()}
                  className="px-6 py-3 rounded-full font-semibold text-xs text-black bg-gradient-to-r from-[#f3e7c4] via-[#d4af37] to-[#b38b2f] hover:brightness-110 shadow-md cursor-pointer"
                >
                  Book Your Custom Look
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Before & After Showcase */}
      <BeforeAfterSlider
        onBookTreatment={(title) => onOpenBooking(title, 'Gallery Looks')}
      />

      {/* Real-time Instagram Live Looks Wall */}
      <InstagramFeedWall />

      {/* Lightbox Modal */}
      <GalleryLightbox
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onSelect={(item) => setSelectedItem(item)}
        onBook={(title, cat) => onOpenBooking(title, cat)}
      />
    </div>
  );
};
