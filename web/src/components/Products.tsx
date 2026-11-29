import { useState } from "react";
import ProductCard from "./ProductCard";
import SectionLabel from "./SectionLabel";
import { CATEGORIES, COOLANTS, OIL_PRODUCTS } from "../data/products";

// ── Main Products section ────────────────────────────────────────────────────
export default function Products() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const allProducts = [...OIL_PRODUCTS, ...COOLANTS];
  const totalCount = allProducts.length;

  const filteredOils =
    activeCategory === "All"
      ? OIL_PRODUCTS
      : activeCategory === "Coolant"
        ? []
        : OIL_PRODUCTS.filter((p) => p.category === activeCategory);

  const filteredCoolants =
    activeCategory === "All" || activeCategory === "Coolant" ? COOLANTS : [];

  const hasResults = filteredOils.length > 0 || filteredCoolants.length > 0;

  return (
    <section id="products" className="w-full bg-white py-16 lg:py-24">
      <div className="w-full px-6 lg:px-12 xl:px-16">
        <SectionLabel>Product Range</SectionLabel>

        {/* Heading row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-zinc-900 tracking-tight leading-[1.1]">
            {totalCount} products.
            <br />
            One standard of quality.
          </h2>
          <p className="text-zinc-600 max-w-md text-lg">
            From engine oils and gear lubricants to coolants and ATF — every
            grade engineered for reliable performance and long engine life.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="-mx-6 px-6 lg:mx-0 lg:px-0 overflow-x-auto no-scrollbar mb-10 border-b border-zinc-200 pb-0">
          <div className="flex flex-nowrap sm:flex-wrap gap-2 min-w-max sm:min-w-0">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? totalCount
                  : cat === "Coolant"
                    ? COOLANTS.length
                    : OIL_PRODUCTS.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 pb-3 px-4 text-xs font-bold tracking-widest uppercase cursor-pointer border-b-2 -mb-[1px] transition-colors ${
                    activeCategory === cat
                      ? "text-zinc-900 border-zinc-900"
                      : "text-zinc-400 border-transparent hover:text-zinc-600"
                  }`}
                >
                  {cat}
                  <span
                    className={`ml-1.5 font-normal ${
                      activeCategory === cat ? "text-zinc-500" : "text-zinc-300"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product grid */}
        {hasResults ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8">
            {filteredOils.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            {filteredCoolants.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="text-zinc-400 text-sm py-12">
            No products in this category.
          </p>
        )}
      </div>
    </section>
  );
}
