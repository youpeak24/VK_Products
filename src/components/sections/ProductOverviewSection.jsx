import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { collectionProducts, featuredProduct } from '@/data/products';
import { siteConfig } from '@/config/siteConfig';

const LEHYAM = 'Herbal Lehyam';

/** Every VK Products item in one flat list. Packs open the detail dialog; the rest link to a page. */
const products = [
  {
    id: featuredProduct.id,
    group: LEHYAM,
    name: featuredProduct.name,
    note: featuredProduct.category,
    image: featuredProduct.overviewImage,
    imageAlt: featuredProduct.overviewImageAlt,
    width: 1080,
    height: 1350,
    to: featuredProduct.slug,
  },
  ...collectionProducts.map((item) => ({
    id: item.id,
    group: item.category,
    name: item.name,
    note: item.highlights[0],
    image: item.image,
    imageAlt: item.imageAlt,
    width: item.imageWidth,
    height: item.imageHeight,
    to: `/collections#${item.id}`,
  })),
  ...featuredProduct.packs.map((pack) => ({
    id: pack.id,
    group: LEHYAM,
    name: `${featuredProduct.name} ${pack.weight.replace(" ", "\u00a0")}`,
    note: pack.name,
    image: pack.image,
    imageAlt: pack.imageAlt,
    width: pack.imageWidth,
    height: pack.imageHeight,
    pack,
  })),
];

const filters = ['All', ...new Set(products.map((p) => p.group))];

const cardClasses =
  'group flex h-full w-full flex-col rounded-3xl bg-[#FFFFFF] p-2 sm:p-3 text-left shadow-[0_1px_2px_rgba(7,80,60,0.08),0_12px_32px_-18px_rgba(7,80,60,0.25)] transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(7,80,60,0.08),0_28px_48px_-20px_rgba(21,96,174,0.4)]';

function CardContent({ product }) {
  return (
    <>
      <span className="block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F0FAF8]">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={product.width}
          height={product.height}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-1 items-end justify-between gap-2 px-2 pt-4 pb-2">
        <span className="min-w-0">
          <span className="block font-display text-base sm:text-lg font-semibold leading-snug text-[#17332B]">
            {product.name}
          </span>
          <span className="mt-0.5 block text-xs sm:text-sm text-[#17332B]/75">{product.note}</span>
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0FAF8] text-[#0B6E50] transition-colors group-hover:bg-[#0B6E50] group-hover:text-[#FFFFFF]"
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </span>
    </>
  );
}

/** Home page product grid with category filters. */
export function ProductOverviewSection({ onSelectPack }) {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? products : products.filter((p) => p.group === filter);

  return (
    <section id="all-products" className="scroll-mt-16 bg-[#F0FAF8] text-[#17332B] py-16 md:py-20">
      <div className="vk-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="heading-section text-[#17332B]">Our products</h2>
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={`min-h-[44px] rounded-full px-5 text-sm font-medium transition-colors ${
                  filter === name
                    ? 'bg-[#0B6E50] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#17332B] hover:text-[#1560AE]'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {visible.map((product) => (
            <li key={product.id}>
              {product.pack ? (
                <button
                  type="button"
                  onClick={() => onSelectPack(product.pack)}
                  className={cardClasses}
                >
                  <CardContent product={product} />
                </button>
              ) : (
                <Link to={product.to} className={cardClasses}>
                  <CardContent product={product} />
                </Link>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl text-sm text-[#17332B]/80">
          {siteConfig.disclaimers.showcaseNotice} {siteConfig.disclaimers.demoVisualNotice}
        </p>
      </div>
    </section>
  );
}
