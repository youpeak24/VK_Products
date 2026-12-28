import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { MagneticButton } from '@/components/common/MagneticButton';
import { PackDetailModal } from '@/components/products/PackDetailModal';
import { ProductTiles } from '@/components/products/ProductTiles';
import { ProductHighlightsSection } from '@/components/sections/ProductHighlightsSection';
import { ProductOverviewSection } from '@/components/sections/ProductOverviewSection';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { GalleryLightbox } from '@/components/sections/GalleryLightbox';
import { FounderSection } from '@/components/sections/FounderSection';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { faqItems } from '@/data/faq';
import { galleryItems } from '@/data/gallery';

const galleryPreview = galleryItems.slice(0, 6);
const faqPreview = faqItems.slice(0, 5);

export default function Home() {
  const [selectedPack, setSelectedPack] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <>
      <SeoHead canonicalPath="/" includeOrganizationSchema includeProductSchema />

      {/* Hero */}
      <section className="vk-glow text-[#17332B] pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="vk-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h1 className="heading-hero text-[#17332B]">
              Herbal lehyam, purses, belts and{' '}
              <span className="text-vk-gradient">cosmetics</span>
            </h1>
            <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#17332B]/80">
              See everything from VK Products in one place. Pick a product to know more about it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href="#all-products" variant="forest">
                <span>See products</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton to="/contact" variant="outlineForest">
                <span>Contact us</span>
              </MagneticButton>
            </div>
          </div>

          <ProductTiles>
            <li>
              <a
                href="#all-products"
                className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl sm:rounded-3xl bg-vk-gradient p-3 text-center text-sm sm:text-lg font-semibold text-[#FFFFFF]"
              >
                <span>All products</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          </ProductTiles>
        </div>
      </section>

      <ProductOverviewSection onSelectPack={setSelectedPack} />

      <ProductHighlightsSection onSelectPack={setSelectedPack} />

      {/* About */}
      <section className="bg-[#FFFFFF] text-[#17332B] pb-4">
        <div className="vk-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="heading-section">Rooted in tradition, inspired by nature</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-[#17332B]/80">
              VK Products brings together a traditional herbal lehyam, purses, belts and
              cosmetics, shown clearly and without exaggerated or medical claims.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton to="/about" variant="forest">
                <span>About us</span>
              </MagneticButton>
              <MagneticButton to="/herbal-heritage" variant="outlineForest">
                <span>Herbal heritage</span>
              </MagneticButton>
            </div>
          </div>
          <img
            src="/images/gallery/heritage-vessels.webp"
            alt="Hammered brass vessel and terracotta bowls on carved teakwood in morning sunlight"
            width={1344}
            height={756}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-[2rem] object-cover"
          />
        </div>
      </section>

      <FounderSection />

      {/* Gallery */}
      <section className="bg-[#F0FAF8] text-[#17332B] py-16 md:py-20">
        <div className="vk-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="heading-section">Gallery</h2>
            <Link
              to="/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0B6E50] hover:text-accent"
            >
              <span>See all pictures</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5">
            {galleryPreview.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View larger picture: ${item.title}`}
                  className="group block aspect-square w-full overflow-hidden rounded-3xl"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FFFFFF] text-[#17332B] pt-16 md:pt-20">
        <div className="vk-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="heading-section">Common questions</h2>
            <div className="mt-6">
              <MagneticButton to="/faq" variant="outlineForest">
                <span>See all questions</span>
              </MagneticButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqPreview} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Have a question?"
        description="Send VK Products a message about any product you see here."
      />

      <PackDetailModal pack={selectedPack} onClose={() => setSelectedPack(null)} />
      <GalleryLightbox
        items={galleryPreview}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
