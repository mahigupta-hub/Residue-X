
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
        className="explore-modal-scroll relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
        style={{
          background: "var(--rx-surface)",
          color: "var(--rx-text)",
          border: "1px solid var(--rx-border)",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between border-b px-6 py-4 backdrop-blur"
          style={{
            background: "var(--rx-surface)",
            borderColor: "var(--rx-border)",
          }}
        >
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--rx-green)" }}
            >
              {tOr("exploreProductInformation", "Product information")}
            </p>

            <h2
              id="product-details-title"
              className="mt-1 text-xl font-bold"
              style={{ color: "var(--rx-text)" }}
            >
              {translated.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={tOr("exploreCloseDetails", "Close product details")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-xl transition hover:brightness-95"
            style={{
              background: "var(--rx-green-tint)",
              color: "var(--rx-text)",
            }}
          >
            ×
          </button>
        </div>

        <div className="space-y-7 p-6">
          {/* Description */}
          <section>
            <span
              className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                background: "var(--rx-green-tint)",
                color: "var(--rx-green)",
              }}
            >
              {categoryLabels[product.category] || product.category}
            </span>

            <p
              className="mt-4 text-sm leading-7"
              style={{ color: "var(--rx-muted)" }}
            >
              {translated.learnMore}
            </p>
          </section>

          {/* Compatible residues */}
          <section>
            <h3
              className="mb-3 text-base font-bold"
              style={{ color: "var(--rx-text)" }}
            >
              {tOr("exploreSuitableResidues", "Suitable crop residues")}
            </h3>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {translated.residues.map((residue) => (
                <div
                  key={residue}
                  className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium"
                  style={{
                    background: "var(--rx-green-tint)",
                    color: "var(--rx-text)",
                  }}
                >
                  <span className="text-lg">🌾</span>
                  {residue}
                </div>
              ))}
            </div>
          </section>

          {/* Benefits */}
          <section>
            <h3
              className="mb-3 text-base font-bold"
              style={{ color: "var(--rx-text)" }}
            >
              {tOr("explorePotentialBenefits", "Potential benefits")}
            </h3>

            <div className="space-y-3">
              {translated.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6"
                  style={{ color: "var(--rx-muted)" }}
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{
                      background: "var(--rx-green-tint)",
                      color: "var(--rx-green)",
                    }}
                  >
                    ✓
                  </span>
                  {benefit}
                </div>
              ))}
            </div>
          </section>

          {/* Practical note */}
          <div
            className="rounded-2xl border p-4"
            style={{
              background: "var(--rx-orange-tint)",
              borderColor: "var(--rx-orange)",
            }}
          >
            <p
              className="text-sm font-bold"
              style={{ color: "var(--rx-orange)" }}
            >
              {tOr("exploreImportant", "Important to know")}
            </p>

            <p
              className="mt-1 text-sm leading-6"
              style={{ color: "var(--rx-text)" }}
            >
              {tOr(
                "exploreImportantDescription",
                "Residue suitability depends on quality, moisture, processing methods and the requirements of the intended application. Check technical requirements before selling or processing agricultural residues."
              )}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="border-t px-6 py-4"
          style={{ borderColor: "var(--rx-border)" }}
        >
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl px-5 py-3 text-sm font-semibold transition hover:brightness-110"
            style={{
              background: "var(--rx-green)",
              color: "var(--rx-green-dark)",
            }}
          >
            {tOr("exploreGotIt", "Got it")}
          </button>
        </div>
      </section>
    </div>
  );
}
