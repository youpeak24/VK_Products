import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  EditorialReveal,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';

export function ContactCtaSection({
  heading = 'Have a question about our products?',
  description = 'Connect with VK Products for product information and general enquiries.',
}) {
  return (
    <section className="bg-[#FFFFFF] py-16 md:py-20">
      <div className="vk-container">
        <EditorialReveal className="rounded-[2rem] bg-vk-gradient text-[#FFFFFF] text-center px-6 py-14 md:py-20">
          <p className="eyebrow-gold">VK Products Enquiries</p>
          <h2 className="mt-4 heading-section text-[#FFFFFF] max-w-3xl mx-auto">
            {heading}
          </h2>
          <p className="mt-5 mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-[#FFFFFF]/80">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <MagneticButton to="/contact" variant="gold">
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/contact#enquiry-form" variant="outlineGold">
              <span>Send an Enquiry</span>
            </MagneticButton>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
