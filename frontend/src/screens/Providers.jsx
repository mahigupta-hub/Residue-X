import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { api } from "../api/client";
import { Alert, SimTag } from "../components/ui";
import { useLang } from "../i18n";

const COLOR = {
  CHC: "#1d5a3a",
  Buyer: "#c0912f",
  Processor: "#7a4e9c",
  Transporter: "#2f6f8f",
};
const TYPES = Object.keys(COLOR);
const UNIT_KEY = {
  "INR/acre": "perAcre",
  "INR/tonne": "perTonne",
  "INR/tonne-km": "perTonneKm",
};

function Price({ q }) {
  const { t, tOr } = useLang();
  if (!q) return null;
  if (q.quote_required || q.price == null)
    return <span className="font-bold text-cost">{t("quoteReq")}</span>;
  return (
    <span className="font-bold">
      ₹{q.price.toLocaleString("en-IN")} {tOr(UNIT_KEY[q.unit], q.unit)}
    </span>
  );
}

export default function Providers({ onPick }) {
  const { t, tOr } = useLang();
  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    api
      .getProviders()
      .then(setList)
      .catch((e) => setError(e.message));
  }, []);

  const shown = filter === "All" ? list : list.filter((p) => p.type === filter);

  return (
    <div className="space-y-4 pb-8">
      <div>
        <h1 className="text-2xl font-extrabold">{t("pvTitle")}</h1>
        <p className="mt-1 text-muted">{t("pvSub")}</p>
      </div>

      {error && <Alert>{error}</Alert>}

      <div className="card relative isolate h-56 overflow-hidden">
        <MapContainer
          center={[30.245, 75.842]}
          zoom={9}
          className="h-full w-full"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {shown.map((p) => (
            <CircleMarker
              key={p.id}
              center={[p.latitude, p.longitude]}
              radius={9}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: COLOR[p.type] || "#17261d",
                fillOpacity: 1,
              }}
            >
              <Popup>
                {p.name} ({t("simTag")})
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {["All", ...TYPES].map((k) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            aria-pressed={filter === k}
            className={
              "flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-2 font-semibold transition-all duration-200 active:scale-95 " +
              (filter === k
                ? "border-field bg-field text-white shadow-md"
                : "border-line bg-white text-ink")
            }
          >
            {k !== "All" && (
              <span
                className="h-2.5 w-2.5 rounded-full ring-1 ring-white"
                style={{ background: COLOR[k] }}
              />
            )}
            {k === "All" ? t("all") : t(k)}
          </button>
        ))}
      </div>

      <ul className="card divide-y divide-line">
        {shown.map((p) => {
          const q = p.quotes?.[0];
          return (
            <li key={p.id} className="flex items-center gap-3 px-4 py-3.5">
              <span
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ background: COLOR[p.type] || "#17261d" }}
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-snug">{p.name}</p>
                <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
                  {tOr(p.type, p.type)}, {tOr("v_" + p.village, p.village)}
                  <SimTag />
                </p>
                {q && (
                  <>
                    <p className="mt-1 text-sm">
                      {q.service}: <Price q={q} />
                    </p>
                    <p className="text-xs text-muted">
                      {t("minimum", {
                        q: q.min_quantity,
                        u: tOr("u_" + q.min_quantity_unit, q.min_quantity_unit),
                        d: q.quote_date,
                      })}
                    </p>
                  </>
                )}
              </div>
              <button
                onClick={() => onPick(p.id)}
                className="shrink-0 rounded-xl border-2 border-field px-4 py-2 font-bold text-field transition active:scale-95 active:bg-field-tint"
              >
                {t("ask")}
              </button>
            </li>
          );
        })}
        {list.length > 0 && shown.length === 0 && (
          <li className="px-4 py-6 text-center text-muted">{t("noProv")}</li>
        )}
      </ul>
    </div>
  );
}
