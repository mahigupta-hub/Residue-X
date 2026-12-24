import Profile from "./screens/Profile";
import { useState } from "react";
import { useTheme } from "./context/ThemeContext";
import { api } from "./api/client";
import { LangProvider, useLang } from "./i18n";
import { Shell } from "./components/ui";
import Intake from "./screens/Intake";
import Signup from "./screens/Signup";
import OTP from "./screens/OTP.jsx";
import Readback from "./screens/Readback";
import Options from "./screens/Options";
import Providers from "./screens/Providers";
import Approval from "./screens/Approval";
import Explore from "./screens/explore";

const STEP = {
  intake: 0,
  readback: 1,
  options: 2,
  providers: 3,
  approval: 4,
};

const BACK = {
  intake: "dashboard",
  readback: "intake",
  options: "intake",
  providers: "options",
  approval: "providers",
};

function Main() {
  const { lang, setLang, t } = useLang();
  const { theme, setTheme, toggleTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [screen, setScreen] = useState("signup");
  const [caseData, setCaseData] = useState(null);
  const [farmer, setFarmer] = useState(null);
  const [options, setOptions] = useState(null);
  const [providerId, setProviderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(form) {
    setLoading(true);
    setError("");

    try {
      const created = await api.createCase({
        language: lang,
        fields: form,
      });

      setCaseData(created);
      setOptions(null);
      setScreen("readback");
    } catch (e) {
      setError(e.message);
    }

    setLoading(false);
  }

  async function handleConfirm() {
    setLoading(true);
    setError("");

    try {
      const confirmed = await api.confirmCase(caseData.id);

      setCaseData(confirmed);
      setOptions(await api.getOptions(caseData.id));
      setScreen("options");
    } catch (e) {
      setError(e.message);
    }

    setLoading(false);
  }

  if (screen === "signup") {
    return (
      <Signup
        loading={loading}
        error={error}
        onContinue={async (details) => {
          setLoading(true);
          setError("");

          try {
            await api.sendOtp(details.mobile);
            setFarmer(details);
            setScreen("otp");
          } catch (e) {
            setError(e.message);
          } finally {
            setLoading(false);
          }
        }}
      />
    );
  }

  if (screen === "otp") {
    return (
      <OTP
        mobile={farmer?.mobile}
        onVerify={async (otp) => {
          setLoading(true);
          setError("");

          try {
            await api.verifyOtp(farmer.mobile, otp);

            const result = await api.createFarmer(farmer.name, farmer.mobile);

            setFarmer(result.farmer);
            setScreen("dashboard");
          } catch (e) {
            setError(e.message);
          } finally {
            setLoading(false);
          }
        }}
        onBack={() => setScreen("signup")}
        loading={loading}
        error={error}
      />
    );
  }

  // Profile screen from Priyanshi's branch
  if (screen === "profile") {
    return (
      <Profile
        farmer={farmer}
        onBack={() => setScreen("dashboard")}
        onSave={async (updatedName) => {
          const result = await api.createFarmer(updatedName, farmer.mobile);

          setFarmer(result.farmer);
        }}
      />
    );
  }

  // Explore screen from your branch
  if (screen === "explore") {
    return (
      <div className="min-h-screen bg-[#FAFAF8] text-[#202020]">
        <header className="flex items-center gap-4 border-b border-gray-200 bg-white px-5 py-4">
          <button
            onClick={() => setScreen("dashboard")}
            className="rounded-lg px-3 py-2 font-semibold hover:bg-gray-100"
          >
            ← Back
          </button>

          <h1 className="text-xl font-extrabold">🌾 ResidueX Explore</h1>
        </header>

        <Explore />
      </div>
    );
  }

  if (screen === "dashboard") {
    return (
      <div className="relative mx-auto min-h-screen w-full max-w-md bg-ground text-ink transition-colors duration-300">
        {/* TOP NAVIGATION */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--rx-border)] bg-[var(--rx-surface)] px-5 py-4 text-[var(--rx-text)]">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <h1 className="text-2xl font-extrabold">ResidueX</h1>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="rounded-lg border border-[var(--rx-border)] bg-[var(--rx-surface)] px-2 py-2 text-sm font-semibold text-[var(--rx-text)]"
              aria-label="Select language"
            >
              <option value="en">EN</option>
              <option value="pa">ਪੰ</option>
              <option value="hi">हि</option>
            </select>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-xl p-2 text-[var(--rx-text)] hover:bg-[var(--rx-green-tint)]"
            >
              <span className="text-2xl">☰</span>
            </button>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <main className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-8 sm:py-10 lg:px-12">
          <section className="mb-6">
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              {t("welcome")}
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--rx-muted)] sm:text-base">
              {t("welcomeText")}
            </p>
          </section>

          <div className="rounded-2xl border border-[var(--rx-border)] bg-[var(--rx-surface)] p-4 shadow-sm transition-colors duration-300 sm:p-7">
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold leading-snug sm:text-xl">
                {t("readyToManage")}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--rx-muted)] sm:text-base">
                {t("tellUsAboutYourStraw")}
              </p>

              <button
                onClick={() => setScreen("intake")}
                className="mt-2 min-h-12 w-full rounded-xl bg-[var(--rx-orange)] px-4 py-3 text-base font-bold text-[#17261d] transition hover:brightness-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rx-orange)] sm:mt-3 sm:py-4 sm:text-lg"
              >
                {t("addCrop")}
              </button>
            </div>
          </div>
        </main>

        {/* SIDEBAR OVERLAY */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex">
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/40"
            />

            <aside className="relative ml-auto flex h-full w-[82%] max-w-sm flex-col overflow-y-auto border-l border-[var(--rx-border)] bg-[var(--rx-surface)] p-5 text-[var(--rx-text)] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[var(--rx-border)] pb-4">
                <h2 className="text-xl font-extrabold">ResidueX Menu</h2>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg p-2 text-2xl hover:bg-[var(--rx-green-tint)]"
                >
                  ×
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-[var(--rx-border)] bg-[var(--rx-green-tint)] p-4">
                <p className="font-bold">Farmer Account</p>
                <p className="mt-1 text-sm text-[var(--rx-muted)]">
                  Your ResidueX profile
                </p>
              </div>

              <nav className="mt-5 flex flex-col gap-2">
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-[var(--rx-orange-tint)] px-4 py-3 text-left font-bold text-[var(--rx-text)]"
                >
                  {t("dashboard")}
                </button>

                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setScreen("profile");
                  }}
                  className="rounded-xl px-4 py-3 text-left font-semibold text-[var(--rx-text)] hover:bg-[var(--rx-green-tint)]"
                >
                  👤 My Profile
                </button>

                <div className="rounded-xl px-4 py-3 text-[var(--rx-muted)]">
                  🔍 Past Searches
                  <span className="ml-2 text-xs">(Coming next)</span>
                </div>

                {/* Explore navigation from your branch */}
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setScreen("explore");
                  }}
                  className="rounded-xl px-4 py-3 text-left font-semibold text-[var(--rx-text)] transition hover:bg-[var(--rx-green-tint)]"
                >
                  🧭 Explore
                </button>

                <div className="rounded-xl px-4 py-3 text-[var(--rx-muted)]">
                  🌱 My Crop Records
                  <span className="ml-2 text-xs">(Coming next)</span>
                </div>
              </nav>

              <div className="mt-6 border-t border-[var(--rx-border)] pt-5">
                <h3 className="mb-3 font-bold">Display appearance</h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setTheme("light")}
                    className={`rounded-xl border p-3 font-semibold text-[var(--rx-text)] ${
                      theme === "light"
                        ? "border-[var(--rx-orange)] bg-[var(--rx-orange-tint)]"
                        : "border-[var(--rx-border)]"
                    }`}
                  >
                    ☀️ Light
                  </button>

                  <button
                    onClick={() => setTheme("dark")}
                    className={`rounded-xl border p-3 font-semibold text-[var(--rx-text)] ${
                      theme === "dark"
                        ? "border-[var(--rx-orange)] bg-[var(--rx-green-tint)]"
                        : "border-[var(--rx-border)]"
                    }`}
                  >
                    🌙 Dark
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { code: "en", label: "English" },
                    { code: "pa", label: "ਪੰਜਾਬੀ" },
                    { code: "hi", label: "हिन्दी" },
                  ].map((item) => (
                    <button
                      key={item.code}
                      onClick={() => setLang(item.code)}
                      className={`rounded-xl border px-2 py-3 text-sm font-semibold text-[var(--rx-text)] ${
                        lang === item.code
                          ? "border-[var(--rx-orange)] bg-[var(--rx-orange-tint)]"
                          : "border-[var(--rx-border)]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto border-t border-[var(--rx-border)] pt-5">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setFarmer(null);
                    setCaseData(null);
                    setOptions(null);
                    setProviderId(null);
                    setError("");
                    setScreen("signup");
                  }}
                  className="w-full rounded-xl px-4 py-3 text-left font-bold text-red-500 hover:bg-red-500/10"
                >
                  ↪ Logout
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    );
  }

  return (
    <Shell
      step={STEP[screen]}
      screenKey={screen}
      onBack={() => {
        setError("");
        setScreen(BACK[screen]);
      }}
    >
      {screen === "intake" && (
        <Intake onSubmit={handleSubmit} loading={loading} error={error} />
      )}

      {screen === "readback" && caseData && (
        <Readback
          caseData={caseData}
          onConfirm={handleConfirm}
          onEdit={() => setScreen("intake")}
          loading={loading}
          error={error}
        />
      )}

      {screen === "options" && options && caseData && (
        <Options
          data={options}
          caseData={caseData}
          onBack={() => setScreen("intake")}
          onProviders={() => setScreen("providers")}
        />
      )}

      {screen === "providers" && (
        <Providers
          onPick={(id) => {
            setProviderId(id);
            setScreen("approval");
          }}
        />
      )}

      {screen === "approval" && caseData && providerId && (
        <Approval
          caseId={caseData.id}
          providerId={providerId}
          onBack={() => setScreen("providers")}
          onDone={() => setScreen("dashboard")}
        />
      )}
    </Shell>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Main />
    </LangProvider>
  );
}
