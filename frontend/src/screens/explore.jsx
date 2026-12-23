import "../styles/explore.css";
import { useMemo, useState } from "react";

import {
  exploreProducts,
  exploreCategories,
} from "../data/exploreData";

import ExploreHeader from "../components/explore/ExploreHeader";
import ProductCard from "../components/explore/ProductCard";
import ProductDetails from "../components/explore/ProductDetails";
import BuyerDirectory from "../components/explore/BuyerDirectory";

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Search and category filtering
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return exploreProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const searchableContent = [
        product.name,
        product.category,
        product.description,
        product.learnMore,
        ...product.compatibleResidues,
        ...product.benefits,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        query === "" || searchableContent.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <main className="explore-page mx-auto w-full max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">

      {/* Explore introduction, search and filters */}
      <ExploreHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        categories={exploreCategories}
        resultCount={filteredProducts.length}
      />

      {/* Product discovery */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-stone-900 dark:text-white">
              Explore product opportunities
            </h2>

            <p className="mt-1 text-sm text-stone-500 dark:text-green-100/60">
              Discover what your agricultural residues could become.
            </p>
          </div>

          <span className="hidden rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800 dark:bg-green-900/50 dark:text-green-200 sm:inline-flex">
            {filteredProducts.length} results
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onLearnMore={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center dark:border-green-900 dark:bg-[#17352b]">
            <div className="text-4xl">🔎</div>

            <h3 className="mt-4 text-lg font-bold text-stone-900 dark:text-white">
              No products found
            </h3>

            <p className="mt-2 text-sm text-stone-500 dark:text-green-100/60">
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-5 rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 dark:bg-green-500 dark:text-green-950"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Buyer and industry directory */}
      <div className="border-t border-stone-200 pt-9 dark:border-green-900">
        <BuyerDirectory />
      </div>

      {/* Product details modal */}
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </main>
  );
}
