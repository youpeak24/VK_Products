import React from 'react';
import { ArrowRight, Info, Package, Sparkles, Wallet } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { EditorialReveal, GoldHairline } from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { collectionProducts } from '@/data/products';
import { siteConfig } from '@/config/siteConfig';

const icons = { wallet: Wallet, belt: Package, sparkles: Sparkles };

export default function Collections() {
  return (
    <>
      <SeoHead
        title="Purses, Belts & Cosmetics"
        description="See more from VK Products: ladies purses, gents leather purses, men's belts and cosmetics. This website is for showcase only. All visuals are demo images and the actual product may vary slightly."
        canonicalPath="/collections"
      />

      <PageHeroBanner
        eyebrow="More From VK Products"
        title="Purses, Belts & Cosmetics"
        subtitle="Ladies Purses · Gents Leather Purses · Men's Belts · Cosmetics"
        description="A look at other products from VK Products. This website is a showcase only."
        backgroundImage="/images/backgrounds/emerald-botanical-bg.webp"
      />

      {/* Plain-language notice */}
      <section className="bg-[#123E32] text-[#FAF6ED] border-b border-[#BF9959]/25">
        <div className="vk-container py-5 flex items-start gap-3 text-sm leading-relaxed">
          <Info className="h-4 w-4 shrink-0 mt-1 text-[#D8BA82]" aria-hidden="true" />
          <p>
            <strong className="text-[#D8BA82] font-medium">{siteConfig.disclaimers.showcaseTitle}: </strong>
            {siteConfig.disclaimers.showcaseNotice}{' '}
            <strong className="font-medium">{siteConfig.disclaimers.demoVisualNotice}</strong>
          </p>
        </div>
      </section>

      <section className="bg-[#FAF6ED] text-[#122820] py-20 md:py-28">
        <div className="vk-container">
          <EditorialReveal className="max-w-2xl">
            <p className="eyebrow-gold">Our Range</p>
            <h2 className="mt-3 heading-section text-[#123E32]">What You Can See Here</h2>
            <GoldHairline leftAligned className="my-6 w-36" />
          </EditorialReveal>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
            {collectionProducts.map((item) => {
              const Icon = icons[item.icon] || Package;
              return (
                <li key={item.id} id={item.id} className="scroll-mt-28">
                  <article className="h-full flex flex-col border border-[#BF9959]/45 bg-[#F3ECDC] p-3 sm:p-4">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#123E32]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={item.imageWidth}
                          height={item.imageHeight}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex flex-col items-center justify-center gap-3 text-[#D8BA82]">
                          <Icon className="h-10 w-10" aria-hidden="true" />
                          <span className="text-[11px] uppercase tracking-[0.24em]">
                            Photo coming soon
                          </span>
                        </div>
                      )}
                      {item.image && (
                        <span className="absolute left-0 bottom-0 right-0 bg-[#082D22]/80 text-[#FAF6ED] text-[11px] tracking-wide px-3 py-2">
                          Demo visual only. Actual product may vary slightly.
                        </span>
                      )}
                    </div>

                    <div className="pt-5 pb-2 px-1 flex-1 flex flex-col">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#BF9959]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-[#123E32]">{item.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#122820]/80">
                        {item.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-[11px] uppercase tracking-[0.14em] border border-[#123E32]/20 px-2.5 py-1 text-[#123E32]/80"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <MagneticButton to="/contact" variant="forest">
              <span>Ask About These Products</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="bg-[#F3ECDC] text-[#122820] py-16">
        <div className="vk-container max-w-4xl">
          <DisclaimerNotice />
        </div>
      </section>

      <ContactCtaSection
        heading="Questions About Our Products?"
        description="Send us a message and the VK Products team will get back to you."
      />
    </>
  );
}
