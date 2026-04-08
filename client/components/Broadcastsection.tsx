import React, { useEffect, useRef, useState } from "react";

const BroadcastSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const animKeyRef = useRef(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animKeyRef.current += 1;
            setAnimKey(animKeyRef.current);
            setTriggered(true);
          } else {
            setTriggered(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const BASE = 0.7;

  return (
    <>
      <style>{`
        @keyframes bc-rulerSlideDown {
          0%   { transform: translateY(-100%); opacity: 0; }
          100% { transform: translateY(0);     opacity: 0.4; }
        }
        @keyframes bc-rulerSlideDownMirror {
          0%   { transform: scaleX(-1) translateY(-100%); opacity: 0; }
          100% { transform: scaleX(-1) translateY(0);     opacity: 0.4; }
        }
        @keyframes bc-imageFromTop {
          0%   { opacity: 0; transform: translateY(-80px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bc-riseUp {
          0%   { transform: translateY(60px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }
        @keyframes bc-slideFromLeft {
          0%   { transform: translateX(-80px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }
        @keyframes bc-slideFromRight {
          0%   { transform: translateX(120px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }
        @keyframes bc-slideTextFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 0.8; }
        }
        @keyframes bc-fadeIn {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes bc-slideDescFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 1; }
        }

        /* ── Mobile layout ── */
        @media (max-width: 767px) {
          .bc-section {
            aspect-ratio: unset !important;
            min-height: 90svh !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            justify-content: flex-start !important;
          }

          /* Hide ghost "03" on mobile */
          .bc-ghost {
            display: none !important;
          }

          /* Image: top of section, in normal flow */
          .bc-img-wrap {
            position: relative !important;
            top: unset !important;
            bottom: unset !important;
            left: unset !important;
            width: 100% !important;
            height: 45svh !important;
            opacity: 1 !important;
            animation: none !important;
            z-index: 2 !important;
            flex-shrink: 0;
          }

          /* Mobile content wrapper: below the image */
          .bc-mobile-content {
            display: flex;
            flex-direction: column;
            padding: 24px 20px 32px 20px;
            width: 100%;
            position: relative;
            z-index: 3;
            box-sizing: border-box;
          }

          /* Number: top-left, static position */
          .bc-num {
            position: relative !important;
            top: unset !important;
            left: unset !important;
            margin: 0 !important;
            font-size: clamp(28px, 8vw, 48px) !important;
          }

          /* Title: below number */
          .bc-title {
            position: relative !important;
            bottom: unset !important;
            left: unset !important;
            font-size: clamp(28px, 8vw, 52px) !important;
            margin-top: 8px !important;
          }

          /* Subtitle: below title */
          .bc-subtitle {
            position: relative !important;
            top: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(14px, 4vw, 18px) !important;
            margin-top: 12px !important;
            opacity: 0.8 !important;
          }

          /* Description: below subtitle */
          .bc-desc {
            position: relative !important;
            bottom: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(12px, 3.5vw, 15px) !important;
            margin-top: 16px !important;
          }
        }

        /* Desktop: hide mobile wrapper logic */
        @media (min-width: 768px) {
          .bc-mobile-content {
            display: contents;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="bc-section"
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1683 / 924",
          background: "#0A0A0A",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        {/* ── Background grid ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.08,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "6.18% 11.36%",
            pointerEvents: "none",
          }}
        />

        {/* ── Glow – large red center (behind image) ── */}
        <div
          key={`g-red1-${animKey}`}
          style={{
            position: "absolute",
            width: "52.1%",
            height: "94.3%",
            top: "3%",
            left: "24%",
            background: "#CF000C",
            borderRadius: "50%",
            filter: "blur(200px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            animation: triggered ? `bc-fadeIn 1.2s ease ${BASE + 0.05}s both` : "none",
          }}
        />

        {/* ── Glow – large red bottom ── */}
        <div
          key={`g-red2-${animKey}`}
          style={{
            position: "absolute",
            width: "65.1%",
            height: "128.9%",
            top: "20%",
            left: "10%",
            background: "#CF000C",
            borderRadius: "50%",
            filter: "blur(237px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            animation: triggered ? `bc-fadeIn 1.2s ease ${BASE + 0.08}s both` : "none",
          }}
        />

        {/* ── Glow – red mid ── */}
        <div
          key={`g-red3-${animKey}`}
          style={{
            position: "absolute",
            width: "47.7%",
            height: "85%",
            top: "15%",
            left: "20%",
            background: "#CF000C",
            borderRadius: "50%",
            filter: "blur(173px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            animation: triggered ? `bc-fadeIn 1s ease ${BASE + 0.12}s both` : "none",
          }}
        />

        {/* ── Orange glow top-left ── */}
        <div
          key={`g-orange-tl-${animKey}`}
          style={{
            position: "absolute",
            width: "31.9%",
            height: "58.1%",
            top: "-13.7%",
            left: "15.8%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(163px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            animation: triggered ? `bc-fadeIn 1.2s ease ${BASE}s both` : "none",
          }}
        />

        {/* ── Orange glow mid ── */}
        <div
          key={`g-orange-mid-${animKey}`}
          style={{
            position: "absolute",
            width: "30.4%",
            height: "56%",
            top: "10%",
            left: "30%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(165px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            animation: triggered ? `bc-fadeIn 1s ease ${BASE + 0.1}s both` : "none",
          }}
        />

        {/* ── Orange glow small center ── */}
        <div
          key={`g-orange-sm-${animKey}`}
          style={{
            position: "absolute",
            width: "21.5%",
            height: "39.2%",
            top: "27.3%",
            left: "39.5%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(72px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 0,
            animation: triggered ? `bc-fadeIn 1s ease ${BASE + 0.15}s both` : "none",
          }}
        />

        {/* ── Orange glow – behind image bottom center ── */}
        <div
          key={`g-orange-bottom-${animKey}`}
          style={{
            position: "absolute",
            width: "50%",
            height: "55%",
            bottom: "-10%",
            left: "20%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(160px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 1,
            animation: triggered ? `bc-fadeIn 1.2s ease ${BASE + 0.1}s both` : "none",
          }}
        />

        {/* ── Orange glow – behind eagle head ── */}
        <div
          key={`g-eagle-head-${animKey}`}
          style={{
            position: "absolute",
            width: "28%",
            height: "48%",
            top: "8%",
            left: "36%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(80px)",
            opacity: 0,
            pointerEvents: "none",
            zIndex: 1,
            animation: triggered ? `bc-fadeIn 1s ease ${BASE + 0.2}s both` : "none",
          }}
        />

        {/* ── Ghost "03" – hidden on mobile ── */}
        <div
          key={`ghost-${animKey}`}
          className="bc-ghost"
          style={{
            position: "absolute",
            top: "10%",
            right: "-2%",
            pointerEvents: "none",
            zIndex: 1,
            opacity: 0,
            animation: triggered
              ? `bc-slideFromRight 1s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <span
            style={{
              color: "white",
              fontSize: "clamp(120px, 41.6vw, 700px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              opacity: 0.06,
              lineHeight: 1,
              userSelect: "none",
              whiteSpace: "nowrap",
              display: "flex",
            }}
          >
            03
          </span>
        </div>

        {/* ── Full-bleed bird image – top on mobile, absolute on desktop ── */}
        <div
          key={`img-${animKey}`}
          className="bc-img-wrap"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "90%",
            height: "79.7%",
            pointerEvents: "none",
            zIndex: 2,
            opacity: 0,
            animation: triggered
              ? `bc-imageFromTop 1.3s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <img
            src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex3.png"
            alt="Broadcast visual"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
        </div>

        {/* ── Mobile content wrapper ── */}
        <div className="bc-mobile-content">

          {/* ── "03" number – slides from left ── */}
          <div
            key={`num-${animKey}`}
            className="bc-num"
            style={{
              position: "absolute",
              top: "60.2%",
              left: "4.87%",
              color: "white",
              fontSize: "clamp(28px, 5.95vw, 100px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 5,
              opacity: 0,
              animation: triggered
                ? `bc-slideFromLeft 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            03
          </div>

          {/* ── "Broadcast" title – rises from bottom ── */}
          <div
            key={`title-${animKey}`}
            className="bc-title"
            style={{
              position: "absolute",
              bottom: "8%",
              left: "4.22%",
              color: "white",
              fontSize: "clamp(24px, 6.12vw, 103px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 5,
              opacity: 0,
              animation: triggered
                ? `bc-riseUp 0.9s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Broadcast
          </div>

          {/* ── Subtitle – slides from right ── */}
          <div
            key={`sub-${animKey}`}
            className="bc-subtitle"
            style={{
              position: "absolute",
              top: "15%",
              right: "5.9%",
              width: "16.1%",
              color: "rgba(255,255,255,0.8)",
              fontSize: "clamp(12px, 2.38vw, 40px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1.3,
              textAlign: "left",
              zIndex: 5,
              opacity: 0,
              animation: triggered
                ? `bc-slideTextFromRight 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Launch across channels
          </div>

          {/* ── Description – slides from right ── */}
          <div
            key={`desc-${animKey}`}
            className="bc-desc"
            style={{
              position: "absolute",
              bottom: "8%",
              right: "5.9%",
              width: "22.9%",
              color: "rgba(255,255,255,0.7)",
              fontSize: "clamp(8px, 1.1vw, 18px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1.5,
              textAlign: "left",
              zIndex: 5,
              opacity: 0,
              animation: triggered
                ? `bc-slideDescFromRight 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Your brand, everywhere it needs to be.

We activate your campaigns across every relevant channel simultaneously. Search, social, programmatic, influencer, organic. Each channel is launched with precision, monitored from the first hour, and managed to ensure your message reaches the right audience at the right moment without wasted spend.
          </div>

        </div>{/* end bc-mobile-content */}

      </section>
    </>
  );
};

/* ─────────────────── Ruler sub-component ─────────────────── */

interface RulerVerticalProps {
  style?: React.CSSProperties;
}

const RulerVertical: React.FC<RulerVerticalProps> = ({ style }) => {
  const ticks = Array.from({ length: 89 });
  return (
    <svg
      style={{ ...style, overflow: "visible", pointerEvents: "none" }}
      viewBox="0 0 28 924"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {ticks.map((_, i) => {
        const y = (i / 88) * 924;
        const isMajor = i % 10 === 0;
        const isMid = i % 5 === 0;
        const len = isMajor ? 14 : isMid ? 9 : 5;
        return (
          <line
            key={i}
            x1={28} y1={y} x2={28 - len} y2={y}
            stroke="white"
            strokeWidth={isMajor ? 1.2 : 0.7}
            opacity={isMajor ? 1 : 0.55}
          />
        );
      })}
      <line x1={28} y1={0} x2={28} y2={924} stroke="white" strokeWidth={0.8} opacity={0.6} />
    </svg>
  );
};

export default BroadcastSection;