import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

/**
 * Luxury informational product pack card with hover zoom, gold border accent,
 * zero pricing, and differentiated visual presentation.
 */
export function PackCard({ pack, onSelectDetails, detailsHref, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: LUXURY_EASE }}
      className="group relative flex flex-col bg-[#FFFFFF] border border-[#0B6E50]/15 transition-all duration-500 hover:border-[#3CC9A3] hover:shadow-[0_24px_54px_-18px_rgba(7,80,60,0.22)]"
    >
      {/* Animated corner border highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#3CC9A3] transition-all duration-500 group-hover:w-full"
      />

      {/* Image Showcase */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#07503C]/5 rounded-2xl">
        <img
          src={pack.image}
          alt={pack.imageAlt}
          width={pack.imageWidth || 864}
          height={pack.imageHeight || 1152}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07503C]/45 via-transparent to-transparent opacity-60 group-hover:opacity-45 transition-opacity duration-500"
        />

        {/* Net Weight Corner Caption */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FFFFFF]">
          <span className="text-xs text-[#D3F8EA]">
            Net Weight
          </span>
          <span className="font-numeric text-2xl sm:text-3xl text-[#FFFFFF]">
            {pack.weight}
          </span>
        </div>
      </div>

      {/* Text & Informational Details */}
      <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
        <div>
          <p className="text-xs text-accent font-semibold">
            NAVJEEVAN • {pack.weight}
          </p>
          <h3 className="mt-2 font-display text-3xl text-[#0B6E50]">
            {pack.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#17332B]/75">
            {pack.shortDescription}
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-[#0B6E50]/15 flex items-center justify-between">
          <span className="text-xs text-[#0B6E50]/65">
            Informational Spec
          </span>
          {onSelectDetails ? (
            <button
              type="button"
              onClick={() => onSelectDetails(pack)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B6E50] group-hover:text-accent transition-colors py-1"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : (
            <Link
              to={detailsHref || `/product-packs#${pack.id}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B6E50] group-hover:text-accent transition-colors py-1"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
