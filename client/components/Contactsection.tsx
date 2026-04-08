"use client";
import { useState } from "react";

const GOOGLE_SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbyRJeNcmF6lbbczq9_CpK7Pi9pSr5Pqqmp2lDoDlLPy1FuUeLODYphXKELVx1oDOD3EwA/exec";

const OWNER_EMAIL = "hey@boomsaventures.com";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700&display=swap";

const STYLES = `
@import url('${FONT_URL}');

.cs-section * { box-sizing: border-box; margin: 0; padding: 0; }
.cs-section {
  font-family: 'Urbanist', sans-serif;
  background: #fff;
  width: 100%;
  padding: 40px 20px;
}
.cs-card {
  width: 100%;
  border-radius: 41px;
  border: 1px solid #D9D9D9;
  padding: 48px 40px 40px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.cs-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.cs-heading {
  text-align: center;
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 600;
  color: #131313;
  line-height: 1.1;
  text-transform: capitalize;
}
.cs-heading span { color: #D1212B; }
.cs-subtext {
  text-align: center;
  font-size: clamp(14px, 1.6vw, 20px);
  font-weight: 400;
  color: rgba(19,19,19,0.80);
  max-width: 760px;
}
.cs-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 40px;
}
.cs-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 4px 0;
  background: none;
  border: none;
}
.cs-pill-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f4f4f4;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.cs-pill-label {
  font-size: clamp(15px, 1.6vw, 20px);
  font-weight: 500;
  color: rgba(19,19,19,0.80);
}
.cs-pill.active .cs-pill-label { color: #D1212B; }
.cs-pill.active .cs-pill-icon  { background: #fdeaea; }

.cs-form-card {
  background: #fff;
  border-radius: 30px;
  border: 1px solid #D9DBE9;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;
  width: 100%;
}
.cs-form-title { font-size: 24px; font-weight: 700; color: #131313; text-align: center; }
.cs-form-sub   { font-size: 14px; font-weight: 400; color: #64748B; text-align: center; margin-top: 4px; }

.cs-fields { width: 100%; display: flex; flex-direction: column; gap: 12px; }
.cs-row   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; width: 100%; }
.cs-row-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; width: 100%; }

.cs-field {
  border: 0.88px solid #D9D9D9;
  border-radius: 17px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  transition: border-color 0.2s;
  width: 100%;
}
.cs-field:focus-within { border-color: #D1212B; }
.cs-field-inner {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.cs-field-label { font-size: 12px; font-weight: 500; color: #D1212B; }
.cs-field input,
.cs-field textarea,
.cs-field select {
  border: none;
  outline: none;
  font-size: 15px;
  font-weight: 500;
  color: rgba(0,0,0,0.60);
  font-family: inherit;
  background: transparent;
  width: 100%;
  resize: none;
  appearance: none;
  -webkit-appearance: none;
}
.cs-field input::placeholder,
.cs-field textarea::placeholder { color: rgba(0,0,0,0.30); }
.cs-field select option { color: #131313; }
.cs-field-icon { flex-shrink: 0; }

.cs-phone-wrap { display: flex; align-items: center; gap: 6px; }
.cs-phone-prefix { font-size: 15px; font-weight: 400; color: #131313; white-space: nowrap; }
.cs-phone-divider { width: 1px; height: 16px; background: rgba(0,0,0,0.20); flex-shrink: 0; }

.cs-field-textarea { align-items: flex-start; padding-bottom: 52px; }
.cs-field-textarea textarea { min-height: 80px; }

.cs-select-wrap { position: relative; width: 100%; }
.cs-select-arrow { position: absolute; right: 0; top: 50%; transform: translateY(-50%); pointer-events: none; }

.cs-error {
  color: #D1212B;
  font-size: 13px;
  text-align: center;
  margin-top: -16px;
}

.cs-btn {
  width: 100%;
  height: 56px;
  border: none;
  border-radius: 20px;
  background: linear-gradient(270deg, #D1212B 57%, #E55700 100%);
  color: #fff;
  font-size: 17px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  letter-spacing: 0.02em;
  transition: opacity 0.2s, transform 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.cs-btn:hover   { opacity: 0.91; transform: translateY(-1px); }
.cs-btn:active  { opacity: 1; transform: translateY(0); }
.cs-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.cs-footer-note {
  text-align: center;
  font-size: 13px;
  color: rgba(19,19,19,0.45);
  font-weight: 400;
}

@keyframes cs-fade { from{opacity:0} to{opacity:1} }
@keyframes cs-pop  { from{opacity:0;transform:scale(0.88) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }
@keyframes cs-spin { to{transform:rotate(360deg)} }

.cs-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.48);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  animation: cs-fade 0.22s ease forwards;
}
.cs-popup {
  background: #fff;
  border-radius: 32px;
  padding: 52px 44px 44px;
  max-width: 460px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  text-align: center;
  position: relative;
  animation: cs-pop 0.35s cubic-bezier(0.22,1,0.36,1) forwards;
}
.cs-popup-x {
  position: absolute;
  top: 16px; right: 18px;
  background: none; border: none;
  font-size: 20px; cursor: pointer;
  color: rgba(19,19,19,0.35);
  transition: color 0.15s;
  line-height: 1;
}
.cs-popup-x:hover { color: #D1212B; }
.cs-popup-icon {
  width: 76px; height: 76px;
  border-radius: 50%;
  background: #fdeaea;
  display: flex; align-items: center; justify-content: center;
}
.cs-popup-title { font-size: 28px; font-weight: 700; color: #131313; line-height: 1.15; }
.cs-popup-title span { color: #D1212B; }
.cs-popup-body { font-size: 15px; color: rgba(19,19,19,0.60); line-height: 1.65; max-width: 340px; }
.cs-popup-btn {
  margin-top: 8px;
  width: 100%; height: 50px;
  border: none; border-radius: 16px;
  background: linear-gradient(270deg, #D1212B 57%, #E55700 100%);
  color: #fff; font-size: 16px; font-weight: 600;
  font-family: inherit; cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
}
.cs-popup-btn:hover { opacity: 0.9; transform: translateY(-1px); }

@media (max-width: 900px) {
  .cs-section   { padding: 40px 24px; }
  .cs-card      { padding: 36px 24px 32px; border-radius: 32px; }
  .cs-form-card { padding: 32px 24px; }
  .cs-row       { grid-template-columns: 1fr 1fr; }
  .cs-row-2     { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .cs-section   { padding: 28px 16px; }
  .cs-card      { padding: 28px 16px 24px; border-radius: 24px; gap: 20px; }
  .cs-form-card { padding: 24px 16px; border-radius: 20px; gap: 24px; }
  .cs-row       { grid-template-columns: 1fr; }
  .cs-row-2     { grid-template-columns: 1fr; }
  .cs-btn       { border-radius: 14px; height: 50px; font-size: 16px; }
  .cs-popup     { padding: 40px 24px 32px; border-radius: 24px; }
  .cs-popup-title { font-size: 22px; }
}
`;

