import React, { useState } from 'react';
import { ArrowRight, Info, Maximize2 } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import {
  BotanicalAtmosphere,
  EditorialReveal,
  GoldHairline,
  MaskedImageReveal,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { PackDetailModal } from '@/components/products/PackDetailModal';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { featuredProduct } from '@/data/products';

const packThemes = {
  ivory: {
    section: 'bg-[#FFFFFF] text-[#17332B]',
    eyebrow: 'text-accent',
    heading: 'text-[#0B6E50]',
    subtext: 'text-[#17332B]/80',
    cardBorder: 'border-[#3CC9A3]/45',
    frameBg: 'bg-[#F0FAF8]',
    specBorder: 'border-[#0B6E50]/15',
    specLabel: 'text-[#17332B]/65',
    specValue: 'text-[#0B6E50]',
    btnVariant: 'forest',
    secondaryBtn:
      'border-[#0B6E50]/35 text-[#0B6E50] hover:bg-[#0B6E50] hover:text-[#FFFFFF]',
  },
  emerald: {
    section: 'bg-vk-gradient text-[#FFFFFF]',
    eyebrow: 'text-[#D3F8EA]',
    heading: 'text-[#FFFFFF]',
    subtext: 'text-[#FFFFFF]/80',
    cardBorder: 'border-[#3CC9A3]/45',
    frameBg: 'bg-[#0B6E50]',
    specBorder: 'border-[#3CC9A3]/25',
    specLabel: 'text-[#FFFFFF]/65',
    specValue: 'text-[#D3F8EA]',
    btnVariant: 'gold',
    secondaryBtn:
      'border-[#3CC9A3]/50 text-[#FFFFFF] hover:bg-[#3CC9A3] hover:text-[#07503C]',
  },
  earth: {
    section: 'bg-[#F0FAF8] text-[#17332B]',
    eyebrow: 'text-accent',
    heading: 'text-[#0B6E50]',
    subtext: 'text-[#17332B]/80',
    cardBorder: 'border-[#3CC9A3]/45',
    frameBg: 'bg-[#FFFFFF]',
    specBorder: 'border-[#0B6E50]/15',
    specLabel: 'text-[#17332B]/65',
    specValue: 'text-[#0B6E50]',
    btnVariant: 'forest',
    secondaryBtn:
      'border-[#0B6E50]/35 text-[#0B6E50] hover:bg-[#0B6E50] hover:text-[#FFFFFF]',
  },
};

export default function ProductPacks() {
  const [modalPack, setModalPack] = useState(null);

  return (
    <>
      <SeoHead
        title="NAVJEEVAN Product Packs — 250 g, 750 g & 1 kg"
        description="Compare the factual pack formats available for NAVJEEVAN Traditional Ayurvedic Herbal Lehyam by VK Products: 250 g Starter Pack, 750 g Standard Pack, and 1 kg Extended Pack."
        canonicalPath="/product-packs"
        includeProductSchema
      />

      <PageHeroBanner
        eyebrow="Informational Pack Guide"
        title="NAVJEEVAN Product Packs"
        subtitle="Three Distinct Net Weight Presentations"
        description="Review factual pack specifications across our 250 g Starter Pack, 750 g Standard Pack, and 1 kg Extended Pack presentations. Net weight choices denote quantity format only."
      />

      {/* Quick Anchor Strip */}
      <nav
        aria-label="Jump to product pack section"
        className="bg-[#0B6E50] border-y border-[#3CC9A3]/25 py-4"
      >
        <div className="vk-container flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs">
          {featuredProduct.packs.map((pack) => (
            <a
              key={pack.id}
              href={`#${pack.id}`}
              className="text-[#FFFFFF]/80 hover:text-[#D3F8EA] transition-colors py-1.5"
            >
              {pack.weight} — {pack.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Three Differentiated Full-Section Compositions */}
      {featuredProduct.packs.map((pack, idx) => {
        const theme = packThemes[pack.theme] || packThemes.ivory;
        const imageFirst = idx % 2 === 1;

        return (
          <section
            key={pack.id}
            id={pack.id}
            className={`relative overflow-hidden py-16 md:py-20 scroll-mt-24 ${theme.section}`}
          >
            {pack.theme !== 'ivory' && <BotanicalAtmosphere density="subtle" />}

            <div className="vk-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Visual Composition */}
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <MaskedImageReveal>
                    <div
                      className={`relative border p-3 sm:p-4 rounded-3xl ${theme.cardBorder} ${theme.frameBg}`}
                    >
                      <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                        <img
                          src={pack.image}
                          alt={pack.imageAlt}
                          width={pack.imageWidth || 864}
                          height={pack.imageHeight || 1152}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between px-1">
                        <span className="text-xs opacity-75">
                          {pack.palette.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setModalPack(pack)}
                          className="inline-flex items-center gap-1.5 text-xs text-accent hover:opacity-80 transition-opacity py-1"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>Spec Modal</span>
                        </button>
                      </div>
                    </div>
                  </MaskedImageReveal>
                </div>

                {/* Factual Content */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <EditorialReveal>
                    <p className={`text-xs font-semibold ${theme.eyebrow}`}>
                      Pack Format <span className="font-numeric">0{idx + 1}</span> • Net Weight{' '}
                      <span className="font-numeric lowercase">{pack.weight}</span>
                    </p>
                    <h2 className={`mt-3 heading-section ${theme.heading}`}>
                      {pack.name}
                    </h2>
                    <GoldHairline leftAligned className="my-6 w-36" />
                    <p className={`text-base sm:text-lg leading-relaxed ${theme.subtext}`}>
                      {pack.factualSummary}
                    </p>

                    {/* Specification Grid */}
                    <dl
                      className={`mt-6 divide-y border-y ${theme.specBorder} text-sm`}
                    >
                      {pack.specifications.map((spec) => (
                        <div
                          key={spec.label}
                          className={`flex items-center justify-between py-3 ${theme.specBorder}`}
                        >
                          <dt className={theme.specLabel}>{spec.label}</dt>
                          <dd className={`font-medium ${theme.specValue}`}>
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed opacity-80">
                      <Info className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                      <span>{pack.notes[0]}</span>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <MagneticButton
                        to={`/contact?pack=${encodeURIComponent(`${pack.name} (${pack.weight})`)}`}
                        variant={theme.btnVariant}
                      >
                        <span>Enquire About {pack.weight}</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={() => setModalPack(pack)}
                        className={`min-h-[48px] rounded-full px-6 py-3 text-sm font-semibold border transition-colors ${theme.secondaryBtn}`}
                      >
                        View Full Details
                      </button>
                    </div>
                  </EditorialReveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Factual Comparison Notice */}
      <section className="bg-[#F0FAF8] text-[#17332B] py-16">
        <div className="vk-container max-w-4xl">
          <DisclaimerNotice />
        </div>
      </section>

      <ContactCtaSection />

      <PackDetailModal pack={modalPack} onClose={() => setModalPack(null)} />
    </>
  );
}
