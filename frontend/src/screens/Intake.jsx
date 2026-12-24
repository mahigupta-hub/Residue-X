import { useState } from "react";
import { ActionBar, Alert, PrimaryButton, Toggle } from "../components/ui";
import { useLang } from "../i18n";
import { useTheme } from "../context/ThemeContext";
import VoiceInput from "../components/VoiceInput";

const VILLAGES = ["Sangrur", "Sunam", "Dhuri", "Bhawanigarh"];

const PERSONAS = {
  A: {
    quantity: 5,
    village: "Sangrur",
    days: 7,
    baler: false,
    tractor: false,
    pool: [],
  },
  B: {
    quantity: 25,
    village: "Sangrur",
    days: 20,
    baler: true,
    tractor: true,
    pool: [],
  },
  C: {
    quantity: 4,
    village: "Sunam",
    days: 20,
    baler: false,
    tractor: false,
    pool: [
      { village: "Sunam", quantity_tonnes: 5 },
      { village: "Dhuri", quantity_tonnes: 6 },
      { village: "Sangrur", quantity_tonnes: 5 },
    ],
  },
};

function NumberField({ label, unit, value, onChange }) {
  const { theme } = useTheme();

  const set = (n) => onChange(Math.max(1, n));

  const btn =
    "h-14 w-14 shrink-0 text-3xl font-bold transition active:scale-90 " +
    (theme === "light"
      ? "text-[#D96824] active:bg-[#F8E9DC]"
      : "text-[#348B55] active:bg-[#294A36]");

  return (
    <div>
      <p className="mb-1.5 font-semibold text-ink">{label}</p>

      <div className="flex items-center rounded-2xl border-2 border-line bg-[var(--rx-surface)] text-ink transition-colors focus-within:border-[var(--rx-green)]">
        <button
          type="button"
          aria-label={"- " + label}
          onClick={() => set(Number(value) - 1)}
          className={btn + " rounded-l-2xl"}
        >
          −
        </button>

        <div className="flex flex-1 items-baseline justify-center gap-1.5">
          <input
            inputMode="numeric"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
            className="w-20 bg-transparent text-center text-3xl font-extrabold text-ink outline-none"
          />
          <span className="text-muted">{unit}</span>
        </div>

        <button
          type="button"
          aria-label={"+ " + label}
          onClick={() => set(Number(value) + 1)}
          className={btn + " rounded-r-2xl"}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function Intake({ onSubmit, loading, error }) {
  const { lang, t, tOr } = useLang();
  const { theme } = useTheme();

  const [active, setActive] = useState(null);
  const [quantity, setQuantity] = useState(5);
  const [village, setVillage] = useState("Sangrur");
  const [days, setDays] = useState(7);
  const [baler, setBaler] = useState(false);
  const [tractor, setTractor] = useState(false);
  const [pool, setPool] = useState([]);

  function handleVoiceApply(text) {
    const spoken = text.toLowerCase();

    const quantityWords = [
      { words: ["एक", "ਇੱਕ", "ਇਕ"], value: 1 },
      { words: ["दो", "ਦੋ"], value: 2 },
      { words: ["तीन", "ਤਿੰਨ"], value: 3 },
      { words: ["चार", "ਚਾਰ"], value: 4 },
      { words: ["पांच", "पाँच", "ਪੰਜ"], value: 5 },
      { words: ["छह", "छः", "ਛੇ"], value: 6 },
      { words: ["सात", "ਸੱਤ"], value: 7 },
      { words: ["आठ", "ਅੱਠ"], value: 8 },
      { words: ["नौ", "नौਂ", "ਨੌਂ"], value: 9 },
      { words: ["दस", "ਦਸ"], value: 10 },
    ];

    const hasTonnes = /tonnes?|tons?|टन|ਟਨ/i.test(spoken);

    const digitMatch = spoken.match(
      /(\d+(?:\.\d+)?)\s*(?:tonnes?|tons?|टन|ਟਨ)/i
    );

    const wordMatch = quantityWords.find(({ words }) =>
      words.some((word) => spoken.includes(word))
    );

    if (digitMatch) {
      setQuantity(Number(digitMatch[1]));
      setActive(null);
    } else if (hasTonnes && wordMatch) {
      setQuantity(wordMatch.value);
      setActive(null);
    }

    const VILLAGE_ALIASES = {
      Sangrur: ["sangrur", "संगरूर", "ਸੰਗਰੂਰ"],
      Sunam: ["sunam", "सुनाम", "ਸੁਨਾਮ"],
      Dhuri: ["dhuri", "धूरी", "ਧੂਰੀ"],
      Bhawanigarh: ["bhawanigarh", "भवानीगढ़", "ਭਵਾਨੀਗੜ੍ਹ"],
    };

    const normalizedSpoken = spoken.normalize("NFC").toLocaleLowerCase();

    const villageMatch = Object.entries(VILLAGE_ALIASES).find(
      ([, aliases]) =>
        aliases.some((alias) =>
          normalizedSpoken.includes(
            alias.normalize("NFC").toLocaleLowerCase()
          )
        )
    );

    if (villageMatch) {
      setVillage(villageMatch[0]);
      setActive(null);
    }

    const daysMatch = spoken.match(/(\d+)\s*(?:days?|दिन|ਦਿਨ)/i);

    if (daysMatch) {
      setDays(Number(daysMatch[1]));
      setActive(null);
    }

    const machineryText = spoken.normalize("NFC").toLocaleLowerCase();

    const mentionsBaler =
      /\bbaler\b/i.test(spoken) ||
      machineryText.includes("बेलर") ||
      machineryText.includes("ਬੈਲਰ");

    const mentionsTractor =
      /\btractor\b/i.test(spoken) ||
      machineryText.includes("ट्रैक्टर") ||
      machineryText.includes("ਟਰੈਕਟਰ");

    if (mentionsBaler) {
      setBaler(true);
      setActive(null);
    }

    if (mentionsTractor) {
      setTractor(true);
      setActive(null);
    }
  }

  function loadPersona(key) {
    const p = PERSONAS[key];

    setActive(key);
    setQuantity(p.quantity);
    setVillage(p.village);
    setDays(p.days);
    setBaler(p.baler);
    setTractor(p.tractor);
    setPool(p.pool);
  }

  function submit() {
    const machinery = [];

    if (baler) machinery.push("baler");
    if (tractor) machinery.push("tractor");

    onSubmit({
      crop: "paddy",
      quantity_tonnes: Number(quantity) || 1,
      village,
      deadline_days: Number(days) || 1,
      machinery,
      residue_condition: "loose",
      preferences: [],
      pool_farms: pool,
    });
  }

  const selectedVillage =
    theme === "light"
      ? "border-[#E9782F] bg-[#F8E9DC] text-[#713A19]"
      : "border-[#348B55] bg-[#294A36] text-[#E8F5EB]";

  const warmButton =
    theme === "light"
      ? "bg-[#E9782F] text-white hover:bg-[#D96824]"
      : "bg-[#348B55] text-white hover:bg-[#287547]";

  return (
    <>
      <div className="space-y-5 pb-6">
        <h1 className="text-2xl font-extrabold text-ink">
          {t("inTitle")}
        </h1>

        {/* Demo farmer selection */}
        <section className="rounded-2xl border border-dashed border-sim bg-[var(--rx-surface)] p-3 text-ink">
          <p className="text-sm font-semibold text-sim">
            {t("demoTitle")}
          </p>

          <div className="mt-2 grid grid-cols-3 gap-2">
            {Object.keys(PERSONAS).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => loadPersona(key)}
                className={
                  "rounded-xl border py-2 transition-all duration-200 active:scale-95 " +
                  (active === key
                    ? "border-sim bg-sim text-white shadow-md"
                    : "border-line bg-ground text-sim")
                }
              >
                <span className="block text-lg font-extrabold">{key}</span>
                <span className="block text-xs font-semibold">
                  {t("p" + key + "_title")}
                </span>
              </button>
            ))}
          </div>

          <p className="mt-2 text-sm text-muted">
            {active ? t("p" + active + "_note") : t("demoHint")}
          </p>
        </section>

        <VoiceInput lang={lang} onApply={handleVoiceApply} />

        <NumberField
          label={t("qtyLabel")}
          unit={t("tonnesUnit")}
          value={quantity}
          onChange={setQuantity}
        />

        {/* Village selection */}
        <fieldset>
          <legend className="mb-1.5 font-semibold text-ink">
            {t("villageLabel")}
          </legend>

          <div className="grid grid-cols-2 gap-2">
            {VILLAGES.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={village === v}
                onClick={() => setVillage(v)}
                className={
                  "rounded-2xl border-2 px-3 py-3 text-lg font-semibold transition-all duration-200 active:scale-95 " +
                  (village === v
                    ? selectedVillage
                    : "border-line bg-[var(--rx-surface)] text-ink")
                }
              >
                {village === v && <span aria-hidden="true">✓ </span>}
                {tOr("v_" + v, v)}
              </button>
            ))}
          </div>
        </fieldset>

        <NumberField
          label={t("daysLabel")}
          unit={t("daysUnit")}
          value={days}
          onChange={setDays}
        />

        {/* Machinery */}
        <fieldset>
          <legend className="mb-1.5 font-semibold text-ink">
            {t("machLabel")}
          </legend>

          <div className="space-y-2">
            <Toggle on={baler} onChange={setBaler} label={t("m_baler")} />
            <Toggle on={tractor} onChange={setTractor} label={t("m_tractor")} />
          </div>
        </fieldset>

        {/* Pooled farms */}
        {pool.length > 0 && (
          <section className="card p-4">
            <p className="font-bold">{t("poolWith")}</p>

            <ul className="mt-1 divide-y divide-line">
              {pool.map((f, i) => (
                <li key={i} className="flex justify-between py-2">
                  <span>{tOr("v_" + f.village, f.village)}</span>
                  <span className="font-bold">
                    {t("tonnesVal", { n: f.quantity_tonnes })}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {error && <Alert>{error}</Alert>}
      </div>

      <ActionBar>
        <PrimaryButton
          warm
          className={warmButton}
          onClick={submit}
          disabled={loading}
          loading={loading}
        >
          {loading ? t("wait") : t("continue")}
        </PrimaryButton>
      </ActionBar>
    </>
  );
}