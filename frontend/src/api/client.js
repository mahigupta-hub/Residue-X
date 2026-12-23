const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status}: ${text}`);
  }
  return res.json();
}

export const api = {
  health: () => request("/health"),
  getProviders: () => request("/providers"),
  createCase: (data) =>
    request("/cases", { method: "POST", body: JSON.stringify(data) }),
  getCase: (id) => request(`/cases/${id}`),
  updateCase: (id, data) =>
    request(`/cases/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  confirmCase: (id) => request(`/cases/${id}/confirm`, { method: "POST" }),
  getOptions: (id) => request(`/cases/${id}/options`),
  draftEnquiry: (id, providerId) =>
    request(`/cases/${id}/enquiry/draft`, {
      method: "POST",
      body: JSON.stringify({ provider_ids: [providerId] }),
    }),
  approveEnquiry: (id, providerId) =>
    request(`/cases/${id}/enquiry/approve`, {
      method: "POST",
      body: JSON.stringify({ provider_ids: [providerId], approved: true }),
    }),
  sendOtp: (mobile) =>
    request("/auth/send-otp", {
      method: "POST",
      body: JSON.stringify({ mobile }),
    }),

  verifyOtp: (mobile, otp) =>
    request("/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({ mobile, otp }),
    }),
  createFarmer: (name, mobile) =>
    request("/farmers", {
      method: "POST",
      body: JSON.stringify({ name, mobile }),
    }),
};
