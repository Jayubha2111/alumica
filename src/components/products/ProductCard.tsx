import Image from "next/image";
import type { Product } from "../../data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image src={product.image} alt={product.title} fill className="object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-primary-950/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-secondary-100">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-primary-900 dark:text-secondary-100">
          {product.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
          {product.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {product.features.slice(0, 2).map((f) => (
            <li
              key={f}
              className="rounded-full bg-primary-500/10 px-3 py-1 text-[11px] font-medium text-primary-700 dark:bg-accent-500/15 dark:text-accent-200"
            >
              {f}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn-outline mt-5 w-full text-sm"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
