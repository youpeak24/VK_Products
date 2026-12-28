import React from 'react';
import { Link } from 'react-router-dom';
import { mainProducts } from '@/data/products';

/** Equal-size tiles for every main product. `children` can add one more tile. */
export function ProductTiles({ className = 'grid-cols-3', lazy = false, children }) {
  return (
    <ul className={`grid gap-3 sm:gap-4 ${className}`}>
      {mainProducts.map((product) => (
        <li key={product.id}>
          <Link
            to={product.to}
            className="group flex h-full flex-col rounded-2xl sm:rounded-3xl bg-[#FFFFFF] p-1.5 sm:p-2 shadow-[0_24px_48px_-30px_rgba(21,96,174,0.5)]"
          >
            <span className="block aspect-[4/5] overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={product.image}
                alt={product.imageAlt}
                width={product.imageWidth}
                height={product.imageHeight}
                loading={lazy ? 'lazy' : undefined}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="flex flex-1 items-center justify-center px-1 py-2 text-center text-xs sm:text-sm font-semibold leading-tight text-[#17332B] group-hover:text-[#1560AE]">
              {product.name}
            </span>
          </Link>
        </li>
      ))}
      {children}
    </ul>
  );
}
