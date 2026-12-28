import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export function DisclaimerNotice({ variant = 'light', compact = false, className = '' }) {
  const isDark = variant === 'dark';

  return (
    <aside
      aria-label="Showcase notice"
      className={`border px-5 py-4 rounded-3xl ${
        isDark
          ? 'border-[#3CC9A3]/30 bg-[#0B6E50]/45 text-[#FFFFFF]/85'
          : 'border-[#3CC9A3]/35 bg-[#F0FAF8]/75 text-[#17332B]'
      } ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <ShieldAlert
          className="h-4 w-4 shrink-0 mt-1 text-accent"
          aria-hidden="true"
        />
        <div className="space-y-1 text-xs md:text-[13px] leading-relaxed">
          <p className="font-medium text-xs text-accent">
            {siteConfig.disclaimers.showcaseTitle}
          </p>
          <p className="font-medium">{siteConfig.disclaimers.showcaseNotice}</p>
          <p>{siteConfig.disclaimers.demoVisualNotice}</p>
          {!compact && (
            <>
              <p className="opacity-90">{siteConfig.disclaimers.informationalNotice}</p>
              <p className="opacity-90">{siteConfig.disclaimers.visualPresentationNotice}</p>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
