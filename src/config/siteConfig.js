/**
 * Centralized VK Products Brand & Contact Configuration.
 *
 * All external contact channels, social handles, map links, and canonical
 * production URLs are controlled from this single source of truth.
 * Empty values are automatically hidden across Contact and Footer views so
 * unconfirmed details are never displayed.
 */

const rawEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const siteConfig = {
  brand: {
    name: 'VK Products',
    displayName: 'VK PRODUCTS',
    tagline: 'Rooted in Tradition. Inspired by Nature.',
    featuredProductName: 'NAVJEEVAN',
    featuredProductCategory: 'Traditional Ayurvedic Herbal Lehyam',
    description:
      "VK Products shows NAVJEEVAN herbal lehyam, ladies purses, gents leather purses, men's belts and cosmetics in one place.",
    logo: {
      src: '/images/branding/vk-products-logo.webp',
      fallbackSrc: '/images/branding/vk-products-logo.png',
      alt: 'VK Products official brand emblem featuring an antique gold and forest green serif VK monogram above the VK PRODUCTS wordmark',
      width: 1167,
      height: 627,
    },
    ogImage: '/images/branding/og-image.png',
    favicon: '/favicon.svg',
  },

  seo: {
    siteUrl: rawEnv.VITE_SITE_URL || 'https://vkproducts.com',
    defaultTitle: 'VK Products | Herbal Lehyam, Purses, Belts & Cosmetics',
    titleTemplate: '%s | VK Products',
    defaultDescription:
      "VK Products shows NAVJEEVAN herbal lehyam, ladies purses, gents leather purses, men's belts and cosmetics in one place. Showcase only: no orders, delivery or prices.",
    locale: 'en_IN',
  },

  contact: {
    companyName: 'VK Products',
    officeAddress: rawEnv.VITE_OFFICE_ADDRESS || '',
    phone: rawEnv.VITE_CONTACT_PHONE || '',
    whatsappNumber: rawEnv.VITE_WHATSAPP_NUMBER || '',
    email: rawEnv.VITE_CONTACT_EMAIL || '',
    businessHours: rawEnv.VITE_BUSINESS_HOURS || '',
    googleMapsUrl: rawEnv.VITE_MAPS_URL || '',
    googleMapsEmbedUrl: rawEnv.VITE_MAPS_EMBED_URL || '',
  },

  social: {
    instagram: rawEnv.VITE_SOCIAL_INSTAGRAM || '',
    facebook: rawEnv.VITE_SOCIAL_FACEBOOK || '',
    youtube: rawEnv.VITE_SOCIAL_YOUTUBE || '',
  },

  navigation: [
    { label: 'Home', path: '/', primary: true },
    { label: 'About Us', path: '/about', primary: true },
    { label: 'Products', path: '/#all-products', primary: true },
    { label: 'Navjeevan', path: '/navjeevan' },
    { label: 'Product Packs', path: '/product-packs' },
    { label: 'Purses, Belts & Cosmetics', path: '/collections' },
    { label: 'Herbal Heritage', path: '/herbal-heritage' },
    { label: 'Gallery', path: '/gallery', primary: true },
    { label: 'FAQ', path: '/faq', primary: true },
    { label: 'Contact Us', path: '/contact' },
  ],

  legalLinks: [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms of Use', path: '/terms-of-use' },
  ],

  disclaimers: {
    showcaseTitle: 'Showcase Only',
    showcaseNotice:
      'This website is for showcase only. We do not take orders, sell products, deliver anything, or show prices here.',
    demoVisualNotice:
      'All visuals are for demo only. The actual product may vary slightly.',
    informationalNotice:
      'This website gives general product information only. It is not medical advice, and it does not replace advice from a doctor or other qualified healthcare professional.',
    visualPresentationNotice:
      'All pictures on this website are demo visuals. The actual product may vary slightly in small details. Plants and leaves shown are for decoration and are not an ingredient list.',
  },
};

export function hasConfiguredContactDetails(contact = siteConfig.contact) {
  return Boolean(
    contact.officeAddress ||
      contact.phone ||
      contact.whatsappNumber ||
      contact.email ||
      contact.businessHours ||
      contact.googleMapsUrl
  );
}

export function getActiveSocialLinks(social = siteConfig.social) {
  return Object.entries(social)
    .filter(([, url]) => Boolean(url && url.trim()))
    .map(([platform, url]) => ({
      platform,
      label: platform.charAt(0).toUpperCase() + platform.slice(1),
      url: url.trim(),
    }));
}
