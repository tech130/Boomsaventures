import React, { useEffect, useRef, useState } from "react";

const BlueprintSection: React.FC = () => {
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

  // All animations start after 0.7s delay as base
  const BASE = 1;

  return (
    <>
      <style>{`
        /* Rulers slide top → bottom */
        @keyframes rulerSlideDown {
          0%   { transform: translateY(-100%); opacity: 0; }
          100% { transform: translateY(0);     opacity: 0.55; }
        }
        @keyframes rulerSlideDownMirror {
          0%   { transform: scaleX(-1) translateY(-100%); opacity: 0; }
          100% { transform: scaleX(-1) translateY(0);     opacity: 0.55; }
        }

        /* Image rises from bottom */
        @keyframes imageRise {
          0%   { transform: translate(-50%, 100%); opacity: 0; }
          100% { transform: translate(-50%, -50%); opacity: 1; }
        }

        /* "Blueprint" title rises from bottom */
        @keyframes riseUp {
          0%   { transform: translateY(60px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }

        /* "01" number slides from left */
        @keyframes slideFromLeft {
          0%   { transform: translateX(-80px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }

        /* Ghost "01" slides from right */
        @keyframes slideFromRight {
          0%   { transform: translateX(120px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }

        /* Subtitle slides from right */
        @keyframes slideTextFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 0.8; }
        }

        /* Left bracket slides from left */
        @keyframes bracketSlideLeft {
          0%   { transform: translateX(-40px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 0.4; }
        }

        /* Right bracket slides from right */
        @keyframes bracketSlideRight {
          0%   { transform: translateX(40px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 0.1; }
        }

        /* Top bracket slides from top */
        @keyframes bracketSlideTop {
          0%   { transform: translateY(-30px); opacity: 0; }
          100% { transform: translateY(0);     opacity: 0.4; }
        }

        /* Glows fade in */
        @keyframes fadeIn {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }

        /* ── Mobile layout ── */
        @media (max-width: 767px) {
          .bp-section {
            aspect-ratio: unset !important;
            min-height: 105svh;
            flex-direction: column !important;
            align-items: flex-start !important;
            justify-content: flex-start !important;
          }

          /* Hide ghost "01" on mobile */
          .bp-ghost {
            display: none !important;
          }

          /* Hide rulers on mobile */
          .bp-ruler {
            display: none !important;
          }

          /* Hide decorative brackets on mobile */
          .bp-bracket {
            display: none !important;
          }

          /* Number: top-left, relative position */
          .bp-num {
            position: relative !important;
            top: unset !important;
            left: unset !important;
            margin: 0 !important;
            font-size: clamp(28px, 8vw, 48px) !important;
          }

          /* Title: below number */
          .bp-title {
            position: relative !important;
            bottom: unset !important;
            left: unset !important;
            font-size: clamp(28px, 8vw, 52px) !important;
            margin-top: 8px !important;
          }

          /* Subtitle: below title */
          .bp-subtitle {
            position: relative !important;
            top: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(14px, 4vw, 18px) !important;
            margin-top: 12px !important;
            opacity: 0.8 !important;
          }

          /* Description: below subtitle */
          .bp-desc {
            position: relative !important;
            bottom: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(12px, 3.5vw, 15px) !important;
            margin-top: 16px !important;
          }

          /* Image: at the bottom */
          .bp-img-wrap {
            position: absolute !important;
            bottom: -10% !important;
            top: unset !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: 85% !important;
            opacity: 1 !important;
            animation: none !important;
          }

          /* Mobile content wrapper */
          .bp-mobile-content {
            display: flex;
            flex-direction: column;
            padding: 104px 20px 0 20px;
            width: 100%;
            position: relative;
            z-index: 3;
          }
        }

        /* Desktop: mobile wrapper is a passthrough */
        @media (min-width: 768px) {
          .bp-mobile-content {
            display: contents;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="bp-section"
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

        {/* ── Ruler RIGHT – hidden on mobile ── */}
        <RulerVertical
          key={`rv-right-${animKey}`}
          className="bp-ruler"
          style={{
            position: "absolute",
            top: 0,
            right: 20,
            width: "68px",
            height: "100%",
            opacity: 0,
            animation: triggered
              ? `rulerSlideDown 1.1s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
          flip={false}
        />

        {/* ── Ruler LEFT – hidden on mobile ── */}
        <RulerVertical
          key={`rv-left-${animKey}`}
          className="bp-ruler"
          style={{
            position: "absolute",
            top: 0,
            left: 170,
            width: "68px",
            height: "85%",
            transform: "scaleX(-1)",
            opacity: 0,
            animation: triggered
              ? `rulerSlideDownMirror 1.1s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
          flip={true}
        />

        {/* ── Bracket top-right – hidden on mobile ── */}
        <div
          key={`br-tr-${animKey}`}
          className="bp-bracket"
          style={{
            position: "absolute",
            top: "20%",
            right: "15.7%",
            width: "2.6%",
            height: "50.9%",
            borderTop: "1px solid white",
            borderRight: "1px solid white",
            borderBottom: "1px solid white",
            opacity: 0,
            animation: triggered
              ? `bracketSlideRight 0.7s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        />

        {/* ── Bracket top-left – hidden on mobile ── */}
        <div
          key={`br-tl-${animKey}`}
          className="bp-bracket"
          style={{
            position: "absolute",
            top: "20%",
            left: "15.7%",
            width: "2.6%",
            height: "51.2%",
            borderTop: "1px solid white",
            borderLeft: "1px solid white",
            borderBottom: "1px solid white",
            opacity: 0,
            animation: triggered
              ? `bracketSlideLeft 0.7s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        />

        {/* ── Bracket center-top – hidden on mobile ── */}
        <div
          key={`br-ct-${animKey}`}
          className="bp-bracket"
          style={{
            position: "absolute",
            top: "8%",
            left: "30%",
            width: "40.2%",
            height: "5%",
            borderTop: "1px solid white",
            borderLeft: "1px solid white",
            borderRight: "1px solid white",
            opacity: 0,
            animation: triggered
              ? `bracketSlideTop 0.7s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        />

        {/* ── Glow 1 – red large ── */}
        <div
          key={`g1-${animKey}`}
          style={{
            position: "absolute",
            width: "61.1%",
            height: "110.5%",
            top: "-5%",
            left: "5%",
            background: "#CF000C",
            borderRadius: "50%",
            filter: "blur(194px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `fadeIn 1.2s ease ${BASE}s both`
              : "none",
          }}
        />
        {/* ── Glow 2 – orange mid ── */}
        <div
          key={`g2-${animKey}`}
          style={{
            position: "absolute",
            width: "35.7%",
            height: "65.6%",
            top: "33%",
            left: "38%",
            background: "#D16421",
            borderRadius: "50%",
            filter: "blur(194px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `fadeIn 1.2s ease ${BASE + 0.1}s both`
              : "none",
          }}
        />
        {/* ── Glow 3 – orange bright ── */}
        <div
          key={`g3-${animKey}`}
          style={{
            position: "absolute",
            width: "29.7%",
            height: "54.1%",
            top: "33%",
            left: "44.6%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `fadeIn 1s ease ${BASE + 0.15}s both`
              : "none",
          }}
        />
        {/* ── Glow 4 – orange soft ── */}
        <div
          key={`g4-${animKey}`}
          style={{
            position: "absolute",
            width: "24.5%",
            height: "29.1%",
            top: "27.6%",
            left: "36.7%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(163px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `fadeIn 1s ease ${BASE + 0.2}s both`
              : "none",
          }}
        />

        {/* ── Ghost "01" – hidden on mobile ── */}
        <div
          key={`ghost-${animKey}`}
          className="bp-ghost"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "right",
            pointerEvents: "none",
            opacity: 0,
            animation: triggered
              ? `slideFromRight 1s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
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
            }}
          >
            01
          </span>
        </div>

        {/* ── Mobile content wrapper (number, title, subtitle, desc) ── */}
        <div className="bp-mobile-content">

          {/* ── "01" number top-left – slides from left ── */}
          <div
            key={`num-${animKey}`}
            className="bp-num"
            style={{
              position: "absolute",
              top: "8.98%",
              left: "4.87%",
              color: "white",
              fontSize: "clamp(28px, 5.95vw, 100px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `slideFromLeft 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            01
          </div>

          {/* ── "Blueprint" title – rises from bottom ── */}
          <div
            key={`title-${animKey}`}
            className="bp-title"
            style={{
              position: "absolute",
              bottom: "8%",
              left: "4.87%",
              color: "white",
              fontSize: "clamp(24px, 6.12vw, 103px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `riseUp 0.9s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Blueprint
          </div>

          {/* ── Subtitle – slides from right ── */}
          <div
            key={`sub-${animKey}`}
            className="bp-subtitle"
            style={{
              position: "absolute",
              top: "15%",
              right: "5.9%",
              width: "22.9%",
              color: "rgba(255,255,255,0.8)",
              fontSize: "clamp(12px, 2.38vw, 40px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1.3,
              textAlign: "left",
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `slideTextFromRight 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Define strategy, audience, and goals
          </div>

          {/* ── Description bottom-right – slides from right ── */}
          <div
            key={`desc-${animKey}`}
            className="bp-desc"
            style={{
              position: "absolute",
              bottom: "8%",
              right: "5.9%",
              width: "22.9%",
              color: "rgba(255,255,255,0.8)",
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
            Before we touch a single channel, we build the full picture. We study your market, map your audience, define your positioning, and set the KPIs that actually matter. A campaign without a blueprint is just spend without direction. We make sure every decision that follows has a reason behind it.
          </div>

        </div>{/* end bp-mobile-content */}

        {/* ── Central image – rises from bottom ── */}
        <div
          key={`img-${animKey}`}
          className="bp-img-wrap"
          style={{
            position: "absolute",
            top: "55%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "55%",
            maxWidth: "1050px",
            aspectRatio: "820 / 1024",
            pointerEvents: "none",
            zIndex: 2,
            opacity: 0,
            animation: triggered
              ? `imageRise 1.3s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <img
            src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex1.png"
            alt="Blueprint visual"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

      </section>
    </>
  );
};

/* ─────────────────── Ruler sub-components ─────────────────── */

interface RulerHorizontalProps {
  style?: React.CSSProperties;
}

const RulerHorizontal: React.FC<RulerHorizontalProps> = ({ style }) => {
  const ticks = Array.from({ length: 161 });
  return (
    <svg
      style={{ ...style, overflow: "visible", pointerEvents: "none", opacity: 0.55 }}
      viewBox="0 0 1683 28"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {ticks.map((_, i) => {
        const x = (i / 160) * 1683;
        const isMajor = i % 10 === 0;
        const isMid = i % 5 === 0;
        const h = isMajor ? 14 : isMid ? 9 : 5;
        return (
          <line
            key={i}
            x1={x} y1={0} x2={x} y2={h}
            stroke="white"
            strokeWidth={isMajor ? 1.2 : 0.7}
            opacity={isMajor ? 1 : 0.55}
          />
        );
      })}
      <line x1={0} y1={0} x2={1683} y2={0} stroke="white" strokeWidth={0.8} opacity={0.6} />
    </svg>
  );
};

interface RulerVerticalProps {
  style?: React.CSSProperties;
  className?: string;
  flip?: boolean;
}

const RulerVertical: React.FC<RulerVerticalProps> = ({ style, className, flip = false }) => {
  const ticks = Array.from({ length: 89 });
  return (
    <svg
      className={className}
      style={{ ...style, overflow: "visible", pointerEvents: "none", opacity: 0.55 }}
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

export default BlueprintSection;