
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
          <p
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--rx-green)" }}
          >
            {tOr("exploreConnectDiscover", "Connect & discover")}
          </p>

          <h2
            className="mt-2 text-2xl font-bold sm:text-3xl"
            style={{ color: "var(--rx-text)" }}
          >
            {tOr("exploreBuyersIndustries", "Buyers & Industries")}
          </h2>

          <p
            className="mt-2 max-w-2xl text-sm leading-6"
            style={{ color: "var(--rx-muted)" }}
          >
            {tOr(
              "exploreBuyerIntro",
              "Explore industries that may use agricultural residue-based products and discover potential opportunities."
            )}
          </p>
        </div>

        <span
          className="w-fit rounded-full px-3 py-1.5 text-xs font-semibold"
          style={{
            background: "var(--rx-orange-tint)",
            color: "var(--rx-orange)",
          }}
        >
          {tOr("exploreVerificationProgress", "Verification in progress")}
        </span>
      </div>

      {/* Directory content */}
      {exploreBuyers.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {exploreBuyers.map((buyer) => (
            <article
              key={buyer.id}
              className="rounded-2xl border p-5 shadow-sm"
              style={{
                background: "var(--rx-surface)",
                borderColor: "var(--rx-border)",
                color: "var(--rx-text)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{buyer.name}</h3>

                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--rx-muted)" }}
                  >
                    {buyer.industry}
                  </p>
                </div>

                <span
                  className="rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{
                    background: "var(--rx-green-tint)",
                    color: "var(--rx-green)",
                  }}
                >
                  {buyer.verificationStatus}
                </span>
              </div>

              <div
                className="mt-4 space-y-2 text-sm"
                style={{ color: "var(--rx-muted)" }}
              >
                {buyer.location && (
                  <p>
                    <span
                      className="font-semibold"
                      style={{ color: "var(--rx-text)" }}
                    >
                      {tOr("exploreLocation", "Location")}:
                    </span>{" "}
                    {buyer.location}
                  </p>
                )}

                {buyer.requirements && (
                  <p>
                    <span
                      className="font-semibold"
                      style={{ color: "var(--rx-text)" }}
                    >
                      {tOr("exploreRequirements", "Requirements")}:
                    </span>{" "}
                    {buyer.requirements}
                  </p>
                )}

                {buyer.contact && (
                  <p>
                    <span
                      className="font-semibold"
                      style={{ color: "var(--rx-text)" }}
                    >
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
        <div
          className="overflow-hidden rounded-3xl border"
          style={{
            background: "var(--rx-surface)",
            borderColor: "var(--rx-border)",
          }}
        >
          <div className="flex flex-col items-center px-6 py-10 text-center sm:py-14">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
              style={{ background: "var(--rx-green-tint)" }}
            >
              🏭
            </div>

            <h3
              className="mt-5 text-lg font-bold"
              style={{ color: "var(--rx-text)" }}
            >
              {tOr(
                "exploreBuyerComingSoon",
                "Verified buyer listings coming soon"
              )}
            </h3>

            <p
              className="mt-2 max-w-md text-sm leading-6"
              style={{ color: "var(--rx-muted)" }}
            >
              {tOr(
                "exploreBuyerEmptyDescription",
                "We're keeping this directory reliable. Buyer details will appear here only after their business information and requirements have been verified."
              )}
            </p>

            <div className="mt-6 grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
              {industries.map((industry) => (
                <div
                  key={industry}
                  className="rounded-xl px-3 py-3 text-xs font-semibold"
                  style={{
                    background: "var(--rx-green-tint)",
                    color: "var(--rx-text)",
                  }}
                >
                  {industry}
                </div>
              ))}
            </div>

            <p
              className="mt-6 text-xs"
              style={{ color: "var(--rx-muted)" }}
            >
              {tOr("exploreBuyerStatus", buyerDataStatus.status)}
            </p>
          </div>
        </div>
      )}

      {/* Responsible information note */}
      <div
        className="flex items-start gap-3 rounded-2xl border p-4"
        style={{
          background: "var(--rx-green-tint)",
          borderColor: "var(--rx-border)",
        }}
      >
        <span className="text-lg">ℹ️</span>

        <p
          className="text-xs leading-6"
          style={{ color: "var(--rx-text)" }}
        >
          {tOr(
            "exploreBuyerDisclaimer",
            "Industry categories indicate possible applications, not confirmed buyers or purchase commitments. Always verify business details, material specifications and commercial requirements independently."
          )}
        </p>
      </div>
    </section>
  );
}
