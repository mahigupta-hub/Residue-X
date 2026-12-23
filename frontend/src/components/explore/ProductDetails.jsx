
import { useLang } from "../../i18n";
import { exploreTranslations } from "../../data/exploreData";

export default function ProductDetails({ product, onClose }) {
  const { lang, tOr } = useLang();

  if (!product) return null;

  const translated =
    exploreTranslations[product.id]?.[lang] ||
    exploreTranslations[product.id]?.en;

  const categoryLabels = {
    Energy: tOr("exploreEnergy", "Energy"),
    Agriculture: tOr("exploreAgriculture", "Agriculture"),
    Manufacturing: tOr("exploreManufacturing", "Manufacturing"),
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-[#17352b]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-green-900 dark:bg-[#17352b]/95">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-green-700 dark:text-green-300">
              {tOr("exploreProductInformation", "Product information")}
            </p>

            <h2
              id="product-details-title"
              className="mt-1 text-xl font-bold text-stone-900 dark:text-white"
            >
              {translated.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={tOr("exploreCloseDetails", "Close product details")}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-xl text-stone-700 transition hover:bg-stone-200 dark:bg-green-900 dark:text-white dark:hover:bg-green-800"
          >
            ×
          </button>
        </div>

        <div className="space-y-7 p-6">
          {/* Description */}
          <section>
            <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-900 dark:text-green-200">
              {categoryLabels[product.category] || product.category}
            </span>

            <p className="mt-4 text-sm leading-7 text-stone-600 dark:text-green-100/80">
              {translated.learnMore}
            </p>
          </section>

          {/* Compatible residues */}
          <section>
            <h3 className="mb-3 text-base font-bold text-stone-900 dark:text-white">
              {tOr("exploreSuitableResidues", "Suitable crop residues")}
            </h3>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {translated.residues.map((residue) => (
                <div
                  key={residue}
                  className="flex items-center gap-3 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-900 dark:bg-green-900/40 dark:text-green-100"
                >
                  <span className="text-lg">🌾</span>
                  {residue}
                </div>
              ))}
            </div>
          </section>

          {/* Benefits */}
          <section>
            <h3 className="mb-3 text-base font-bold text-stone-900 dark:text-white">
              {tOr("explorePotentialBenefits", "Potential benefits")}
            </h3>

            <div className="space-y-3">
              {translated.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-stone-600 dark:text-green-100/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800 dark:bg-green-800 dark:text-green-100">
                    ✓
                  </span>
                  {benefit}
                </div>
              ))}
            </div>
          </section>

          {/* Practical note */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
            <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
              {tOr("exploreImportant", "Important to know")}
            </p>

            <p className="mt-1 text-sm leading-6 text-amber-800 dark:text-amber-100/80">
              {tOr(
                "exploreImportantDescription",
                "Residue suitability depends on quality, moisture, processing methods and the requirements of the intended application. Check technical requirements before selling or processing agricultural residues."
              )}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-stone-200 px-6 py-4 dark:border-green-900">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 dark:bg-green-500 dark:text-green-950 dark:hover:bg-green-400"
          >
            {tOr("exploreGotIt", "Got it")}
          </button>
        </div>
      </section>
    </div>
  );
}
