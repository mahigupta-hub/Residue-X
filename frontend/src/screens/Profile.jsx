import { useState } from "react";

export default function Profile({ farmer, onBack, onSave }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(farmer?.name || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSave(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await onSave(name.trim());
      setEditing(false);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message || "Could not update profile.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-ground px-5 py-8 text-ink">
      <div className="mx-auto max-w-2xl">
        <button
          onClick={onBack}
          className="mb-6 rounded-xl border border-line px-4 py-2 font-semibold"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-extrabold">My Profile</h1>

        <p className="mt-2 text-muted">
          Manage your registered farmer account details.
        </p>

        <section className="card mt-7 p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-field-tint text-3xl">
              👨‍🌾
            </div>

            <div>
              <h2 className="text-xl font-bold">{farmer?.name || "Farmer"}</h2>
              <p className="text-sm text-muted">ResidueX Farmer</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="mt-7 space-y-5">
            <div className="border-b border-line pb-4">
              <label className="text-sm text-muted">Full Name</label>

              {editing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-line bg-ground px-4 py-3 text-ink outline-none focus:border-field"
                  placeholder="Enter your full name"
                  required
                />
              ) : (
                <p className="mt-1 font-semibold">
                  {farmer?.name || "Not available"}
                </p>
              )}
            </div>

            <div className="border-b border-line pb-4">
              <p className="text-sm text-muted">Mobile Number</p>
              <p className="mt-1 font-semibold">
                +91 {farmer?.mobile || "Not available"}
              </p>
              <p className="mt-1 text-xs text-muted">
                Your verified mobile number cannot be edited here.
              </p>
            </div>

            <div>
              <p className="text-sm text-muted">Account Status</p>
              <p className="mt-1 font-semibold text-green-600">
                ✓ Mobile verified
              </p>
            </div>

            {message && (
              <p className="rounded-xl bg-field-tint p-3 font-semibold text-ink">
                {message}
              </p>
            )}

            {error && (
              <p className="rounded-xl border border-cost p-3 font-semibold text-cost">
                {error}
              </p>
            )}

            {editing ? (
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-xl bg-field px-4 py-3 font-bold text-white disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setName(farmer?.name || "");
                    setEditing(false);
                    setError("");
                    setMessage("");
                  }}
                  className="flex-1 rounded-xl border border-line px-4 py-3 font-bold"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setName(farmer?.name || "");
                  setEditing(true);
                  setMessage("");
                  setError("");
                }}
                className="w-full rounded-xl bg-field px-4 py-3 font-bold text-white"
              >
                Edit Profile
              </button>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}
