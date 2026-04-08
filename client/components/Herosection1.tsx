"use client";
import { useEffect } from "react";

// ── Config ──────────────────────────────────────────────────
const rings = [
  { size: 2000, top: 259,  border: "2px solid rgba(255,255,255,0.20)",  duration: 160, reverse: false, logos: ["https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/3.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/35.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/71.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/66.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/6.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/35.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/7.gif", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/69.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/48.png","https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/64.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/34.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/60.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/72.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/65.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/18.png",] },
  { size: 2100, top: 162,  border: "2px solid rgba(255,255,255,0.16)",  duration: 200, reverse: true,  logos: ["https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/11.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/12.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/13.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/14.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/16.png",  "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/18.png",  "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/20.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/41.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/44.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/47.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/50.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/53.png",] },
  { size: 2200, top: 55,   border: "2px solid rgba(255,255,255,0.10)",  duration: 260, reverse: false, logos: ["https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/21.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/61.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/23.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/24.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/25.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/20.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/27.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/28.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/29.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/30.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/42.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/13.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/48.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/1.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/54.png",] },
  { size: 2300, top: -64,  border: "1px solid rgba(255,255,255,0.08)",  duration: 320, reverse: true,  logos: ["https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/31.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/32.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/33.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/34.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/35.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/36.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/01.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/38.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/39.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/40.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/43.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/46.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/49.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/52.png", "https://billiontags-media.s3.ap-south-1.amazonaws.com/src/assets/Logo+white/55.png",] },
];

// ── Collect all logos grouped into 4 rows for mobile marquee ──
const mobileRows = [
  rings[0].logos,
  rings[1].logos,
  rings[2].logos,
  rings[3].logos,
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@900&display=swap');

@keyframes orbitCW  { from { transform: translateX(-50%) rotate(0deg);   } to { transform: translateX(-50%) rotate(360deg);  } }
@keyframes orbitCCW { from { transform: translateX(-50%) rotate(0deg);   } to { transform: translateX(-50%) rotate(-360deg); } }
@keyframes counterCW  { from { transform: rotate(0deg);  } to { transform: rotate(360deg);  } }
@keyframes counterCCW { from { transform: rotate(0deg);  } to { transform: rotate(-360deg); } }

@keyframes marqueeLeft  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes marqueeRight { from { transform: translateX(-50%); } to { transform: translateX(0); } }

/* Logo size per breakpoint — desktop only */
.orbit-logo { width: 80px; height: 80px; }
@media (max-width: 1023px) { .orbit-logo { width: 48px; height: 48px; } }
@media (max-width: 767px)  { .orbit-logo { width: 36px; height: 36px; } }
@media (max-width: 479px)  { .orbit-logo { width: 28px; height: 28px; } }

/* Mobile + tablet marquee — hidden on desktop (>1023px) */
.mobile-marquee-wrapper { display: none; }

/* Desktop rings — hidden on mobile+tablet */
.desktop-rings { display: block; }

/* ── Mobile + Tablet base ≤ 1023px ── */
@media (max-width: 1023px) {
  .hero-section-mobile {
    height: 480px !important;
  }

  .desktop-rings { display: none; }

  .mobile-marquee-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
    position: absolute;
    inset: 0;
    justify-content: center;
    align-items: stretch;
    z-index: 2;
    pointer-events: none;
  }

  .marquee-row {
    width: 100%;
    overflow: hidden;
  }

  .marquee-track {
    display: flex;
    align-items: center;
    gap: 16px;
    width: max-content;
    will-change: transform;
  }

  /* Black bg card per logo */
  .marquee-logo-wrap {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 90px;
    height: 90px;
    background: #000000;
    border-radius: 16px;
    flex-shrink: 0;
    padding: 14px;
    box-sizing: border-box;
  }

  .marquee-logo-wrap img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0.92;
    filter: drop-shadow(0 0 6px rgba(255,255,255,0.35));
  }
}

/* ── Small phones ≤ 479px ── */
@media (max-width: 479px) {
  .hero-section-mobile {
    height: 320px !important;
  }
  .mobile-marquee-wrapper { gap: 10px; }
  .marquee-track { gap: 10px; }
  .marquee-logo-wrap {
    width: 58px;
    height: 58px;
    border-radius: 12px;
    padding: 8px;
  }
}

/* ── Large phones 480–767px ── */
@media (min-width: 480px) and (max-width: 767px) {
  .hero-section-mobile {
    height: 400px !important;
  }
  .marquee-track { gap: 14px; }
  .marquee-logo-wrap {
    width: 72px;
    height: 72px;
    border-radius: 14px;
    padding: 10px;
  }
}

/* ── Tablet 768–1023px ── */
@media (min-width: 768px) and (max-width: 1023px) {
  .hero-section-mobile {
    height: 480px !important;
  }
  .marquee-track { gap: 18px; }
  .marquee-logo-wrap {
    width: 100px;
    height: 100px;
    border-radius: 18px;
    padding: 16px;
  }
}
`;

// ── OrbitRing (desktop only) ───────────────────────────────────────────────
function OrbitRing({ size, top, border, duration, reverse, logos }) {
  const radius   = size / 2;
  const ringAnim = reverse ? "orbitCCW"  : "orbitCW";
  const logoAnim = reverse ? "counterCW" : "counterCCW";

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top,
        width: size,
        height: size,
        borderRadius: "50%",
        border,
        pointerEvents: "none",
        zIndex: 2,
        animation: `${ringAnim} ${duration}s linear infinite`,
        transformOrigin: "50% 50%",
      }}
    >
      {logos.map((src, i) => {
        const angleDeg = (360 / logos.length) * i;
        const angleRad = (angleDeg * Math.PI) / 180;
        const x = radius + radius * Math.cos(angleRad - Math.PI / 2);
        const y = radius + radius * Math.sin(angleRad - Math.PI / 2);

        return (
          <img
            key={i}
            src={src}
            alt=""
            className="orbit-logo"
            style={{
              position: "absolute",
              left: x - 30,
              top:  y - 30,
              objectFit: "contain",
              opacity: 0.9,
              filter: "drop-shadow(0 0 10px rgba(255,255,255,0.55))",
              animation: `${logoAnim} ${duration}s linear infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

// ── MobileMarqueeRow ──────────────────────────────────────────────────────
function MobileMarqueeRow({ logos, reverse, duration }) {
  const doubled = [...logos, ...logos];
  const anim = reverse ? "marqueeRight" : "marqueeLeft";

  return (
    <div className="marquee-row">
      <div
        className="marquee-track"
        style={{
          animation: `${anim} ${duration}s linear infinite`,
        }}
      >
        {doubled.map((src, i) => (
          <div key={i} className="marquee-logo-wrap">
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── HeroSection ────────────────────────────────────────────────────────────
export default function HeroSection1() {
  useEffect(() => {
    if (document.getElementById("orbit-keyframes")) return;
    const style = document.createElement("style");
    style.id = "orbit-keyframes";
    style.textContent = CSS;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  return (
    <section
      className="hero-section-mobile"
      style={{
        position: "relative",
        width: "100%",
        height: "clamp(900px, 85vh, 110vh)",
        minHeight: "unset",
        background: "#000",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "clamp(20px, 3vw, 48px)",
      }}
    >
      {/* Background image */}
      <img
        src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/1.png"
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
        }}
      />

      {/* Left gradient */}
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: "40%", height: "100%",
        background: "linear-gradient(to right, black 0%, transparent 100%)",
        zIndex: 1,
      }} />

      {/* Right gradient */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "22%", height: "100%",
        background: "linear-gradient(to left, black 0%, transparent 100%)",
        zIndex: 1,
      }} />

      {/* Bottom vignette */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "30%",
        background: "linear-gradient(to top, black 0%, transparent 100%)",
        zIndex: 2,
        pointerEvents: "none",
      }} />

      {/* ── Desktop: Orbiting rings ── */}
      <div className="desktop-rings">
        {rings.map((r, i) => (
          <OrbitRing key={i} {...r} />
        ))}
      </div>

      {/* ── Mobile: 4 horizontal marquee rows ── */}
      <div className="mobile-marquee-wrapper">
        {mobileRows.map((logos, i) => (
          <MobileMarqueeRow
            key={i}
            logos={logos}
            reverse={i % 2 !== 0}
            duration={18 + i * 4}
          />
        ))}
      </div>

      {/* BOOMSA watermark */}
      <h1
        style={{
          position: "absolute",
          bottom: -50,
          left: 0,
          width: "100%",
          margin: 0,
          fontFamily: "'Poppins', sans-serif",
          fontSize: "clamp(3rem, 18vw, 24rem)",
          fontWeight: 900,
          color: "white",
          letterSpacing: "0.001em",
          textAlign: "center",
          lineHeight: 1,
          opacity: 0.08,
          textShadow: "0 0 60px rgba(255,80,40,0.1)",
          zIndex: 3,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        BOOMSA
      </h1>
    </section>
  );
}