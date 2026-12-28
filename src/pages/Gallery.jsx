import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';
import { GalleryLightbox } from '@/components/sections/GalleryLightbox';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { galleryCategories, galleryItems } from '@/data/gallery';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Visual Gallery"
        description="See pictures of VK Products: herbal lehyam, purses, belts, cosmetics and traditional brass vessels."
        canonicalPath="/gallery"
      />

      <PageHeroBanner
        eyebrow="Photographic Study"
        title="Visual Gallery"
        subtitle="All our products in pictures"
        description="See our herbal lehyam, purses, belts and cosmetics, along with traditional brass and terracotta vessels."
      />

      <section className="bg-[#FFFFFF] text-[#17332B] py-16 md:py-24">
        <div className="vk-container">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#0B6E50]/15 pb-6 mb-12"
          >
            {galleryCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
                    isSelected
                      ? 'bg-[#0B6E50] text-[#FFFFFF]'
                      : 'bg-[#F0FAF8] text-[#0B6E50]/75 hover:text-[#0B6E50] hover:bg-[#3CC9A3]/20'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
            {filteredItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: LUXURY_EASE,
                }}
                className="break-inside-avoid group border border-[#0B6E50]/15 bg-[#F0FAF8]/65 overflow-hidden transition-colors duration-300 hover:border-[#3CC9A3] rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left"
                  aria-label={`Open full-screen preview: ${item.title}`}
                >
                  <div className="relative overflow-hidden bg-[#07503C]/10">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-[#07503C]/0 group-hover:bg-[#07503C]/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex h-12 w-12 items-center justify-center bg-[#FFFFFF] text-[#07503C] shadow-lg rounded-full">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <figcaption className="p-5 sm:p-6">
                    <p className="text-xs text-accent font-semibold">
                      {galleryCategories.find((c) => c.id === item.category)?.label}
                    </p>
                    <h2 className="mt-1 font-display text-2xl text-[#0B6E50]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#17332B]/75">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>

          <div className="mt-14 max-w-4xl mx-auto">
            <DisclaimerNotice />
          </div>
        </div>
      </section>

      <ContactCtaSection />

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
