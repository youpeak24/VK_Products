import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/common/MagneticButton';
import { featuredProduct, mainProducts } from '@/data/products';

const pillClasses = 'inline-flex min-h-[40px] items-center rounded-full bg-[#FFFFFF]/15 px-4 text-sm font-medium';

/** One same-size highlight panel per product, so no product stands out over another. */
export function ProductHighlightsSection({ onSelectPack }) {
  return (
    <section className="bg-[#FFFFFF] text-[#17332B] py-16 md:py-20">
      <div className="vk-container">
        <h2 className="heading-section">A closer look</h2>
        <ul className="mt-8 space-y-5 sm:space-y-6">
          {mainProducts.map((product, index) => (
            <li
              key={product.id}
              className="grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[2rem] bg-[#FFFFFF] shadow-[0_24px_60px_-34px_rgba(21,96,174,0.5)]"
            >
              <img
                src={product.image}
                alt={product.imageAlt}
                width={product.imageWidth}
                height={product.imageHeight}
                loading="lazy"
                className={`h-72 w-full object-cover md:h-[400px] ${index % 2 ? 'md:order-last' : ''}`}
              />
              <div className="flex flex-col items-start justify-center bg-vk-gradient text-[#FFFFFF] p-7 sm:p-10 lg:p-12">
                <h3 className="heading-section">{product.name}</h3>
                <p className="mt-4 leading-relaxed text-[#FFFFFF]/90">{product.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.id === featuredProduct.id
                    ? featuredProduct.packs.map((pack) => (
                        <li key={pack.id}>
                          <button
                            type="button"
                            onClick={() => onSelectPack(pack)}
                            className={`${pillClasses} transition-colors hover:bg-[#FFFFFF]/25`}
                          >
                            {pack.weight}
                          </button>
                        </li>
                      ))
                    : product.highlights.filter((text) => text !== 'Demo visual').map((text) => (
                        <li key={text} className={pillClasses}>
                          {text}
                        </li>
                      ))}
                </ul>
                <div className="mt-7">
                  <MagneticButton to={product.to} variant="ivory">
                    <span>See {product.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
