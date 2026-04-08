import { SEOHead } from "@/components/SEOHead";
import { useState, useEffect } from "react";
import BoomsaFooter from "@/components/Boomsafooter";
import { Navbar } from "@/components/Navbar";
import CTAsection from "@/components/CTAsection1";
import ContactSection from "@/components/Contactsection";
import type { CaseStudy } from "@shared/api";

// ─── Arrow icon ───────────────────────────────────────────────────────────────
function ArrowUpRight({ color = "white" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

// ─── Thumbnail Card ───────────────────────────────────────────────────────────
function ThumbCard({ image, label }: { image: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="thumb-card"
      style={{
        flex: "1 1 0",
        position: "relative",
        background: "#666",
        overflow: "hidden",
        borderRadius: 20,
        cursor: "pointer",
      }}
    >
      <div style={{
        position: "absolute",
        width: 420, height: 407, left: -305, top: -135,
        background: "#A01B0C",
        borderRadius: "50%",
        filter: "blur(108px)",
        opacity: 0.85,
        zIndex: 1,
        pointerEvents: "none",
      }} />
      <img
        src={image}
        alt={label}
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover",
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.5s ease",
        }}
      />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.05) 60%)",
        zIndex: 2,
      }} />
      <div style={{
        position: "absolute", left: 19, bottom: 18,
        color: "white", fontSize: 20,
        fontFamily: "Questrial, sans-serif", fontWeight: 400,
        lineHeight: 1.3, whiteSpace: "pre-line", zIndex: 3,
      }}>
        {label}
      </div>
    </div>
  );
}

// ─── Hero Tall Card ───────────────────────────────────────────────────────────
function HeroCard({ image, label }: { image: string; label: string }) {
  return (
    <div className="case-hero-card" style={{ position: "relative", background: "rgba(19,19,19,0.60)", overflow: "hidden", borderRadius: 43, flexShrink: 0 }}>
      <img src={image} alt={label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.05) 55%)" }} />
      <div style={{ position: "absolute", left: 24, bottom: 32, color: "white", fontSize: 24, fontFamily: "Questrial, sans-serif", fontWeight: 400 }}>
        {label}
      </div>
    </div>
  );
}

