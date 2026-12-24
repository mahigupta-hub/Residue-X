
import { useState } from "react";

export default function OTP({
  mobile,
  onVerify,
  onBack,
  loading = false,
  error = "",
}) {
  const [otp, setOtp] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (otp.length !== 6) return;

    onVerify?.(otp);
  }

  return (
    <main className="min-h-[100svh] flex items-center justify-center px-4 py-8 bg-neutral-100">
      <section className="w-full max-w-[380px] rounded-3xl bg-white p-7 sm:p-9 shadow-xl">
        <p className="text-sm font-bold tracking-widest text-orange-600 uppercase">
          ResidueX
        </p>

        <h1 className="mt-5 text-3xl font-extrabold text-neutral-900">
          Verify your number
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          Enter the 6-digit verification code to continue.
        </p>

        {/* Hackathon demo OTP */}
        <div className="mt-5 rounded-xl bg-orange-50 border border-orange-200 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
            Demo OTP
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-[0.3em] text-orange-600">
            123456
          </p>
          <p className="mt-2 text-xs text-orange-800">
            Use this code to verify your mobile number.
          </p>
        </div>

        {mobile && (
          <p className="mt-4 font-semibold text-neutral-800">
            +91 {mobile}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-neutral-800">
              Enter OTP
            </label>

            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="● ● ● ● ● ●"
              className="w-full rounded-xl border border-neutral-300 px-4 py-4 text-center text-xl tracking-[0.5em] text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={otp.length !== 6 || loading}
            className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify & Continue"}
          </button>
        </form>

        <button
          type="button"
          onClick={onBack}
          className="mt-5 w-full text-center text-sm font-semibold text-neutral-600 hover:text-orange-600"
        >
          Change mobile number
        </button>
      </section>
    </main>
  );
}
