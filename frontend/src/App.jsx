import { useState } from "react";
import { api } from "./api/client";
import { LangProvider, useLang } from "./i18n";
import { Shell } from "./components/ui";
import Language from "./screens/Language";
import Intake from "./screens/Intake";
import Readback from "./screens/Readback";
import Options from "./screens/Options";
import Providers from "./screens/Providers";
import Approval from "./screens/Approval";

const STEP = { intake: 0, readback: 1, options: 2, providers: 3, approval: 4 };
const BACK = {
  intake: "language",
  readback: "intake",
  options: "intake",
  providers: "options",
  approval: "providers",
};

function Main() {
  const { lang } = useLang();
  const [screen, setScreen] = useState("language");
  const [caseData, setCaseData] = useState(null);
  const [options, setOptions] = useState(null);
  const [providerId, setProviderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(form) {
    setLoading(true);
    setError("");
    try {
      const created = await api.createCase({ language: lang, fields: form });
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

  if (screen === "language") {
    return <Language onPick={() => setScreen("intake")} />;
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
          onDone={() => setScreen("language")}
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
