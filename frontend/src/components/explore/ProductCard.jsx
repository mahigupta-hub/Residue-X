
import { useState } from "react";
import { useLang } from "../../i18n";
import { exploreTranslations } from "../../data/exploreData";

export default function ProductCard({ product, onLearnMore }) {
  const [imageError, setImageError] = useState(false);
  const { lang, tOr } = useLang();

  const translated =
    exploreTranslations[product.id]?.[lang] ||
    exploreTranslations[product.id]?.en;

  const categoryLabels = {
    Energy: tOr("exploreEnergy", "Energy"),
    Agriculture: tOr("exploreAgriculture", "Agriculture"),
    Manufacturing: tOr("exploreManufacturing", "Manufacturing"),
  };

  return (
    <article className="explore-card group flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Product image */}
      <div
        className="relative h-48 overflow-hidden"
        style={{ background: "var(--rx-green-tint)" }}
      >
        {!imageError && product.image ? (
          <img
            src={product.image}
            alt={translated.name}
            className="explore-card-image h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className="flex h-full flex-col items-center justify-center gap-2"
            style={{ color: "var(--rx-muted)" }}
          >
            <span className="text-4xl">🌱</span>
            <span className="text-xs font-medium">
              {tOr("exploreImageSoon", "Product image coming soon")}
            </span>
          </div>
        )}

        {/* Category label */}
        <span
          className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur"
          style={{
            background: "var(--rx-surface)",
            color: "var(--rx-green)",
            border: "1px solid var(--rx-border)",
          }}
        >
          {categoryLabels[product.category] || product.category}
        </span>
      </div>

      {/* Product information */}
      <div className="flex flex-1 flex-col p-5">
        <h3
          className="text-lg font-bold"
          style={{ color: "var(--rx-text)" }}
        >
          {translated.name}
        </h3>

        <p
          className="mt-2 flex-1 text-sm leading-6"
          style={{ color: "var(--rx-muted)" }}
        >
          {translated.description}
        </p>

        {/* Compatible residues */}
        <div className="mt-4">
          <p
            className="mb-2 text-xs font-bold uppercase tracking-wide"
            style={{ color: "var(--rx-muted)" }}
          >
            {tOr("exploreCompatibleResidues", "Compatible residues")}
          </p>

          <div className="flex flex-wrap gap-2">
            {translated.residues.slice(0, 3).map((residue) => (
              <span
                key={residue}
                className="rounded-full px-2.5 py-1 text-xs font-medium"
                style={{
                  background: "var(--rx-green-tint)",
                  color: "var(--rx-text)",
                }}
              >
                {residue}
              </span>
            ))}

            {translated.residues.length > 3 && (
              <span
                className="rounded-full px-2.5 py-1 text-xs"
                style={{
                  background: "var(--rx-border)",
                  color: "var(--rx-muted)",
                }}
              >
                +{translated.residues.length - 3}{" "}
                {tOr("exploreMore", "more")}
              </span>
            )}
          </div>
        </div>

        {/* Learn more button */}
        <button
          type="button"
          onClick={() => onLearnMore?.(product)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2"
          style={{
            background: "var(--rx-green)",
            color: "var(--rx-green-dark)",
            "--tw-ring-color": "var(--rx-orange)",
            "--tw-ring-offset-color": "var(--rx-surface)",
          }}
        >
          {tOr("exploreLearnMore", "Learn More")}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