/* ── SVG Icons ── */
const Ic = {
  User:    () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="7" r="4" stroke="#D1212B" strokeWidth="1.4"/><path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="#D1212B" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Mail:    () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="5" width="16" height="11" rx="2" stroke="#D1212B" strokeWidth="1.3"/><path d="M2 7l8 5 8-5" stroke="#D1212B" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Phone:   () => <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="4" y="1" width="10" height="16" rx="2" stroke="#D1212B" strokeWidth="1.3"/><circle cx="9" cy="14" r="0.8" fill="#D1212B"/></svg>,
  Brand:   () => <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.4"/><path d="M6 9h6M9 6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Q:       () => <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4"/><path d="M9 10V9c1.5 0 2.5-1 2.5-2S10.5 5 9 5 6.5 6 6.5 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="9" cy="13" r="0.8" fill="currentColor"/></svg>,
  Support: () => <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4"/><path d="M5 12c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="9" cy="8" r="1.5" fill="currentColor"/></svg>,
  Link:    () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M8.5 11.5a4 4 0 005.657 0l2-2a4 4 0 00-5.657-5.657l-1 1" stroke="#D1212B" strokeWidth="1.4" strokeLinecap="round"/><path d="M11.5 8.5a4 4 0 00-5.657 0l-2 2a4 4 0 005.657 5.657l1-1" stroke="#D1212B" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Map:     () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2C7.239 2 5 4.239 5 7c0 4.5 5 11 5 11s5-6.5 5-11c0-2.761-2.239-5-5-5z" stroke="#D1212B" strokeWidth="1.3"/><circle cx="10" cy="7" r="2" stroke="#D1212B" strokeWidth="1.3"/></svg>,
  Service: () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="3" width="16" height="14" rx="2.5" stroke="#D1212B" strokeWidth="1.3"/><path d="M6 8h8M6 12h5" stroke="#D1212B" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Chevron: () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="#D1212B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Arrow:   () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 10h12M11 5l5 5-5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Check:   () => <svg width="38" height="38" viewBox="0 0 38 38" fill="none"><path d="M9 20l7 7 13-14" stroke="#D1212B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Spinner: () => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{ animation: "cs-spin 0.8s linear infinite" }}>
      <circle cx="11" cy="11" r="9" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5"/>
      <path d="M11 2a9 9 0 019 9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
};

