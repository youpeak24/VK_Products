import React, { useState } from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { PageHeroBanner } from '@/components/common/PageHeroBanner';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { DisclaimerNotice } from '@/components/common/DisclaimerNotice';
import { ContactCtaSection } from '@/components/sections/ContactCtaSection';
import { faqCategories, faqItems } from '@/data/faq';

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleFaqs =
    selectedCategory === 'All'
      ? faqItems
      : faqItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions"
        description="Read factual informational answers regarding VK Products, our herbal lehyam, purses, belts and cosmetics, pack sizes, and general corporate enquiries."
        canonicalPath="/faq"
      />

      <PageHeroBanner
        eyebrow="Informational Guide"
        title="Frequently Asked Questions"
        subtitle="Clear Answers About VK Products"
        description="Review straightforward, non-commercial answers covering product format, net weight pack designations, documentation status, and enquiry channels."
      />

      <section className="bg-[#FFFFFF] text-[#17332B] py-16 md:py-24">
        <div className="vk-container max-w-5xl">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="FAQ topic categories"
            className="flex flex-wrap gap-2.5 mb-10"
          >
            {faqCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold border transition-colors min-h-[42px] rounded-full ${
                    active
                      ? 'bg-[#0B6E50] text-[#FFFFFF] border-[#0B6E50]'
                      : 'bg-[#F0FAF8] text-[#0B6E50]/75 border-[#0B6E50]/15 hover:border-[#3CC9A3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <FaqAccordion items={visibleFaqs} defaultOpenIndex={0} />

          <div className="mt-14">
            <DisclaimerNotice />
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Still Have a Product Question?"
        description="Our team is available to address general product information enquiries through our Contact Us page."
      />
    </>
  );
}
