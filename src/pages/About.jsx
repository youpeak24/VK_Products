import React from 'react';
import { Compass, Eye, Leaf, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import {
  EditorialReveal,
  GoldHairline,
  MaskedImageReveal,
} from '@/components/animations/MotionPrimitives';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { FounderSection } from '@/components/sections/FounderSection';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { ProductTiles } from '@/components/products/ProductTiles';
import { siteConfig } from '@/config/siteConfig';

const brandValues = [
  {
    icon: Leaf,
    title: 'Respect for Heritage',
    description:
      'Inspiration drawn thoughtfully from classical Indian herbal lehyam traditions and natural botanical craft.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Communication',
    description:
      'Product details are shared clearly and factually without exaggerated promises, fabricated claims, or unverified assertions.',
  },
  {
    icon: Eye,
    title: 'Dignified Presentation',
    description:
      'Every touchpoint reflects quiet botanical refinement, balanced proportions, and respect for the informed reader.',
  },
  {
    icon: Compass,
    title: 'Enduring Focus',
    description:
      'Dedicated to cultivating a clear, informative presence for VK Products and every product it shows.',
  },
];

export default function About() {
  return (
    <>
      <SeoHead
        title="About VK Products"
        description="Learn about VK Products, our brand philosophy rooted in traditional Indian herbal heritage, and our commitment to transparent product presentation."
        canonicalPath="/about"
        includeOrganizationSchema
      />

      <PageHeroBanner
        eyebrow="Corporate Identity"
        title="About VK Products"
        subtitle={siteConfig.brand.tagline}
        description="VK Products shows a traditional herbal lehyam, purses, belts and cosmetics, with clear and honest information about each one."
      />

      {/* Brand Philosophy Split */}
      <section className="bg-[#FFFFFF] text-[#17332B] py-16 md:py-20">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <MaskedImageReveal>
                <div className="border border-[#3CC9A3]/35 p-3 bg-[#F0FAF8] rounded-3xl">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                    <img
                      src="/images/gallery/brand-intro-botanical.webp"
                      alt="Traditional stone mortar and sunlit tropical botanical leaves on travertine surface"
                      width={864}
                      height={1152}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </MaskedImageReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <EditorialReveal>
                <p className="eyebrow-gold">Our Philosophy</p>
                <h2 className="mt-3 heading-section text-[#0B6E50]">
                  Measured Stewardship of Traditional Form
                </h2>
                <GoldHairline leftAligned className="my-6 w-36" />

                <div className="space-y-4 text-base leading-relaxed text-[#17332B]/80">
                  <p>
                    India&apos;s traditional herbal heritage holds deep cultural regard for
                    preparations crafted with patience and respect for classical format.
                    <strong className="font-semibold text-[#0B6E50]"> VK Products</strong>{' '}
                    draws inspiration from this quiet discipline.
                  </p>
                  <p>
                    Rather than relying on commercial urgency or unsubstantiated language,
                    our philosophy centers on informative product presentation — enabling
                    readers and prospective partners to understand what a preparation is,
                    the pack sizes it is shown in, and how to connect with our team
                    for verified details.
                  </p>
                  <p>
                    As the parent brand, VK Products anchors all visual, editorial, and
                    product standards across its whole range: herbal lehyam, purses, belts and
                    cosmetics.
                  </p>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      <FounderSection detailed />

      {/* Vision & Values */}
      <section className="bg-vk-gradient text-[#FFFFFF] py-16 md:py-20">
        <div className="vk-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="eyebrow-gold">Vision &amp; Principles</p>
                <h2 className="mt-3 heading-section text-[#FFFFFF]">
                  Guided by Restraint &amp; Clarity
                </h2>
                <GoldHairline leftAligned className="my-6 w-36" />
                <p className="text-base leading-relaxed text-[#FFFFFF]/80">
                  Our vision is to build enduring recognition for VK Products as a
                  thoughtful guardian of traditional herbal presentations — communicating
                  only verified facts and supporting every enquiry with respectful
                  corporate professionalism.
                </p>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {brandValues.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <EditorialReveal
                    key={value.title}
                    delay={idx * 0.08}
                    className="border border-[#3CC9A3]/30 bg-[#07503C]/65 p-7 rounded-3xl"
                  >
                    <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-2xl text-[#FFFFFF]">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#FFFFFF]/75">
                      {value.description}
                    </p>
                  </EditorialReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* All products */}
      <section className="bg-[#F0FAF8] text-[#17332B] py-16 md:py-20">
        <div className="vk-container">
          <h2 className="heading-section">Our products</h2>
          <ProductTiles className="mt-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" lazy />
          <div className="mt-8">
            <DisclaimerNotice compact />
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
