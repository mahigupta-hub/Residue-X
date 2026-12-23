
import { useState } from "react";
import { useLang } from "../../i18n";
import { exploreTranslations } from "../../data/exploreData";

export default function ProductCard({ product, onLearnMore }) {
  const [imageError, setImageError] = useState(false);
  const { lang, tOr } = useLang();

  const translated = exploreTranslations[product.id]?.[lang] ||
    exploreTranslations[product.id]?.en;

  const categoryLabels = {
    Energy: tOr("exploreEnergy", "Energy"),
    Agriculture: tOr("exploreAgriculture", "Agriculture"),
    Manufacturing: tOr("exploreManufacturing", "Manufacturing"),
  };

  return (
    <article className="explore-card group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-green-900 dark:bg-[#17352b]">
      <div className="relative h-48 overflow-hidden bg-stone-100 dark:bg-[#24483a]">
        {!imageError && product.image ? (
          <img
            src={product.image}
            alt={translated.name}
            className="explore-card-image h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-stone-500 dark:text-green-200">
            <span className="text-4xl">🌱</span>
            <span className="text-xs font-medium">
              {tOr("exploreImageSoon", "Product image coming soon")}
            </span>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-green-800 shadow-sm backdrop-blur dark:bg-green-950/90 dark:text-green-200">
          {categoryLabels[product.category] || product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white">
          {translated.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-6 text-stone-600 dark:text-green-100/75">
          {translated.description}
        </p>

        <div className="mt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-stone-500 dark:text-green-200/70">
            {tOr("exploreCompatibleResidues", "Compatible residues")}
          </p>

          <div className="flex flex-wrap gap-2">
            {translated.residues.slice(0, 3).map((residue) => (
              <span
                key={residue}
                className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-800 dark:bg-green-900/60 dark:text-green-100"
              >
                {residue}
              </span>
            ))}

            {translated.residues.length > 3 && (
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs text-stone-600 dark:bg-stone-700 dark:text-stone-200">
                +{translated.residues.length - 3}{" "}
                {tOr("exploreMore", "more")}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onLearnMore?.(product)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:bg-green-500 dark:text-green-950 dark:hover:bg-green-400"
        >
          {tOr("exploreLearnMore", "Learn More")}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
