"use client";

import { useState } from "react";
import { products, productCategories } from "../../data/products";
import { ProductCard } from "../../components/products/ProductCard";

export function ProductGrid() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {productCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
              active === cat
                ? "bg-primary-500 text-white dark:bg-white dark:text-black"
                : "bg-primary-500/10 text-primary-700 hover:bg-primary-500/20 dark:bg-white/5 dark:text-secondary-200 dark:hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-primary-600/60 dark:text-secondary-300/50">
          No products in this category yet.
        </p>
      )}
    </div>
  );
}
