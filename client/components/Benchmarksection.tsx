import React, { useEffect, useRef, useState } from "react";

const Benchmarksection: React.FC = () => {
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
        @keyframes bench-rulerSlideDown {
          0%   { transform: translateY(-100%); opacity: 0; }
          100% { transform: translateY(0);     opacity: 0.4; }
        }

        /* Image runs from right to center */
        @keyframes bench-imageRun {
          0%   { transform: translate(-50%, 100%); opacity: 0; }
        100% { transform: translate(-50%, -50%); opacity: 1; }
        }

        /* Title rises from bottom */
        @keyframes bench-riseUp {
          0%   { transform: translateY(60px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }

        /* "05" number slides from left */
        @keyframes bench-slideFromLeft {
          0%   { transform: translateX(-80px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }

        /* Ghost "05" slides from right */
        @keyframes bench-slideFromRight {
          0%   { transform: translateX(120px); opacity: 0; }
          100% { transform: translateX(0);     opacity: 1; }
        }

        /* Subtitle slides from right */
        @keyframes bench-slideTextFromRight {
          0%   { transform: translateX(60px); opacity: 0; }
          100% { transform: translateX(0);    opacity: 0.8; }
        }

        /* Glow fade in */
        @keyframes bench-fadeIn {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }

        /* ── Mobile layout ── */
        @media (max-width: 767px) {
          .bench-section {
            aspect-ratio: unset !important;
            min-height: 105svh;
            flex-direction: column !important;
            align-items: flex-start !important;
            justify-content: flex-start !important;
          }

          /* Hide ghost "05" on mobile */
          .bench-ghost {
            display: none !important;
          }

          /* Number: top-left, static position */
          .bench-num {
            position: relative !important;
            top: unset !important;
            left: unset !important;
            margin: 0 !important;
            font-size: clamp(28px, 8vw, 48px) !important;
          }

          /* Title: below number */
          .bench-title {
            position: relative !important;
            bottom: unset !important;
            left: unset !important;
            font-size: clamp(28px, 8vw, 52px) !important;
            margin-top: 8px !important;
          }

          /* Subtitle: below title */
          .bench-subtitle {
            position: relative !important;
            top: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(14px, 4vw, 18px) !important;
            margin-top: 12px !important;
            opacity: 0.8 !important;
          }

          /* Description: below subtitle */
          .bench-desc {
            position: relative !important;
            bottom: unset !important;
            right: unset !important;
            width: 100% !important;
            font-size: clamp(12px, 3.5vw, 15px) !important;
            margin-top: 16px !important;
          }

          /* Image: at the bottom */
          .bench-img-wrap {
            position: absolute !important;
            bottom: 0 !important;
            top: unset !important;
            left: 40% !important;
            transform: translateX(-50%) !important;
            width: 85% !important;
            opacity: 1 !important;
            animation: none !important;
          }

          /* Mobile content wrapper */
          .bench-mobile-content {
            display: flex;
            flex-direction: column;
            padding: 24px 20px 0 20px;
            width: 100%;
            position: relative;
            z-index: 3;
          }
        }

        /* Desktop: hide mobile wrapper logic (bench-mobile-content is just a passthrough) */
        @media (min-width: 768px) {
          .bench-mobile-content {
            display: contents;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="bench-section"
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
            opacity: 0.10,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "6.18% 11.36%",
            pointerEvents: "none",
          }}
        />

        {/* ── Red glow center-left ── */}
        <div
          key={`glow1-${animKey}`}
          style={{
            position: "absolute",
            left: "-10%",
            top: "20%",
            width: "45%",
            height: "95%",
            background: "#CF000C",
            borderRadius: "50%",
            filter: "blur(200px)",
            opacity: 0,
            zIndex: 3,
            pointerEvents: "none",
            animation: triggered
              ? `bench-fadeIn 1.2s ease ${BASE}s both`
              : "none",
          }}
        />

        {/* ── Orange glow left ── */}
        <div
          key={`glow2-${animKey}`}
          style={{
            position: "absolute",
            left: "-30%",
            top: "29%",
            width: "37%",
            height: "65%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(113px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `bench-fadeIn 1.2s ease ${BASE + 0.1}s both`
              : "none",
          }}
        />

        {/* ── Orange glow center (behind figure) ── */}
        <div
          key={`glow3-${animKey}`}
          style={{
            position: "absolute",
            left: "29.8%",
            top: "36.4%",
            width: "24.1%",
            height: "42.6%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(73px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `bench-fadeIn 1.3s ease ${BASE + 0.15}s both`
              : "none",
          }}
        />

        {/* ── Small orange hotspot ── */}
        <div
          key={`glow4-${animKey}`}
          style={{
            position: "absolute",
            left: "42.9%",
            top: "37.7%",
            width: "10.8%",
            height: "16.1%",
            background: "#FF6607",
            borderRadius: "50%",
            filter: "blur(35px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `bench-fadeIn 1.3s ease ${BASE + 0.2}s both`
              : "none",
          }}
        />

        {/* ── Red glow right ── */}
        <div
          key={`glow5-${animKey}`}
          style={{
            position: "absolute",
            right: "-5%",
            top: "50%",
            width: "50%",
            height: "80%",
            background: "#CF000C",
            borderRadius: "50%",
            filter: "blur(130px)",
            opacity: 0,
            pointerEvents: "none",
            animation: triggered
              ? `bench-fadeIn 1.2s ease ${BASE}s both`
              : "none",
          }}
        />

        {/* ── Ghost "05" – hidden on mobile ── */}
        <div
          key={`ghost-${animKey}`}
          className="bench-ghost"
          style={{
            position: "absolute",
            top: "-1.2%",
            right: "-2%",
            pointerEvents: "none",
            opacity: 0,
            animation: triggered
              ? `bench-slideFromRight 1s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <span
            style={{
              color: "rgba(255,255,255,0.06)",
              fontSize: "clamp(120px, 41.6vw, 700px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              userSelect: "none",
              whiteSpace: "nowrap",
              display: "block",
            }}
          >
            05
          </span>
        </div>

        {/* ── Mobile content wrapper (title, number, subtitle, desc) ── */}
        <div className="bench-mobile-content">

          {/* ── "05" number top-left – slides from left ── */}
          <div
            key={`num-${animKey}`}
            className="bench-num"
            style={{
              position: "absolute",
              top: "60.98%",
              left: "4.87%",
              color: "#ffffff",
              fontSize: "clamp(28px, 5.95vw, 100px)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `bench-slideFromLeft 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            05
          </div>

          {/* ── "Benchmark" title – rises from bottom ── */}
          <div
            key={`title-${animKey}`}
            className="bench-title"
            style={{
              position: "absolute",
              bottom: "8%",
              left: "4.87%",
              color: "#ffffff",
              fontSize: "clamp(24px, 6.12vw, 103px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1,
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `bench-riseUp 0.9s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Benchmark
          </div>

          {/* ── Subtitle – slides from right ── */}
          <div
            key={`sub-${animKey}`}
            className="bench-subtitle"
            style={{
              position: "absolute",
              top: "9%",
              right: "5.9%",
              width: "20.7%",
              color: "rgba(255,255,255,0.80)",
              fontSize: "clamp(12px, 2.38vw, 40px)",
              fontFamily: "Questrial, sans-serif",
              fontWeight: 400,
              lineHeight: 1.3,
              textAlign: "left",
              zIndex: 3,
              opacity: 0,
              animation: triggered
                ? `bench-slideTextFromRight 0.8s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
                : "none",
            }}
          >
            Measure, analyze, and refine
          </div>

          {/* ── Description – slides from right ── */}
          <div
            key={`desc-${animKey}`}
            className="bench-desc"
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
            Every number tells a story. We read all of them.

            At the end of every cycle we measure everything against the goals we set in the Blueprint phase. Clear attribution, honest reporting, and a refined strategy for the next phase. Not just a report that tells you what happened, but a plan that tells you what happens next.
          </div>

        </div>{/* end bench-mobile-content */}

        {/* ── Central figure image ── */}
        <div
          key={`img-${animKey}`}
          className="bench-img-wrap"
          style={{
            position: "absolute",
            top: "65%",
            left: "45%",
            transform: "translate(-50%, -50%)",
            width: "38.3%",
            maxWidth: "1050px",
            aspectRatio: "645 / 702",
            pointerEvents: "none",
            zIndex: 2,
            opacity: 0,
            animation: triggered
              ? `bench-imageRun 1.3s cubic-bezier(0.22,1,0.36,1) ${BASE}s both`
              : "none",
          }}
        >
          <img
            src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex5.png"
            alt="Benchmark visual"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

      </section>
    </>
  );
};

export default Benchmarksection;