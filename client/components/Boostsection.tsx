import React, { useEffect, useRef, useState } from "react";

const Boostsection: React.FC = () => {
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
        /* Rulers slide top → bottom */
        @keyframes build-rulerSlideDown {
          0%   { transform: translateY(-100%); opacity: 0; }
          100% { transform: translateY(0);     opacity: 0.4; }
        }
        @keyframes build-rulerSlideDownMirror {
          0%   { transform: scaleX(-1) translateY(-100%); opacity: 0; }
          100% { transform: scaleX(-1) translateY(0);     opacity: 0.4; }
        }

        /* Image runs from right to center */
        @keyframes build-imageRise {
          0%   { transform: translate(50%, -50%); opacity: 0; }
          100% { transform: translate(-50%, -50%); opacity: 1; }
        }

        /* "Build" title rises from bottom */
        @keyframes build-riseUp {
          0%   { transform: translateY(60px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }

        /* "02" number slides from left */
        @keyframes build-slideFromLeft {
          0%   { transform: translateX(-80px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }

        /* Ghost "02" slides from right */
        @keyframes build-slideFromRight {
          0%   { transform: translateX(120px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }

        /* Subtitle slides from right */
        @keyframes build-slideTextFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 0.8; }
        }

        /* White glow fade */
        @keyframes build-fadeIn {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }

        /* ── Mobile layout ── */
        @media (max-width: 767px) {
          .boost-section {
            aspect-ratio: unset !important;
            min-height: 100svh;
            flex-direction: column !important;
            align-items: flex-start !important;
            justify-content: flex-start !important;
          }

          /* Hide ghost "04" on mobile */
          .boost-ghost {
            display: none !important;
          }

          /* Number: top-left, static position */
          .boost-num {
            position: relative !important;
            top: unset !important;
            left: unset !important;
            margin: 0 !important;
            font-size: clamp(28px, 8vw, 48px) !important;
          }

          /* Title: below number */
          .boost-title {
            position: relative !important;
            bottom: unset !important;
            left: unset !important;
            font-size: clamp(28px, 8vw, 52px) !important;
            margin-top: 8px !important;
          }

          /* Subtitle: below title */
          .boost-subtitle {
            position: relative !important;
            top: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(14px, 4vw, 18px) !important;
            margin-top: 12px !important;
            opacity: 0.8 !important;
          }

          /* Description: below subtitle */
          .boost-desc {
            position: relative !important;
            bottom: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(12px, 3.5vw, 15px) !important;
            margin-top: 16px !important;
          }

          /* Image: at the bottom */
          .boost-img-wrap {
            position: absolute !important;
            bottom: -5% !important;
            top: unset !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: 85% !important;
            opacity: 1 !important;
            animation: none !important;
          }

          /* Mobile content wrapper */
          .boost-mobile-content {
            display: flex;
            flex-direction: column;
            padding: 24px 20px 0 20px;
            width: 100%;
            position: relative;
            z-index: 3;
          }
        }

        /* Desktop: hide mobile wrapper logic */
        @media (min-width: 768px) {
          .boost-mobile-content {
            display: contents;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="boost-section"
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1683 / 924",
          background: "#ffffff",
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
            opacity: 0.10,
            backgroundImage:
              "linear-gradient(rgba(19,19,19,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(19,19,19,0.6) 1px, transparent 1px)",
            backgroundSize: "6.18% 11.36%",
            pointerEvents: "none",
          }}
        />

        {/* ── White glow (center) ── */}
        <div
          key={`glow-${animKey}`}
          style={{
            position: "absolute",
            width: "49.9%",
            height: "88.9%",
            top: "27.2%",
            left: "32.9%",
            background: "white",
            borderRadius: "50%",
            filter: "blur(125px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `build-fadeIn 1.2s ease ${BASE}s both`
              : "none",
          }}
        />

        {/* ── Ghost "04" – hidden on mobile ── */}
        <div
          key={`ghost-${animKey}`}
          className="boost-ghost"
          style={{
            position: "absolute",
            top: "-1.2%",
            right: "-2%",
            pointerEvents: "none",
            opacity: 0,
            animation: triggered
              ? `build-slideFromRight 1s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <span
            style={{
              color: "rgba(19,19,19,0.06)",
              fontSize: "clamp(120px, 41.6vw, 700px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              userSelect: "none",
              whiteSpace: "nowrap",
              display: "block",
            }}
          >
            04
          </span>
        </div>

        {/* ── Mobile content wrapper ── */}
        <div className="boost-mobile-content">

          {/* ── "04" number top-left – slides from left ── */}
          <div
            key={`num-${animKey}`}
            className="boost-num"
            style={{
              position: "absolute",
              top: "8.98%",
              left: "4.87%",
              color: "#131313",
              fontSize: "clamp(28px, 5.95vw, 100px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `build-slideFromLeft 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            04
          </div>

          {/* ── "Boost" title – rises from bottom ── */}
          <div
            key={`title-${animKey}`}
            className="boost-title"
            style={{
              position: "absolute",
              bottom: "8%",
              left: "4.87%",
              color: "#131313",
              fontSize: "clamp(24px, 6.12vw, 103px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `build-riseUp 0.9s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Boost
          </div>

          {/* ── Subtitle – slides from right ── */}
          <div
            key={`sub-${animKey}`}
            className="boost-subtitle"
            style={{
              position: "absolute",
              top: "9%",
              right: "5.9%",
              width: "26.3%",
              color: "rgba(19,19,19,1)",
              fontSize: "clamp(12px, 2.38vw, 40px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1.3,
              textAlign: "left",
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `build-slideTextFromRight 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Optimize performance & scale winners
          </div>

          {/* ── Description – slides from right ── */}
          <div
            key={`desc-${animKey}`}
            className="boost-desc"
            style={{
              position: "absolute",
              bottom: "8%",
              right: "5.9%",
              width: "22.9%",
              color: "rgba(19,19,19,0.7)",
              fontSize: "clamp(8px, 1.1vw, 18px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1.5,
              textAlign: "left",
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `slideTextFromRight 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Good results become great results here.

Once live, we never set and forget. We analyse performance data continuously, cut what is not working, and double down on what is. The campaigns that perform get scaled. The ones that do not get rebuilt. This is where most agencies stop and where Boomsa keeps going.
          </div>

        </div>{/* end boost-mobile-content */}

        {/* ── Central statue image ── */}
        <div
          key={`img-${animKey}`}
          className="boost-img-wrap"
          style={{
            position: "absolute",
            top: "65%",
            left: "45%",
            transform: "translate(-50%, -50%)",
            width: "50.9%",
            maxWidth: "1050px",
            aspectRatio: "856 / 848",
            pointerEvents: "none",
            zIndex: 2,
            opacity: 0,
            animation: triggered
              ? `build-imageRise 1.3s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <img
            src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex4.png"
            alt="Build visual"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

      </section>
    </>
  );
};

/* ─────────────────── Ruler sub-component ─────────────────── */

interface RulerVerticalProps {
  style?: React.CSSProperties;
  color?: string;
}

const RulerVertical: React.FC<RulerVerticalProps> = ({ style, color = "white" }) => {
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
            stroke={color}
            strokeWidth={isMajor ? 1.2 : 0.7}
            opacity={isMajor ? 1 : 0.55}
          />
        );
      })}
      <line x1={28} y1={0} x2={28} y2={924} stroke={color} strokeWidth={0.8} opacity={0.6} />
    </svg>
  );
};

export default Boostsection;