// ─── Text Panel ───────────────────────────────────────────────────────────────
function TextPanel({ item }: { item: CaseStudy }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="case-text-panel" style={{ flexShrink: 0, padding: "25px 10px", borderRadius: 40, display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
      <div style={{ fontFamily: "Questrial, sans-serif", fontSize: "clamp(48px, 6vw, 96px)", fontWeight: 400, color: "#131313", lineHeight: 1 }}>
        {item.num}
      </div>
      <div style={{ fontFamily: "Questrial, sans-serif", fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400, color: "#131313", lineHeight: 1.15, whiteSpace: "pre-line" }}>
        {item.title}
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(14px, 1.2vw, 17px)", fontWeight: 400, color: "rgba(19,19,19,0.60)", lineHeight: 1.7, maxWidth: 377 }}>
        {item.description}
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(14px, 1.2vw, 17px)", fontWeight: 400, color: "rgba(19,19,19,0.60)", lineHeight: 1.7, maxWidth: 377 }}>
        {item.description2}
      </div>
      <div style={{ alignSelf: "stretch", background: "#666", overflow: "hidden", borderRadius: 20, position: "relative" }}>
        <img src={item.bottomImage} alt={item.title} style={{ width: "100%", height: 253, objectFit: "cover", display: "block" }} />
      </div>
      {/* <button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "10px 10px 10px 28px",
          background: hovered ? "#131313" : "transparent",
          border: "1.5px solid #131313", borderRadius: 999, cursor: "pointer",
          fontFamily: "Urbanist, sans-serif", fontSize: 16, fontWeight: 600,
          color: hovered ? "white" : "#131313",
          transition: "background 0.25s, color 0.25s",
        }}
      >
        View Case Study
        <span style={{
          width: 32, height: 32, borderRadius: "50%",
          background: hovered ? "rgba(255,255,255,0.15)" : "rgba(19,19,19,0.08)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.25s",
        }}>
          <ArrowUpRight color={hovered ? "white" : "#131313"} />
        </span>
      </button> */}
    </div>
  );
}

// ─── Case Study Row ───────────────────────────────────────────────────────────
function CaseStudyRow({ item, reversed = false }: { item: CaseStudy; reversed?: boolean }) {
  const thumbStack = (
    <div className="case-thumbs">
      {item.thumbnails.map((t, i) => <ThumbCard key={i} image={t.image} label={t.label} />)}
    </div>
  );
  const heroCard = <HeroCard image={item.heroImage} label={item.heroLabel} />;
  const textPanel = <TextPanel item={item} />;

  return (
    <div className={`case-row ${reversed ? "case-row--reversed" : ""}`}>
      {reversed ? <>{textPanel}{heroCard}{thumbStack}</> : <>{thumbStack}{heroCard}{textPanel}</>}
    </div>
  );
}

// ─── Page Header ─────────────────────────────────────────────────────────────
function PageHeader() {
  return (
    <div style={{ textAlign: "center", padding: "clamp(80px, 12vw, 160px) clamp(20px, 6vw, 80px) clamp(40px, 5vw, 80px)" }}>
      <div style={{ display: "inline-block", background: "rgba(19,19,19,0.06)", border: "1px solid rgba(19,19,19,0.12)", borderRadius: 999, padding: "6px 18px", fontFamily: "Poppins, sans-serif", fontSize: 13, color: "rgba(19,19,19,0.6)", marginBottom: 20 }}>
        Our Work
      </div>
      <h1 style={{ fontFamily: "Questrial, sans-serif", fontSize: "clamp(36px, 5.5vw, 80px)", fontWeight: 400, color: "#131313", margin: "0 0 20px", lineHeight: 1.1 }}>
        Case Studies
      </h1>
      <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(14px, 1.4vw, 18px)", color: "rgba(19,19,19,0.55)", maxWidth: 540, margin: "0 auto", lineHeight: 1.75 }}>
        Real results for real brands. See how we've driven growth across industries through paid, organic, and full-funnel strategy.
      </p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function CaseStudiesPage() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/case-studies?status=published")
      .then((r) => r.json())
      .then((data) => setCaseStudies(data.caseStudies ?? []))
      .catch(() => setCaseStudies([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SEOHead
        title="Case Studies – Boomsaventures | Real Results for Real Brands"
        description="Explore Boomsaventures case studies and see measurable results delivered for brands across paid ads, organic growth and influencer marketing."
        canonical="https://boomsaventures.com/case-studies"
        keywords="marketing case studies, campaign results, client success, paid ads results, organic growth"
      />
      <div style={{ background: "white", minHeight: "100vh" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Questrial&family=Urbanist:wght@600&display=swap');
          *, *::before, *::after { box-sizing: border-box; }
          .case-row { display: flex; flex-direction: row; align-items: stretch; gap: 22px; width: 100%; max-width: 1280px; margin: 0 auto; }
          .case-thumbs { width: 392px; flex-shrink: 0; display: flex; flex-direction: column; gap: 20px; overflow: hidden; }
          .thumb-card { min-height: 220px; }
          .case-hero-card { width: 422px; flex-shrink: 0; align-self: stretch; min-height: 500px; }
          .case-text-panel { width: 422px; flex-shrink: 0; }
          @media (max-width: 1280px) {
            .case-row { gap: 16px; }
            .case-thumbs { width: 28%; }
            .case-hero-card { width: 34%; min-height: 440px; }
            .case-text-panel { width: 34%; }
          }
          @media (max-width: 960px) {
            .case-row, .case-row.case-row--reversed { flex-direction: column !important; gap: 20px; }
            .case-thumbs, .case-hero-card, .case-text-panel { width: 100% !important; flex-shrink: 1 !important; }
            .case-row > .case-text-panel { order: 1; }
            .case-row > .case-hero-card  { order: 2; }
            .case-row > .case-thumbs     { order: 3; }
            .case-thumbs { flex-direction: row !important; height: 200px !important; overflow: hidden !important; gap: 12px !important; }
            .case-hero-card { width: 100% !important; min-height: 380px !important; height: 380px !important; border-radius: 28px !important; }
            .case-text-panel { padding: 10px 0 !important; }
          }
          @media (max-width: 640px) {
            .case-thumbs { flex-direction: column !important; height: auto !important; gap: 12px !important; }
            .thumb-card { min-height: 160px !important; }
            .case-hero-card { min-height: 280px !important; height: 280px !important; border-radius: 22px !important; }
          }
          @media (max-width: 400px) {
            .case-hero-card { min-height: 220px !important; height: 220px !important; border-radius: 16px !important; }
            .thumb-card { min-height: 130px !important; border-radius: 14px !important; }
          }
        `}</style>

        <Navbar />
        <PageHeader />

        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 20px", fontFamily: "Poppins, sans-serif", color: "rgba(19,19,19,0.4)", fontSize: 16 }}>
            Loading case studies…
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(48px, 8vw, 100px)", padding: "0 clamp(16px, 5vw, 80px) clamp(80px, 10vw, 140px)" }}>
            {caseStudies.map((item, index) => (
              <CaseStudyRow key={item.id} item={item} reversed={index % 2 === 1} />
            ))}
          </div>
        )}

        <ContactSection />
        <CTAsection />
        <BoomsaFooter />
      </div>
    </>
  );
}
