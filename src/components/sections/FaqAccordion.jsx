import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

/**
 * Animated accessible accordion for informational FAQ items and product details.
 */
export function FaqAccordion({ items, variant = 'light', defaultOpenIndex = 0 }) {
  const [openId, setOpenId] = useState(
    defaultOpenIndex !== null && items[defaultOpenIndex] ? items[defaultOpenIndex].id : null
  );
  const prefersReducedMotion = useReducedMotion();
  const isDark = variant === 'dark';

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`divide-y ${isDark ? 'divide-[#3CC9A3]/20 border-y border-[#3CC9A3]/20' : 'divide-[#0B6E50]/15 border-y border-[#0B6E50]/15'}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="group">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={`w-full flex items-center justify-between gap-6 py-6 text-left transition-colors duration-300 min-h-[56px] ${
                  isDark
                    ? 'text-[#FFFFFF] hover:text-[#D3F8EA]'
                    : 'text-[#0B6E50] hover:text-[#07503C]'
                }`}
              >
                <span className="flex items-baseline gap-4 pr-2">
                  <span className="font-numeric text-xs sm:text-sm font-medium text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-xl sm:text-2xl leading-snug">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 flex h-9 w-9 items-center justify-center border transition-colors duration-300 rounded-full ${
                    isOpen
                      ? 'border-[#3CC9A3] bg-[#3CC9A3] text-[#07503C]'
                      : isDark
                      ? 'border-[#3CC9A3]/35 text-accent group-hover:border-[#3CC9A3]'
                      : 'border-[#0B6E50]/25 text-[#0B6E50] group-hover:border-[#3CC9A3]'
                  }`}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={
                    prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
                  }
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <div
                    className={`pb-7 pl-8 sm:pl-9 pr-4 text-sm sm:text-[15px] leading-relaxed max-w-3xl ${
                      isDark ? 'text-[#FFFFFF]/80' : 'text-[#17332B]/80'
                    }`}
                  >
                    {item.category && (
                      <p className="mb-2 text-xs text-accent font-semibold">
                        {item.category}
                      </p>
                    )}
                    <p>{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
