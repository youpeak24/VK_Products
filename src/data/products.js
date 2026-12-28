/**
 * Centralized Product Catalogue Data for VK Products.
 * Structured so additional VK Products offerings can be registered effortlessly
 * alongside the flagship NAVJEEVAN showcase.
 *
 * Compliance guarantees:
 * - No prices, orders, delivery or selling details.
 * - Zero unverified clinical, medical, regulatory, or ingredient claims.
 */

export const featuredProduct = {
  id: 'navjeevan',
  slug: '/navjeevan',
  brand: 'VK Products',
  name: 'NAVJEEVAN',
  category: 'Traditional Ayurvedic Herbal Lehyam',
  tagline: 'Rooted in Tradition. Inspired by Nature.',
  heroImage: '/images/products/hero-navjeevan.webp',
  overviewImage: '/images/products/navjeevan-overview.webp',
  overviewImageAlt:
    'Illustrative amber glass jar of dark herbal lehyam beside a brass bowl and spoon with green leaves on white',
  closeupImage: '/images/products/lehyam-closeup.webp',
  editorialIntro:
    'NAVJEEVAN is presented by VK Products in the classical Indian lehyam format — a rich, semi-solid traditional herbal preparation rooted in centuries of botanical craftsmanship.',
  overviewParagraphs: [
    'Within classical Indian wellness heritage, the term lehyam (or avaleha) describes a time-honoured semi-solid herbal preparation valued for its concentrated, slow-crafted consistency and culinary-botanical depth.',
    'NAVJEEVAN honours this enduring heritage through a balanced, dignified presentation designed for individuals seeking clear, straightforward information about traditional herbal preparations offered by VK Products.',
  ],
  formatHighlights: [
    {
      title: 'Traditional Format',
      detail: 'Semi-solid Ayurvedic herbal lehyam preparation inspired by classical botanical traditions.',
    },
    {
      title: 'Texture & Appearance',
      detail: 'Smooth, dense, dark-amber preserve-like consistency designed for measured traditional serving.',
    },
    {
      title: 'Three Pack Formats',
      detail: 'Shown in three pack sizes: 250 g, 750 g, and 1 kg net weight.',
    },
    {
      title: 'Responsible Presentation',
      detail: 'Communicated strictly with verified product facts, without medical claims or unconfirmed assertions.',
    },
  ],
  confirmedDisclosures: {
    ingredientsConfirmed: false,
    ingredientsSummary:
      'Detailed botanical ingredient lists and composition breakdowns are published strictly upon official client confirmation and finalized label documentation. Visual botanical leaves featured across the website are decorative heritage motifs and do not represent a confirmed ingredient list.',
    usageConfirmed: false,
    usageSummary:
      'Confirmed serving and usage guidance should be referenced directly from official product labelling provided by VK Products or discussed with a qualified healthcare practitioner.',
    storageConfirmed: false,
    storageSummary:
      'Specific storage conditions, temperature recommendations, and shelf-life details are stated directly on the confirmed physical product label.',
    labelConfirmed: false,
    labelSummary:
      'Official batch, label, and statutory product documentation will be displayed in this section once formally confirmed by VK Products.',
  },
  packs: [
    {
      id: 'starter-250g',
      name: 'Starter Pack',
      weight: '250 g',
      weightGrams: 250,
      theme: 'ivory',
      palette: {
        bg: '#FAF6ED',
        text: '#123E32',
        accent: '#BF9959',
        border: 'rgba(191, 153, 89, 0.35)',
        label: 'Ivory & Antique Gold Edition',
      },
      image: '/images/products/pack-250g-starter.webp',
      imageWidth: 864,
      imageHeight: 1152,
      imageAlt:
        'Illustrative apothecary presentation representing the NAVJEEVAN 250 g Starter Pack on warm soft ivory travertine stone with an antique brass spoon',
      shortDescription:
        'A compact 250 g format designed as an approachable introduction to the traditional herbal lehyam presentation.',
      factualSummary:
        'The 250 g Starter Pack is the smallest pack size shown in the NAVJEEVAN range.',
      specifications: [
        { label: 'Product Name', value: 'NAVJEEVAN' },
        { label: 'Parent Brand', value: 'VK Products' },
        { label: 'Format', value: 'Traditional Ayurvedic Herbal Lehyam' },
        { label: 'Pack Designation', value: 'Starter Pack' },
        { label: 'Net Weight', value: '250 g' },
      ],
      notes: [
        'Factual net weight designation only; pack size does not indicate a medical schedule or recommended course.',
        'Official packaging label specifications remain subject to verified product documentation.',
      ],
    },
    {
      id: 'standard-750g',
      name: 'Standard Pack',
      weight: '750 g',
      weightGrams: 750,
      theme: 'emerald',
      palette: {
        bg: '#082D22',
        text: '#FAF6ED',
        accent: '#BF9959',
        border: 'rgba(191, 153, 89, 0.4)',
        label: 'Deep Emerald & Gold Edition',
      },
      image: '/images/products/pack-750g-standard.webp',
      imageWidth: 864,
      imageHeight: 1152,
      imageAlt:
        'Illustrative apothecary presentation representing the NAVJEEVAN 750 g Standard Pack against deep emerald slate and antique gold lighting',
      shortDescription:
        'A mid-volume 750 g format offering balanced capacity for regular household keeping.',
      factualSummary:
        'The 750 g Standard Pack sits between the compact Starter format and the Extended format, providing a versatile mid-size net weight option for product familiarity.',
      specifications: [
        { label: 'Product Name', value: 'NAVJEEVAN' },
        { label: 'Parent Brand', value: 'VK Products' },
        { label: 'Format', value: 'Traditional Ayurvedic Herbal Lehyam' },
        { label: 'Pack Designation', value: 'Standard Pack' },
        { label: 'Net Weight', value: '750 g' },
      ],
      notes: [
        'Factual net weight designation only; pack size does not indicate a medical schedule or recommended course.',
        'Official packaging label specifications remain subject to verified product documentation.',
      ],
    },
    {
      id: 'extended-1kg',
      name: 'Extended Pack',
      weight: '1 kg',
      weightGrams: 1000,
      theme: 'earth',
      palette: {
        bg: '#493021',
        text: '#FAF6ED',
        accent: '#BF9959',
        border: 'rgba(191, 153, 89, 0.38)',
        label: 'Earth Brown Heritage Edition',
      },
      image: '/images/products/pack-1kg-extended.webp',
      imageWidth: 864,
      imageHeight: 1152,
      imageAlt:
        'Illustrative earthenware and antique brass presentation representing the NAVJEEVAN 1 kg Extended Pack on rich carved teakwood and earth-brown stone',
      shortDescription:
        'A large 1 kg format, the biggest net weight shown in the NAVJEEVAN range.',
      factualSummary:
        'The 1 kg Extended Pack is the largest pack size shown for NAVJEEVAN, with a warm earth-brown look.',
      specifications: [
        { label: 'Product Name', value: 'NAVJEEVAN' },
        { label: 'Parent Brand', value: 'VK Products' },
        { label: 'Format', value: 'Traditional Ayurvedic Herbal Lehyam' },
        { label: 'Pack Designation', value: 'Extended Pack' },
        { label: 'Net Weight', value: '1 kg' },
      ],
      notes: [
        'Factual net weight designation only; pack size does not indicate a medical schedule or recommended course.',
        'Official packaging label specifications remain subject to verified product documentation.',
      ],
    },
  ],
};

