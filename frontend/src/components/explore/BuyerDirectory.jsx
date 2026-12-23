
import { buyerDataStatus, exploreBuyers } from "../../data/exploreData";
import { useLang } from "../../i18n";

export default function BuyerDirectory() {
  const { tOr } = useLang();

  const industries = [
    tOr("exploreBiomassEnergy", "Biomass energy"),
    tOr("explorePaperIndustries", "Paper industries"),
    tOr("exploreOrganicAgriculture", "Organic agriculture"),
  ];

  return (
    <section className="space-y-6">
      {/* Section heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700 dark:text-green-300">
            {tOr("exploreConnectDiscover", "Connect & discover")}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
            {tOr("exploreBuyersIndustries", "Buyers & Industries")}
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600 dark:text-green-100/70">
            {tOr(
              "exploreBuyerIntro",
              "Explore industries that may use agricultural residue-based products and discover potential opportunities."
            )}
          </p>
        </div>

        <span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
          {tOr("exploreVerificationProgress", "Verification in progress")}
        </span>
      </div>

      {/* Directory content */}
      {exploreBuyers.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {exploreBuyers.map((buyer) => (
            <article
              key={buyer.id}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-green-900 dark:bg-[#17352b]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-white">
                    {buyer.name}
                  </h3>

                  <p className="mt-1 text-sm text-stone-500 dark:text-green-100/60">
                    {buyer.industry}
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800 dark:bg-green-900 dark:text-green-200">
                  {buyer.verificationStatus}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm text-stone-600 dark:text-green-100/75">
                {buyer.location && (
                  <p>
                    <span className="font-semibold">
                      {tOr("exploreLocation", "Location")}:
                    </span>{" "}
                    {buyer.location}
                  </p>
                )}

                {buyer.requirements && (
                  <p>
                    <span className="font-semibold">
                      {tOr("exploreRequirements", "Requirements")}:
                    </span>{" "}
                    {buyer.requirements}
                  </p>
                )}

                {buyer.contact && (
                  <p>
                    <span className="font-semibold">
                      {tOr("exploreContact", "Contact")}:
                    </span>{" "}
                    {buyer.contact}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white dark:border-green-900 dark:bg-[#17352b]">
          <div className="flex flex-col items-center px-6 py-10 text-center sm:py-14">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-3xl dark:bg-green-900/50">
              🏭
            </div>

            <h3 className="mt-5 text-lg font-bold text-stone-900 dark:text-white">
              {tOr(
                "exploreBuyerComingSoon",
                "Verified buyer listings coming soon"
              )}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-stone-600 dark:text-green-100/70">
              {tOr(
                "exploreBuyerEmptyDescription",
                "We're keeping this directory reliable. Buyer details will appear here only after their business information and requirements have been verified."
              )}
            </p>

            <div className="mt-6 grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
              {industries.map((industry) => (
                <div
                  key={industry}
                  className="rounded-xl bg-stone-50 px-3 py-3 text-xs font-semibold text-stone-700 dark:bg-green-900/40 dark:text-green-100"
                >
                  {industry}
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-stone-400 dark:text-green-100/50">
              {tOr("exploreBuyerStatus", buyerDataStatus.status)}
            </p>
          </div>
        </div>
      )}

      {/* Responsible information note */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
        <span className="text-lg">ℹ️</span>

        <p className="text-xs leading-6 text-blue-900 dark:text-blue-100/80">
          {tOr(
            "exploreBuyerDisclaimer",
            "Industry categories indicate possible applications, not confirmed buyers or purchase commitments. Always verify business details, material specifications and commercial requirements independently."
          )}
        </p>
      </div>
    </section>
  );
}
