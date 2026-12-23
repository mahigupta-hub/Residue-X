import { useState } from "react";
import farmerImage from "../assets/farmer-signup.webp";

export default function Signup({ onContinue, loading = false, error = "" }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !/^[6-9]\d{9}$/.test(mobile)) {
      return;
    }

    onContinue?.({ name: name.trim(), mobile });
  }

  return (
    <main
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-x-hidden px-4 py-8 sm:p-8 bg-cover bg-[center_40%]"
      style={{ backgroundImage: `url(${farmerImage})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Signup card */}
      <section className="relative z-10 w-full max-w-[340px] sm:max-w-md bg-white rounded-3xl p-6 sm:p-9 shadow-2xl">
        <div className="mb-8">
          <p className="text-sm font-bold tracking-widest text-orange-600 uppercase">
            ResidueX
          </p>

          <h1 className="text-3xl font-extrabold text-neutral-900 mt-3">
            Welcome!
          </h1>

          <p className="text-neutral-600 mt-2 leading-relaxed">
            Together, we care for every field.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-neutral-800 mb-2">
              Farmer's full name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              autoComplete="name"
              required
              className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-800 mb-2">
              Mobile number
            </label>

            <div className="flex rounded-xl border border-neutral-300 overflow-hidden focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100">
              <span className="px-3 py-3 bg-neutral-100 text-neutral-700 border-r border-neutral-300">
                +91
              </span>

              <input
                type="tel"
                inputMode="numeric"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="10-digit mobile number"
                autoComplete="tel-national"
                required
                className="min-w-0 flex-1 px-3 py-3  text-neutral-900 placeholder:text-neutral-400 outline-none"
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending OTP..." : "Continue"}
          </button>
        </form>

        <p className="text-xs text-center text-neutral-500 mt-6">
          Your information will be used to create your farmer profile.
        </p>
      </section>
    </main>
  );
}
