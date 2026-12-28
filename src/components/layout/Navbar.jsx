import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/90 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_8px_30px_-16px_rgba(7,80,60,0.3)]' : ''
        }`}
      >
        <div className="vk-container flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center" aria-label={`${siteConfig.brand.name} Home`}>
            <BrandLogo variant="lightSurface" size="sm" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {siteConfig.navigation
              .filter((item) => item.primary)
              .map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive && !item.path.includes('#')
                        ? 'bg-[#E3F5F0] text-[#0B6E50]'
                        : 'text-[#17332B] hover:text-[#1560AE]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex min-h-[44px] items-center rounded-full bg-[#0B6E50] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1560AE]"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E3F5F0] text-[#0B6E50]"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="vk-mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.3 }}
            className="fixed inset-0 z-[70] bg-[#FFFFFF] flex flex-col justify-between px-6 py-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between border-b border-[#3CC9A3]/25 pb-5">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo variant="lightSurface" size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#3CC9A3]/45 text-[#17332B] hover:bg-[#3CC9A3]/15 transition-colors rounded-full"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-8 flex flex-col gap-1">
              {siteConfig.navigation.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: LUXURY_EASE,
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 border-b border-[#3CC9A3]/15 font-display text-xl font-medium tracking-wide transition-colors ${
                        isActive && !item.path.includes('#')
                          ? 'text-[#1560AE]'
                          : 'text-[#17332B] hover:text-[#1560AE]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-[#3CC9A3]/25 pt-5 space-y-3 text-[#17332B]">
              <p className="eyebrow-gold">{siteConfig.brand.tagline}</p>
              <div className="flex flex-wrap gap-6 text-xs">
                {siteConfig.legalLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-[#1560AE] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
