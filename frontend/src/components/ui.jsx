import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import { useLang } from "../i18n";

export function SimTag({ className = "" }) {
  const { t } = useLang();

  return (
    <span
      className={
        "inline-flex shrink-0 items-center rounded border border-dashed border-sim px-1.5 py-0.5 text-xs font-semibold text-sim " +
        className
      }
    >
      {t("simTag")}
    </span>
  );
}

export function Logo({ size = 28 }) {
  const { theme } = useTheme();

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="8"
        fill={theme === "light" ? "#E99A3C" : "#35A458"}
      />
      <path
        d="M16 26V11M16 17c-4 0-6-2-6-6 4 0 6 2 6 6zM16 21c4 0 6-2 6-6-4 0-6 2-6 6z"
        fill="none"
        stroke={theme === "light" ? "#713A19" : "#10291C"}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Spinner() {
  return (
    <svg
      className="h-5 w-5 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.3"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PrimaryButton({
  loading,
  className = "",
  children,
  warm = false,
  ...rest
}) {
  const { theme } = useTheme();

  const warmStyles = warm
    ? theme === "light"
      ? "bg-[#E9782F] text-white hover:bg-[#D96824]"
      : "bg-[#348B55] text-white hover:bg-[#287547]"
    : "bg-field text-white";

  return (
    <button
      {...rest}
      className={
        "flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-lg font-bold shadow-lg transition duration-150 active:scale-[0.98] active:brightness-90 disabled:opacity-60 " +
        warmStyles +
        " " +
        className
      }
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function SecondaryButton({ className = "", ...rest }) {
  const { theme } = useTheme();

  const secondaryStyles =
    theme === "light"
      ? "border-[#E5A477] active:bg-[#F8E9DC]"
      : "border-[#348B55] active:bg-[#294A36]";

  return (
    <button
      {...rest}
      className={
        "w-full rounded-2xl border-2 bg-ground px-5 py-3.5 text-lg font-bold text-ink transition duration-150 active:scale-[0.98] " +
        secondaryStyles +
        " " +
        className
      }
    />
  );
}

export function ActionBar({ children }) {
  return (
    <div className="sticky bottom-0 -mx-4 mt-auto space-y-2 border-t border-line bg-ground/95 px-4 py-3 backdrop-blur-md">
      {children}
    </div>
  );
}

export function Alert({ children }) {
  return (
    <p
      role="alert"
      className="rounded-xl border border-cost bg-ground p-3 font-semibold text-cost"
    >
      {children}
    </p>
  );
}

export function Toggle({ on, onChange, label }) {
  const { theme } = useTheme();

  const activeStyles =
    theme === "light"
      ? "border-[#E9782F] bg-[#F8E9DC]"
      : "border-[#348B55] bg-[#294A36]";

  const switchColor =
    theme === "light" ? "bg-[#E9782F]" : "bg-[#348B55]";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={
        "flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-ink transition-colors duration-200 active:scale-[0.99] " +
        (on ? activeStyles : "border-line bg-ground")
      }
    >
      <span className="text-lg font-semibold">{label}</span>

      <span
        className={
          "relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200 " +
          (on ? switchColor : "bg-line")
        }
      >
        <span
          className={
            "absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all duration-200 " +
            (on ? "left-7" : "left-1")
          }
        />
      </span>
    </button>
  );
}

function Chevron({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={
        "mt-0.5 shrink-0 transition-transform duration-300 " +
        (open ? "rotate-180" : "")
      }
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Disclosure({ head, children, className = "" }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-3 text-left"
      >
        <span className="min-w-0 flex-1">{head}</span>
        <Chevron open={open} />
      </button>

      <div
        className={
          "grid transition-[grid-template-rows] duration-300 ease-out " +
          (open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
        }
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export function CountUp({ to, format = (n) => n }) {
  const [v, setV] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }

    let raf;
    let start;

    const tick = (ts) => {
      if (start === undefined) start = ts;

      const p = Math.min(1, (ts - start) / 800);
      setV(to * (1 - Math.pow(1 - p, 3)));

      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [to]);

  return <>{format(v)}</>;
}

const LANG_OPTS = [
  { code: "pa", label: "ਪੰ" },
  { code: "hi", label: "हि" },
  { code: "en", label: "EN" },
];

export function LangToggle() {
  const { lang, setLang } = useLang();
  const i = LANG_OPTS.findIndex((o) => o.code === lang);

  return (
    <div
      role="radiogroup"
      aria-label="Language"
      className="relative grid grid-cols-3 rounded-full bg-white/15 p-1 text-sm font-bold ring-1 ring-white/25 backdrop-blur"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-white shadow transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${i * 100}%)` }}
      />

      {LANG_OPTS.map((o) => (
        <button
          key={o.code}
          role="radio"
          aria-checked={lang === o.code}
          onClick={() => setLang(o.code)}
          className={
            "relative z-10 px-3 py-1.5 transition-colors duration-200 " +
            (lang === o.code ? "text-[#A65B2B]" : "text-white")
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const STEP_KEYS = [
  "stepDetails",
  "stepConfirm",
  "stepOptions",
  "stepProviders",
  "stepSend",
];

export function Shell({ step, screenKey, onBack, children }) {
  const { t } = useLang();
  const { theme } = useTheme();

  const headerGradient =
    theme === "light"
      ? "from-[#D96824] to-[#EF9146]"
      : "from-[#153D2B] to-[#28734B]";

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-ground text-ink transition-colors duration-300">
      <header
        className={
          "relative overflow-hidden rounded-b-3xl bg-linear-to-br px-4 pb-5 pt-3 text-white shadow-lg " +
          headerGradient
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 16px)",
          }}
        />

        <div className="relative">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  onClick={onBack}
                  aria-label={t("back")}
                  className="-ml-2 rounded-full p-2 transition active:scale-90 active:bg-white/10"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
              )}

              <Logo />

              <span className="text-lg font-extrabold tracking-tight">
                ResidueX
              </span>
            </div>

            <LangToggle />
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-[#A8D5B5] transition-[width] duration-500"
              style={{
                width: ((step + 1) / STEP_KEYS.length) * 100 + "%",
              }}
            />
          </div>

          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-sm text-white/85">
              {t("stepOf", {
                n: step + 1,
                total: STEP_KEYS.length,
                name: t(STEP_KEYS[step]),
              })}
            </p>

            <span className="rounded border border-dashed border-white/60 px-2 py-0.5 text-xs font-semibold text-white/90">
              {t("simData")}
            </span>
          </div>
        </div>
      </header>

      <main
        key={screenKey}
        className="screen-in flex flex-1 flex-col bg-ground px-4 pt-5 text-ink transition-colors duration-300"
      >
        {children}
      </main>
    </div>
  );
}