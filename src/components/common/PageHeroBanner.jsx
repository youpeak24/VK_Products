import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  LUXURY_EASE,
} from '@/components/animations/MotionPrimitives';

/**
 * Reusable editorial hero banner for internal pages (About, Herbal Heritage,
 * Product Packs, Gallery, FAQ, Contact, Legal).
 * Guarantees one clean H1 per page.
 */
export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  description,
  children,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden vk-glow text-[#17332B] pt-32 pb-14 md:pt-36 md:pb-16"
    >
      <div className="vk-container relative z-10">
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="eyebrow-gold mb-4"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: LUXURY_EASE }}
            className="heading-section text-[#0B6E50]"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
              className="mt-3 font-display text-xl sm:text-2xl text-[#17332B]"
            >
              {subtitle}
            </motion.p>
          )}

          {description && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: LUXURY_EASE }}
              className="mt-5 text-base sm:text-lg leading-relaxed text-[#17332B]/80 max-w-2xl"
            >
              {description}
            </motion.p>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
