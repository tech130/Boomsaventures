import { useState, useEffect } from "react";

const KEY = "boomsa_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  const grant = (granted: boolean) => {
    localStorage.setItem(KEY, granted ? "accepted" : "declined");
    setVisible(false);
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("consent", "update", {
        analytics_storage: granted ? "granted" : "denied",
        ad_storage: granted ? "granted" : "denied",
      });
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 99999,
        background: "#1a1a1a", borderTop: "1px solid rgba(255,255,255,0.1)",
        padding: "16px 24px", display: "flex", alignItems: "center",
        justifyContent: "space-between", gap: "16px", flexWrap: "wrap",
        fontFamily: "'Urbanist','Poppins',sans-serif",
      }}
    >
      <p style={{ color: "#ccc", fontSize: "13px", margin: 0, flex: 1, minWidth: "200px", lineHeight: 1.6 }}>
        We use cookies to analyse traffic and improve your experience.{" "}
        <a href="/privacy-policy" style={{ color: "#f97316" }}>Privacy Policy</a>
      </p>
      <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
        <button
          onClick={() => grant(false)}
          aria-label="Decline cookies"
          style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.25)", color: "#999", padding: "7px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontFamily: "inherit" }}
        >Decline</button>
        <button
          onClick={() => grant(true)}
          aria-label="Accept all cookies"
          style={{ background: "#f97316", border: "none", color: "#fff", padding: "7px 20px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: 600, fontFamily: "inherit" }}
        >Accept All</button>
      </div>
    </div>
  );
}
