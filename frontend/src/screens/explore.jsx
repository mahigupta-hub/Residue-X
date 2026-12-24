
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
            <h2
              className="text-xl font-bold"
              style={{ color: "var(--rx-text)" }}
            >
              Explore product opportunities
            </h2>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--rx-muted)" }}
            >
              Discover what your agricultural residues could become.
            </p>
          </div>

          <span
            className="hidden rounded-full px-3 py-1.5 text-xs font-semibold sm:inline-flex"
            style={{
              background: "var(--rx-green-tint)",
              color: "var(--rx-green)",
            }}
          >
            {filteredProducts.length} results
          </span>
        </div>

        {/* Product cards */}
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
          /* Empty search state */
          <div
            className="rounded-2xl border border-dashed px-6 py-12 text-center"
            style={{
              background: "var(--rx-surface)",
              borderColor: "var(--rx-border)",
            }}
          >
            <div className="text-4xl">🔎</div>

            <h3
              className="mt-4 text-lg font-bold"
              style={{ color: "var(--rx-text)" }}
            >
              No products found
            </h3>

            <p
              className="mt-2 text-sm"
              style={{ color: "var(--rx-muted)" }}
            >
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:brightness-110"
              style={{
                background: "var(--rx-green)",
                color: "var(--rx-green-dark)",
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Buyer and industry directory */}
      <div
        className="border-t pt-9"
        style={{ borderColor: "var(--rx-border)" }}
      >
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