export const productsCatalogue = [featuredProduct];

/**
 * Other VK Products showcase items (purses, belts, cosmetics).
 * Showcase only: no prices, no orders, no delivery information.
 * `image: null` shows a "photo coming soon" panel until a visual is supplied.
 */
export const collectionProducts = [
  {
    id: 'ladies-purse',
    name: 'Ladies Purse',
    category: 'Purses',
    icon: 'wallet',
    image: '/images/collections/ladies-purse-studio.webp',
    imageWidth: 1080,
    imageHeight: 1350,
    imageAlt:
      'Illustrative studio image of two black grained-finish zip purses, the front one with a wrist strap, on white',
    summary:
      'A black purse with a soft grained finish and a full-length zip. Some styles come with a wrist strap.',
    highlights: ['Black grained finish', 'Full-length zip', 'Wrist strap style shown'],
  },
  {
    id: 'gents-leather-purse',
    name: 'Gents Leather Purse',
    category: 'Purses',
    icon: 'wallet',
    image: '/images/collections/gents-leather-purse-studio.webp',
    imageWidth: 1080,
    imageHeight: 1350,
    imageAlt: 'Illustrative studio image of a black woven-pattern bi-fold purse standing on white',
    summary:
      "A men's bi-fold purse in leather-quality material with a neat woven pattern.",
    highlights: ['Leather-quality material', 'Woven pattern', 'Slim bi-fold shape'],
  },
  {
    id: 'mens-belts',
    name: "Men's Belts",
    category: 'Belts',
    icon: 'belt',
    image: '/images/collections/mens-belts-studio.webp',
    imageWidth: 1080,
    imageHeight: 1350,
    imageAlt:
      'Illustrative studio image of three coiled belts in black, dark brown and tan with metal buckles on white',
    summary: "A range of men's belts from VK Products. The picture is a demo visual.",
    highlights: ['Demo visual'],
  },
  {
    id: 'cosmetics',
    name: 'Cosmetics',
    category: 'Cosmetics',
    icon: 'sparkles',
    image: '/images/collections/cosmetics-studio.webp',
    imageWidth: 1080,
    imageHeight: 1350,
    imageAlt:
      'Illustrative studio image of an unlabelled cream jar, pump bottle, lip product and compact on white',
    summary: 'A range of cosmetics from VK Products. The picture is a demo visual.',
    highlights: ['Demo visual'],
  },
];

/** The five main products in one shape, so every page can give them equal space. */
export const mainProducts = [
  {
    id: featuredProduct.id,
    name: featuredProduct.name,
    summary: featuredProduct.editorialIntro,
    highlights: featuredProduct.packs.map((pack) => pack.weight),
    image: featuredProduct.overviewImage,
    imageAlt: featuredProduct.overviewImageAlt,
    imageWidth: 1080,
    imageHeight: 1350,
    to: featuredProduct.slug,
  },
  ...collectionProducts.map((item) => ({ ...item, to: `/collections#${item.id}` })),
];
