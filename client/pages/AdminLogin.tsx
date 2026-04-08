import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Default credentials (in a real app these would be handled server-side)
const ADMIN_CREDENTIALS = {
  id: "admin@boomsa.com",
  password: "Boomsa@2025",
};

export default function AdminLogin() {
  const [form, setForm] = useState({ id: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    if (
      form.id === ADMIN_CREDENTIALS.id &&
      form.password === ADMIN_CREDENTIALS.password
    ) {
      localStorage.setItem("boomsa_admin_auth", "true");
      navigate("/admin");
    } else {
      setError("Invalid credentials. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-[#0e0e0e]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(193,57,43,0.12) 0%, transparent 60%)",
      }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative w-full max-w-[420px] mx-6">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/b36f664cfa1d5aa144a3e1dc8bcae0747e6fb294?width=242"
            alt="BOOMSA"
            className="h-[26px] w-auto"
          />
        </div>

        {/* Card */}
        <div
          className="rounded-[24px] p-8 md:p-10"
          style={{
            background: "rgba(20,20,20,0.9)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="mb-8">
            <h1 className="text-white text-[26px] font-bold font-urbanist mb-2">
              Admin Portal
            </h1>
            <p className="text-white/40 text-[14px]">
              Sign in to manage blogs and site content.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* ID / Email field */}
            <div>
              <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">
                Admin ID / Email
              </label>
              <input
                type="text"
                value={form.id}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
                placeholder="admin@boomsa.com"
                required
                className="w-full px-5 py-3.5 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.border = "1px solid rgba(193,57,43,0.6)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)")
                }
              />
            </div>

            {/* Password field */}
            <div>
              <label className="block text-white/60 text-[12px] font-semibold tracking-wide uppercase mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••••"
                  required
                  className="w-full px-5 py-3.5 pr-12 rounded-[12px] text-white text-[14px] placeholder-white/25 outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.border = "1px solid rgba(193,57,43,0.6)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)")
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div
                className="px-4 py-3 rounded-[10px] text-[13px]"
                style={{
                  background: "rgba(193,57,43,0.15)",
                  border: "1px solid rgba(193,57,43,0.3)",
                  color: "#e25f4d",
                }}
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-[12px] text-white text-[15px] font-semibold font-urbanist transition-all duration-200 hover:opacity-90 active:scale-[0.99] disabled:opacity-60"
              style={{
                background: "linear-gradient(135deg, #e25f4d 0%, #bb1d1d 100%)",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="3"/>
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Signing in…
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <p className="text-center text-white/25 text-[12px] mt-6">
            Authorised personnel only. All access is monitored.
          </p>
        </div>

        {/* Back to site */}
        <div className="flex justify-center mt-6">
          <a
            href="/"
            className="text-white/35 text-[13px] hover:text-white/60 transition-colors flex items-center gap-1.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M5 12L12 19M5 12L12 5"/>
            </svg>
            Back to BOOMSA
          </a>
        </div>
      </div>
    </div>
  );
}
