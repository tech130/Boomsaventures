"use client";
import { useRef, useEffect, useState } from "react";

/* ══════════════════════════════════════════════════════════════
   TILT HOOK
══════════════════════════════════════════════════════════════ */
function useTilt(ref: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      el.style.transform = `perspective(1200px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg) scale(1.02)`;
    };
    const onLeave = () => {
      el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);
}

/* ══════════════════════════════════════════════════════════════
   CARD
══════════════════════════════════════════════════════════════ */
function Card({
  dark, label, title, description, tags, stats, number, href,
}: {
  dark: boolean;
  label: string;
  title: React.ReactNode;
  description: string;
  tags: string[];
  stats: { value: string; label: string }[];
  number: string;
  href: string;
}) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  useTilt(cardRef);

  const fg      = dark ? "white"                  : "#131313";
  const fgMuted = dark ? "rgba(255,255,255,0.60)" : "rgba(19,19,19,0.60)";
  const tagBg   = dark ? "rgba(255,255,255,0.07)" : "rgba(19,19,19,0.05)";
  const divider = dark ? "rgba(255,255,255,0.12)" : "rgba(19,19,19,0.10)";

  return (
    <a
      href={href}
      style={{ textDecoration: "none", color: "inherit", flex: "1 1 0", minWidth: 0, display: "block" }}
    >
      <div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="tfs-card"
        style={{
          height: "100%",
          position: "relative",
          borderRadius: "40px",
          background: dark ? "#131313" : "#ffffff",
          border: "1px solid rgba(31,31,31,0.20)",
          padding: "clamp(24px,3vw,36px) clamp(24px,3.5vw,48px) clamp(28px,3vw,40px)",
          overflow: "hidden",
          transition: "transform 0.55s cubic-bezier(0.23,1,0.32,1), box-shadow 0.55s ease",
          boxShadow: hovered
            ? dark
              ? "0 32px 80px rgba(209,33,43,0.25), 0 8px 24px rgba(0,0,0,0.4)"
              : "0 32px 80px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.06)"
            : "0 4px 24px rgba(0,0,0,0.06)",
          cursor: "pointer",
          boxSizing: "border-box",
        }}
      >
        {dark && (
          <>
            <div style={{ position: "absolute", width: 700, height: 700, right: -200, top: -200, borderRadius: "50%", background: "#D1212B", filter: "blur(180px)", opacity: 0.18, pointerEvents: "none", zIndex: 1 }} />
            <div style={{ position: "absolute", width: 500, height: 500, right: -100, bottom: -200, borderRadius: "50%", background: "#D16421", filter: "blur(160px)", opacity: hovered ? 0.22 : 0.12, pointerEvents: "none", transition: "opacity 0.5s", zIndex: 1 }} />
          </>
        )}
        <div style={{ position: "absolute", right: -10, bottom: -20, fontSize: "clamp(100px,15vw,220px)", fontFamily: "Poppins, sans-serif", fontWeight: 400, color: dark ? "white" : "#131313", opacity: 0.04, lineHeight: 1, pointerEvents: "none", userSelect: "none", zIndex: 1 }}>
          {number}
        </div>

        <div style={{ position: "relative", zIndex: 3, display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* label badge */}
          <div style={{ display: "inline-flex", alignSelf: "flex-start", padding: "6px 14px", background: tagBg, borderRadius: "8px" }}>
            <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(13px,1.2vw,15px)", color: fg }}>{label}</span>
          </div>

          {/* title */}
          <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(36px,5vw,52px)", fontWeight: 400, lineHeight: 1.1, color: fg }}>
            {title}
          </div>

          {/* description */}
          <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(15px,1.3vw,17px)", fontWeight: 400, lineHeight: 1.7, color: fgMuted, margin: 0 }}>
            {description}
          </p>

          {/* tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingBottom: "22px", borderBottom: `1.5px solid ${divider}` }}>
            {tags.map((t) => (
              <span key={t} style={{ padding: "6px 12px", background: tagBg, borderRadius: "8px", fontFamily: "Poppins, sans-serif", fontSize: "clamp(12px,1vw,14px)", color: fg }}>
                {t}
              </span>
            ))}
          </div>

          {/* stats */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(20px,4vw,40px)", alignItems: "flex-start" }}>
            {stats.map((s) => (
              <div key={s.label + s.value} style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(26px,3vw,40px)", fontWeight: 400, color: fg, lineHeight: 1.2 }}>
                  {s.value}
                </span>
                <span style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(13px,1.1vw,16px)", color: fgMuted }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}

/* ══════════════════════════════════════════════════════════════
   SWIPE CTA
══════════════════════════════════════════════════════════════ */
function SwipeCTA({
  leftHref,
  rightHref,
  leftLabel  = "Drag Left to Paid Ads",
  rightLabel = "Drag Right to Organic Ads",
  centerImage,
}: {
  leftHref: string;
  rightHref: string;
  leftLabel?: string;
  rightLabel?: string;
  centerImage: string;
}) {
  const KNOB_SIZE = 56;
  const THRESHOLD = 160;

  const trackRef  = useRef<HTMLDivElement>(null);
  const [trackW, setTrackW] = useState(660);
  const [dragX, setDragX]   = useState(0);
  const [dragging, setDragging] = useState(false);
  const [committed, setCommitted] = useState<"left"|"right"|null>(null);
  const startX = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const obs = new ResizeObserver(() => setTrackW(el.offsetWidth));
    obs.observe(el);
    setTrackW(el.offsetWidth);
    return () => obs.disconnect();
  }, []);

  const halfTrack = (trackW - KNOB_SIZE) / 2;
  const clampedX  = Math.max(-halfTrack, Math.min(halfTrack, dragX));
  const progress  = halfTrack > 0 ? clampedX / halfTrack : 0;

  const leftOpacity  = dragX < 0 ? Math.min(1, Math.abs(dragX) / THRESHOLD) : 0.30;
  const rightOpacity = dragX > 0 ? Math.min(1, dragX / THRESHOLD)           : 0.30;

  function onPointerDown(e: React.PointerEvent) {
    if (committed) return;
    setDragging(true);
    startX.current = e.clientX - dragX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    setDragX(e.clientX - startX.current);
  }
  function onPointerUp() {
    if (!dragging) return;
    setDragging(false);
    if (clampedX <= -THRESHOLD) {
      setCommitted("left");
      setTimeout(() => { window.location.href = leftHref; }, 400);
    } else if (clampedX >= THRESHOLD) {
      setCommitted("right");
      setTimeout(() => { window.location.href = rightHref; }, 400);
    } else {
      setDragX(0);
    }
  }

  const fillOpacity = Math.abs(progress) * 0.92;
  const fillBg = progress < 0
    ? "linear-gradient(to right, #D1212B, #E55700)"
    : "linear-gradient(to left, #D1212B, #E55700)";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, userSelect: "none", width: "100%", maxWidth: 760 }}>
      <div
        ref={trackRef}
        style={{
          position: "relative",
          width: "100%",
          height: KNOB_SIZE + 16,
          borderRadius: 999,
          background: "#131313",
          boxShadow: "0 4px 28px rgba(0,0,0,0.20)",
          overflow: "hidden",
        }}
      >
        {/* fill layer */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: 999,
          background: fillBg,
          opacity: fillOpacity,
          transition: dragging ? "none" : "opacity 0.35s",
          pointerEvents: "none",
        }} />

        {/* left label */}
        <span style={{
          position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)",
          fontFamily: "Urbanist, sans-serif", fontSize: "clamp(13px,1.4vw,20px)", fontWeight: 600,
          color: "white", opacity: leftOpacity,
          transition: dragging ? "none" : "opacity 0.4s",
          pointerEvents: "none", whiteSpace: "nowrap",
        }}>
          ← {leftLabel}
        </span>

        {/* right label */}
        <span style={{
          position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)",
          fontFamily: "Urbanist, sans-serif", fontSize: "clamp(13px,1.4vw,20px)", fontWeight: 600,
          color: "white", opacity: rightOpacity,
          transition: dragging ? "none" : "opacity 0.4s",
          pointerEvents: "none", whiteSpace: "nowrap",
        }}>
          {rightLabel} →
        </span>

        {/* knob */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            position: "absolute",
            top: "50%", left: "50%",
            width: KNOB_SIZE, height: KNOB_SIZE,
            borderRadius: "50%",
            background: "white",
            boxShadow: "0 4px 20px rgba(0,0,0,0.28)",
            cursor: dragging ? "grabbing" : "grab",
            transform: `translate(calc(-50% + ${clampedX}px), -50%)`,
            transition: dragging ? "none" : "transform 0.42s cubic-bezier(0.23,1,0.32,1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            overflow: "hidden",
            touchAction: "none",
            zIndex: 10,
            flexShrink: 0,
          }}
        >
          <img
            src={centerImage} alt=""
            draggable={false}
            style={{ width: "68%", height: "68%", objectFit: "contain", pointerEvents: "none" }}
          />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   SECTION
