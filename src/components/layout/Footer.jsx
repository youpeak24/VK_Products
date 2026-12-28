import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import {
  siteConfig,
  hasConfiguredContactDetails,
  getActiveSocialLinks,
} from '@/config/siteConfig';
import { founder } from '@/data/founder';
import { mainProducts } from '@/data/products';
import { BrandLogo } from '@/components/common/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasContact = hasConfiguredContactDetails();
  const socialLinks = getActiveSocialLinks();

  return (
    <footer className="bg-[#F0FAF8] text-[#17332B] border-t border-[#3CC9A3]/25">
      <div className="vk-container pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#3CC9A3]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" aria-label="VK Products Home" className="inline-block">
              <BrandLogo variant="lightSurface" size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-[#17332B]/80 max-w-sm">
              {siteConfig.brand.description}
            </p>
            <p className="eyebrow-gold">{siteConfig.brand.tagline}</p>
            <p className="text-sm">
              Founder:{' '}
              <Link to="/about#founder" className="font-semibold text-[#0B6E50] hover:text-accent">
                {founder.name}
              </Link>
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl text-[#0B6E50]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#17332B]/80 hover:text-[#0B6E50] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Information Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xl text-[#0B6E50]">
              Products
            </h2>
            <ul className="space-y-2.5 text-sm">
              {mainProducts.map((product) => (
                <li key={product.id}>
                  <Link
                    to={product.to}
                    className="text-[#17332B]/80 hover:text-[#0B6E50] transition-colors inline-block py-0.5"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details (dynamically shown only when configured) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl text-[#0B6E50]">
              Contact
            </h2>
            {hasContact ? (
              <ul className="space-y-3 text-sm text-[#17332B]/80">
                {siteConfig.contact.officeAddress && (
                  <li className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 mt-1 text-accent" />
                    <span>{siteConfig.contact.officeAddress}</span>
                  </li>
                )}
                {siteConfig.contact.phone && (
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="hover:text-[#0B6E50] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </li>
                )}
                {siteConfig.contact.whatsappNumber && (
                  <li className="flex items-center gap-2.5">
                    <MessageSquare className="h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0B6E50] transition-colors"
                    >
                      WhatsApp Enquiries
                    </a>
                  </li>
                )}
                {siteConfig.contact.email && (
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-[#0B6E50] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                )}
                {siteConfig.contact.businessHours && (
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-accent" />
                    <span>{siteConfig.contact.businessHours}</span>
                  </li>
                )}
              </ul>
            ) : (
              <p className="text-sm text-[#17332B]/80 leading-relaxed">
                For questions about any of our products, please visit our enquiry page.
              </p>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs text-accent hover:text-[#0B6E50] transition-colors pt-1"
            >
              <span>Send an Enquiry</span>
              <span aria-hidden="true">→</span>
            </Link>

            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-3 border-t border-[#3CC9A3]/15">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#17332B]/80 hover:text-[#0B6E50] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Showcase Notice */}
        <div className="py-6 border-b border-[#3CC9A3]/15 space-y-2">
          <p className="text-xs leading-relaxed text-[#17332B]/80 max-w-5xl">
            <strong className="text-accent font-medium mr-2">
              {siteConfig.disclaimers.showcaseTitle}:
            </strong>
            {siteConfig.disclaimers.showcaseNotice} {siteConfig.disclaimers.demoVisualNotice}
          </p>
          <p className="text-xs leading-relaxed text-[#17332B]/80 max-w-5xl">
            {siteConfig.disclaimers.informationalNotice}
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#17332B]/80">
          <p>
            © {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-[#0B6E50] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
