import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Editorial luxury button / route link with subtle desktop-only magnetic attraction
 * and refined gold sweep border transition.
 */
export function MagneticButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  children,
  className = '',
  disabled = false,
  ariaLabel,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isDesktopPointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !isDesktopPointer || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const variantStyles = {
    gold: 'bg-[#3CC9A3] text-[#07503C] border border-[#3CC9A3] hover:bg-[#8FE8CF] hover:border-[#8FE8CF]',
    outlineGold:
      'bg-transparent text-[#FFFFFF] border border-[#3CC9A3]/75 hover:bg-[#3CC9A3]/15 hover:border-[#8FE8CF]',
    forest:
      'bg-[#0B6E50] text-[#FFFFFF] border border-[#0B6E50] hover:bg-[#1560AE] hover:border-[#1560AE]',
    outlineForest:
      'bg-transparent text-[#0B6E50] border border-[#0B6E50]/45 hover:bg-[#0B6E50] hover:text-[#FFFFFF] hover:border-[#0B6E50]',
    ivory:
      'bg-[#FFFFFF] text-[#07503C] border border-[#FFFFFF] hover:bg-[#F0FAF8]',
  };

  const baseClasses = `group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold transition-colors duration-300 select-none ${
    variantStyles[variant] || variantStyles.gold
  } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`;

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: prefersReducedMotion ? undefined : { x: offset.x, y: offset.y },
    transition: { type: 'spring', stiffness: 280, damping: 22, mass: 0.4 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={baseClasses} aria-label={ariaLabel} {...rest}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={baseClasses} aria-label={ariaLabel} {...rest}>
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
