
import { useLang } from "../../i18n";

export default function ExploreHeader({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  categories,
  resultCount,
}) {
  const { tOr } = useLang();

  const categoryLabels = {
    All: tOr("exploreAll", "All"),
    Energy: tOr("exploreEnergy", "Energy"),
    Agriculture: tOr("exploreAgriculture", "Agriculture"),
    Manufacturing: tOr("exploreManufacturing", "Manufacturing"),
  };

  return (
    <section className="space-y-6">
      {/* Intro section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--rx-green-dark)] via-[var(--rx-green)] to-[var(--rx-green-dark)] px-6 py-8 text-white sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[24px] border-white/10" />

        <div className="pointer-events-none absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/10" />

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
            <span>🌾</span>
            {tOr("exploreTag", "Discover the potential of crop residues")}
          </span>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {tOr("exploreTitle", "Explore New Possibilities")}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            {tOr(
              "exploreIntro",
              "Your agricultural residues can become valuable resources. Discover products, applications and industries that make better use of farm by-products."
            )}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium">
            <span className="rounded-full border border-white/30 px-3 py-2">
              ♻️ {tOr("exploreSustainable", "Sustainable alternatives")}
            </span>

            <span className="rounded-full border border-white/30 px-3 py-2">
              🌱 {tOr("exploreResource", "Resource utilisation")}
            </span>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--rx-text)]">
            {tOr("exploreDiscover", "Discover products")}
          </h2>

          <p className="mt-1 text-sm text-[var(--rx-muted)]">
            {tOr(
              "exploreSearchHint",
              "Find different ways to use agricultural residues."
            )}
          </p>
        </div>

        {/* Search input */}
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[var(--rx-muted)]">
            ⌕
          </span>

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={tOr(
              "exploreSearchPlaceholder",
              "Search products, residues or applications..."
            )}
            aria-label={tOr(
              "exploreSearchLabel",
              "Search products and crop residues"
            )}
            className="w-full rounded-xl border border-[var(--rx-border)] bg-[var(--rx-surface)] py-3.5 pl-12 pr-4 text-sm text-[var(--rx-text)] outline-none transition placeholder:text-[var(--rx-muted)] focus:border-[var(--rx-orange)] focus:ring-2 focus:ring-[var(--rx-orange-tint)]"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[var(--rx-green)] text-white shadow-sm"
                    : "border border-[var(--rx-border)] bg-[var(--rx-surface)] text-[var(--rx-text)] hover:border-[var(--rx-orange)] hover:text-[var(--rx-orange)]"
                }`}
              >
                {categoryLabels[category] || category}
              </button>
            );
          })}
        </div>

        {/* Result count */}
        <p
          className="text-xs text-[var(--rx-muted)]"
          aria-live="polite"
        >
          {tOr("exploreShowing", "Showing")}{" "}
          <span className="font-bold text-[var(--rx-green)]">
            {resultCount}
          </span>{" "}
          {resultCount === 1
            ? tOr("exploreProduct", "product")
            : tOr("exploreProducts", "products")}
        </p>
      </div>
    </section>
  );
}