const PILLS = [
  { label: "Brand Enquiries",   Icon: Ic.Brand   },
  { label: "General Questions", Icon: Ic.Q       },
  { label: "Customer Support",  Icon: Ic.Support },
];

const SERVICES = [
  "Web Development","Organic SEO","Paid Search","Creative & Design",
  "Social Media Management","Influencer Marketing","Programmatic Advertising",
  "Not sure — let's talk",
];

/* ── Thank You Popup ── */
function ThankYouPopup({ name, onClose }: { name: string; onClose: () => void }) {
  return (
    <div className="cs-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cs-popup">
        <button className="cs-popup-x" onClick={onClose} aria-label="Close">✕</button>
        <div className="cs-popup-icon"><Ic.Check /></div>
        <p className="cs-popup-title">Thanks for <span>Submitting!</span></p>
        <p className="cs-popup-body">
          Hey {name || "there"} 👋 We've received your message and will get back to you within <strong>24 hours</strong>. Keep an eye on your inbox!
        </p>
        <button className="cs-popup-btn" onClick={onClose}>Back to Home</button>
      </div>
    </div>
  );
}

/* ── Main Component ── */
export default function ContactSection() {
  const [active,    setActive]    = useState(0);
  const [loading,   setLoading]   = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [error,     setError]     = useState("");
  const [submitted, setSubmitted] = useState({ name: "" });

  const [form, setForm] = useState({
    brand: "", website: "", name: "", email: "",
    phone: "", country: "", service: "", message: "",
  });

  const set = (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  // ── Submit via GET query params ───────────────────────────────────────────
  // WHY GET instead of POST?
  // Apps Script deployed as a web app only accepts simple requests without
  // a CORS preflight. POST with Content-Type: application/json triggers a
  // preflight which Google blocks. A GET request with query params bypasses
  // this entirely — no preflight, no CORS issue, data arrives every time.
  const submitToSheets = (payload: Record<string, string>) => {
    const params = new URLSearchParams(payload).toString();
    const url = `${GOOGLE_SHEET_WEBHOOK}?${params}`;

    // Use an Image tag trick — zero CORS restrictions, works in every browser
    const img = new Image();
    img.src = url;
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.brand || !form.country) {
      setError("Please fill in all required fields marked with *");
      return;
    }
    setError("");
    setLoading(true);

    const pillLabel = PILLS[active]?.label ?? "Brand Enquiries";

    const payload: Record<string, string> = {
      name:    form.name,
      email:   form.email,
      phone:   `+91 ${form.phone}`,
      brand:   form.brand,
      website: form.website  || "Not provided",
      country: form.country,
      service: form.service  || "Not specified",
      message: form.message  || "No message provided",
      type:    pillLabel,
    };

    submitToSheets(payload);

    // Give the request a moment to fire before resetting state
    await new Promise((r) => setTimeout(r, 800));

    setSubmitted({ name: form.name });
    setForm({ brand: "", website: "", name: "", email: "", phone: "", country: "", service: "", message: "" });
    setLoading(false);
    setShowPopup(true);
  };

  return (
    <>
      <style>{STYLES}</style>

      {showPopup && <ThankYouPopup name={submitted.name} onClose={() => setShowPopup(false)} />}

      <section className="cs-section" id="form">
        <div className="cs-card">

          {/* Header */}
          <div className="cs-header">
            <h2 className="cs-heading">Start the <span>Conversation</span></h2>
            <p className="cs-subtext">Tell us what you're building. We'll tell you exactly how we can help.</p>
            <div className="cs-pills">
              {PILLS.map(({ label, Icon }, i) => (
                <button key={label} className={`cs-pill${active === i ? " active" : ""}`} onClick={() => setActive(i)}>
                  <span className="cs-pill-icon"><Icon /></span>
                  <span className="cs-pill-label">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form card */}
          <div className="cs-form-card">
            <div>
              <p className="cs-form-title">Send us a message</p>
              <p className="cs-form-sub">We reply within 24 hours, Guaranteed</p>
            </div>

            <div className="cs-fields">

              {/* Row 1 — Brand + Website */}
              <div className="cs-row-2">
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Brand / Business Name*</label>
                    <input type="text" placeholder="Acme Corp" value={form.brand} onChange={set("brand")} />
                  </div>
                  <span className="cs-field-icon"><Ic.Brand /></span>
                </div>
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Website URL (optional)</label>
                    <input type="url" placeholder="https://yoursite.com" value={form.website} onChange={set("website")} />
                  </div>
                  <span className="cs-field-icon"><Ic.Link /></span>
                </div>
              </div>

              {/* Row 2 — Name + Email + Phone */}
              <div className="cs-row">
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Your Name*</label>
                    <input type="text" placeholder="Jennifer Maddy" value={form.name} onChange={set("name")} />
                  </div>
                  <span className="cs-field-icon"><Ic.User /></span>
                </div>
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Email Address*</label>
                    <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
                  </div>
                  <span className="cs-field-icon"><Ic.Mail /></span>
                </div>
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Phone Number*</label>
                    <div className="cs-phone-wrap">
                      <span className="cs-phone-prefix">+91</span>
                      <span className="cs-phone-divider" />
                      <input type="tel" placeholder="9021-3424-20" value={form.phone} onChange={set("phone")} />
                    </div>
                  </div>
                  <span className="cs-field-icon"><Ic.Phone /></span>
                </div>
              </div>

              {/* Row 3 — Country + Service */}
              <div className="cs-row-2">
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Country / Market*</label>
                    <input type="text" placeholder="e.g. India, UAE, UK" value={form.country} onChange={set("country")} />
                  </div>
                  <span className="cs-field-icon"><Ic.Map /></span>
                </div>
                <div className="cs-field">
                  <div className="cs-field-inner">
                    <label className="cs-field-label">Service You're Interested In</label>
                    <div className="cs-select-wrap">
                      <select value={form.service} onChange={set("service")}>
                        <option value="">Select a service…</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <span className="cs-select-arrow"><Ic.Chevron /></span>
                    </div>
                  </div>
                  <span className="cs-field-icon"><Ic.Service /></span>
                </div>
              </div>

              {/* Message */}
              <div className="cs-field cs-field-textarea">
                <div className="cs-field-inner">
                  <label className="cs-field-label">Tell us about your goal</label>
                  <textarea rows={3} placeholder="Tell us about your campaign or goals…" value={form.message} onChange={set("message")} />
                </div>
              </div>
            </div>

            {error && <p className="cs-error">{error}</p>}

            <button className="cs-btn" onClick={handleSubmit} disabled={loading}>
              {loading
                ? <><Ic.Spinner /> Sending…</>
                : <>Send Your Message <Ic.Arrow /></>
              }
            </button>

            <p className="cs-footer-note">
              No long contracts. No fluff. Just honest marketing that works.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}