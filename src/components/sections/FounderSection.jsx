import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { MagneticButton } from '@/components/common/MagneticButton';
import { founder } from '@/data/founder';

/** Founder profile. `detailed` adds the career timeline and social links (About page). */
export function FounderSection({ detailed = false }) {
  return (
    <section id="founder" className="scroll-mt-16 bg-[#FFFFFF] text-[#17332B] py-16 md:py-20">
      <div className="vk-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <img
            src={founder.image}
            alt={founder.imageAlt}
            width={founder.imageWidth}
            height={founder.imageHeight}
            loading="lazy"
            className="mx-auto aspect-[10/11] w-full max-w-md rounded-[2rem] object-cover lg:max-w-none"
          />
        </div>

        <div className="lg:col-span-7">
          <p className="font-semibold text-accent">{founder.role}</p>
          <h2 className="mt-2 heading-section">{founder.name}</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-[#17332B]/80">
            <MapPin className="h-4 w-4 shrink-0 text-[#0B6E50]" aria-hidden="true" />
            {founder.location}
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-[#17332B]/80">{founder.bio}</p>

          {detailed && (
            <dl className="mt-8 max-w-xl divide-y divide-[#0B6E50]/15 border-y border-[#0B6E50]/15">
              {founder.timeline.map((item) => (
                <div key={item.period} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                  <dt className="w-32 shrink-0 font-semibold text-[#0B6E50]">{item.period}</dt>
                  <dd>{item.title}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {!detailed && (
              <MagneticButton to="/about#founder" variant="forest">
                <span>About the founder</span>
              </MagneticButton>
            )}
            <MagneticButton
              href={founder.website}
              variant={detailed ? 'forest' : 'outlineForest'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit his website</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            {detailed &&
              founder.social.map((link) => (
                <MagneticButton
                  key={link.label}
                  href={link.url}
                  variant="outlineForest"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{link.label}</span>
                </MagneticButton>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
