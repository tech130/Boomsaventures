import React, { useEffect, useRef, useState } from "react";

const BuildSection: React.FC = () => {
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
        @keyframes build-rulerSlideDown {
          0%   { transform: translateY(-100%); opacity: 0; }
          100% { transform: translateY(0);     opacity: 0.4; }
        }
        @keyframes build-rulerSlideDownMirror {
          0%   { transform: scaleX(-1) translateY(-100%); opacity: 0; }
          100% { transform: scaleX(-1) translateY(0);     opacity: 0.4; }
        }
        @keyframes imageRise {
          0%   { clip-path: inset(0 0 0 0); transform: translate(-50%, calc(-50% + 120%)); opacity: 0; }
          60%  { opacity: 1; }
          100% { transform: translate(-50%, -50%); opacity: 1; }
        }
        @keyframes build-riseUp {
          0%   { transform: translateY(60px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }
        @keyframes build-slideFromLeft {
          0%   { transform: translateX(-80px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }
        @keyframes build-slideFromRight {
          0%   { transform: translateX(120px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }
        @keyframes build-slideTextFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 0.8; }
        }
        @keyframes build-fadeIn {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes slideTextFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 1; }
        }

        /* ── Mobile layout ── */
        @media (max-width: 767px) {
          .build-section {
            aspect-ratio: unset !important;
            min-height: 90svh;
            flex-direction: column !important;
            align-items: flex-start !important;
            justify-content: flex-start !important;
          }

          /* Hide ghost "02" on mobile */
          .build-ghost {
            display: none !important;
          }

          /* Mobile content wrapper: top of section */
          .build-mobile-content {
            display: flex;
            flex-direction: column;
            padding: 24px 20px 16px 20px;
            width: 100%;
            position: relative;
            z-index: 3;
            box-sizing: border-box;
            flex-shrink: 0;
          }

          /* Number: static, top */
          .build-num {
            position: relative !important;
            top: unset !important;
            left: unset !important;
            margin: 0 !important;
            font-size: clamp(28px, 8vw, 48px) !important;
          }

          /* Title: below number */
          .build-title {
            position: relative !important;
            bottom: unset !important;
            left: unset !important;
            font-size: clamp(28px, 8vw, 52px) !important;
            margin-top: 8px !important;
          }

          /* Subtitle: below title */
          .build-subtitle {
            position: relative !important;
            top: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(14px, 4vw, 18px) !important;
            margin-top: 12px !important;
            opacity: 0.8 !important;
          }

          /* Description: below subtitle */
          .build-desc {
            position: relative !important;
            bottom: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(12px, 3.5vw, 15px) !important;
            margin-top: 16px !important;
          }

          /* Image: bottom of section, in normal flow */
          .build-img-wrap {
            position: relative !important;
            top: unset !important;
            left: unset !important;
            transform: none !important;
            width: 100% !important;
            height: 45svh !important;
            aspect-ratio: unset !important;
            max-width: unset !important;
            opacity: 1 !important;
            animation: none !important;
            z-index: 2 !important;
            flex-shrink: 0;
            margin-top: auto;
          }

          .build-img-wrap img {
            object-fit: cover !important;
            object-position: center top !important;
          }
        }

        /* Desktop: hide mobile wrapper logic */
        @media (min-width: 768px) {
          .build-mobile-content {
            display: contents;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="build-section"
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

        {/* ── Ghost "02" – hidden on mobile ── */}
        <div
          key={`ghost-${animKey}`}
          className="build-ghost"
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
            02
          </span>
        </div>

        {/* ── Mobile content wrapper (top): number, title, subtitle, desc ── */}
        <div className="build-mobile-content">

          {/* ── "02" number top-left – slides from left ── */}
          <div
            key={`num-${animKey}`}
            className="build-num"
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
            02
          </div>

          {/* ── "Build" title – rises from bottom ── */}
          <div
            key={`title-${animKey}`}
            className="build-title"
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
            Build
          </div>

          {/* ── Subtitle top-right – slides from right ── */}
          <div
            key={`sub-${animKey}`}
            className="build-subtitle"
            style={{
              position: "absolute",
              top: "15%",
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
            Create assets, funnels, and campaigns
          </div>

          {/* ── Description bottom-right – slides from right ── */}
          <div
            key={`desc-${animKey}`}
            className="build-desc"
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
            Strategy means nothing without execution.

With the blueprint locked, we get to work. We develop your creative assets, build your campaign funnels, write your ad copy, and set up every channel for launch. Everything is built to your brand standards, optimised for its platform, and ready to perform from day one
          </div>

        </div>{/* end build-mobile-content */}

        {/* ── Central statue image – bottom on mobile, absolute on desktop ── */}
        <div
          key={`img-${animKey}`}
          className="build-img-wrap"
          style={{
            position: "absolute",
            top: "60%",
            left: "40%",
            transform: "translate(-50%, -50%)",
            width: "50.9%",
            maxWidth: "1050px",
            aspectRatio: "856 / 848",
            pointerEvents: "none",
            zIndex: 2,
            opacity: triggered ? undefined : 0,
            animation: triggered
              ? `imageRise 1.3s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <img
            src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex2.png"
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

export default BuildSection;