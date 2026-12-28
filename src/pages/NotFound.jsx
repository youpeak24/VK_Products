import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import {
  BotanicalAtmosphere,
  GoldHairline,
} from '@/components/animations/MotionPrimitives';
import { MagneticButton } from '@/components/common/MagneticButton';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page on the VK Products website could not be found."
        canonicalPath="/404"
        noIndex
      />

      <section className="relative min-h-[82vh] flex items-center justify-center bg-vk-gradient text-[#FFFFFF] py-32 overflow-hidden">
        <BotanicalAtmosphere density="subtle" />

        <div className="vk-container relative z-10 text-center max-w-2xl">
          <Compass className="h-9 w-9 text-accent mx-auto mb-5" aria-hidden="true" />
          <p className="eyebrow-gold">
            Error <span className="font-numeric">404</span>
          </p>
          <h1 className="mt-3 heading-hero text-[#FFFFFF]">Page Not Found</h1>
          <GoldHairline className="mx-auto my-8 w-36" />
          <p className="text-base sm:text-lg leading-relaxed text-[#FFFFFF]/80">
            The address you followed does not correspond to an active page on the VK
            Products showcase. Return home or see all our products below.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/" variant="gold">
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </MagneticButton>
            <MagneticButton to="/#all-products" variant="outlineGold">
              <span>See All Products</span>
            </MagneticButton>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-[#D3F8EA]">
            <Link to="/product-packs" className="hover:text-[#FFFFFF] transition-colors">
              Product Packs
            </Link>
            <Link to="/gallery" className="hover:text-[#FFFFFF] transition-colors">
              Gallery
            </Link>
            <Link to="/contact" className="hover:text-[#FFFFFF] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