══════════════════════════════════════════════════════════════ */
interface TwoForcesSectionProps {
  paidHref?: string;
  organicHref?: string;
  ctaImage?: string;
}

export function TwoForcesSection({
  paidHref    = "/paid-ads",
  organicHref = "/organic-ads",
  ctaImage    = "/b-logo1.svg",
}: TwoForcesSectionProps) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Questrial&family=Poppins:wght@400;700&family=Urbanist:wght@600;700&display=swap');

        .tfs-section * { box-sizing: border-box; }

        /* ── cards grid ── */
        .tfs-cards {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: stretch;
        }

        /* ── tablet: still side by side but tighter ── */
        @media (max-width: 1023px) {
          .tfs-cards { gap: 14px; }
          .tfs-card  { border-radius: 32px !important; }
        }

        /* ── mobile: full-width stacked cards ── */
        @media (max-width: 767px) {
          .tfs-section-inner {
            padding: 40px 16px 60px !important;
          }
          .tfs-cards {
            grid-template-columns: 1fr !important;
            gap: 16px;
          }
          .tfs-card {
            border-radius: 28px !important;
            width: 100% !important;
            min-width: 0 !important;
          }
        }

        /* ── small mobile ── */
        @media (max-width: 400px) {
          .tfs-section-inner { padding: 28px 12px 48px !important; }
          .tfs-card          { border-radius: 22px !important; }
        }
      `}</style>

      <section
        className="tfs-section"
        style={{ width: "100%", background: "white", position: "relative", overflow: "hidden" }}
      >
        <div
          className="tfs-section-inner"
          style={{
            width: "100%",
            maxWidth: 1400,
            margin: "0 auto",
            paddingTop: "clamp(40px,6vw,80px)",
            paddingBottom: "clamp(60px,8vw,120px)",
            paddingLeft: "clamp(16px,5vw,60px)",
            paddingRight: "clamp(16px,5vw,60px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "clamp(32px,4vw,56px)",
          }}
        >
          {/* Heading */}
          <h2 style={{
            fontFamily: "Questrial, sans-serif",
            fontSize: "clamp(28px,5.5vw,72px)",
            fontWeight: 400,
            color: "#131313",
            margin: 0,
            textAlign: "center",
            lineHeight: 1.15,
          }}>
            Two Forces.&nbsp;&nbsp;&nbsp;One Brand.
          </h2>

          {/* Cards — each navigates to its respective page */}
          <div className="tfs-cards">
            <Card
              dark={false}
              label="Paid Media"
              number="01"
              href={paidHref}
              title={<>Performance<br />Services</>}
              description="From Google Search to Meta to programmatic display
We build and manage paid campaigns that hit the right people at the right moment. Every rupee tracked. Every click intentional."
              tags={["Paid Search (Google & Bing)", "Paid Social (Meta, LinkedIn, X)", "Programmatic Advertising", "Campaign setup", "Management & Reporting"]}
              stats={[
                { value: "-38%", label: "Cost Per Lead" },
                { value: "2.1x", label: "Conv. Rate"    },
                { value: "4.8",  label: "Avg. ROAS"     },
              ]}
            />
            <Card
              dark={true}
              label="Organic Growth"
              number="02"
              href={organicHref}
              title={<>Creative &<br />Growth Services</>}
              description="Sustainable visibility built through search engine optimisation, content strategy, and platform growth. 
We make your brand the one people find and keep coming back to."
              tags={["On-page & off-page SEO", "Keyword strategy & content", "Local & national SEO", "Monthly performance tracking"]}
              stats={[
                { value: "6mo",  label: "To First Peak"  },
                { value: "3.2x", label: "Traffic Growth"  },
                { value: "+91%", label: "Organic Reach"   },
              ]}
            />
          </div>

          {/* Swipe CTA */}
          <SwipeCTA
            leftHref={paidHref}
            rightHref={organicHref}
            leftLabel="Left to Paid Media"
            rightLabel="Right to Organic Growth"
            centerImage={ctaImage}
          />
        </div>
      </section>
    </>
  );
}