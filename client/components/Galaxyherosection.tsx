// ─────────────────────────────────────────────────────────────────────────────
// ✅ Replace these 20 paths with your actual logo files from /public
// ─────────────────────────────────────────────────────────────────────────────
const LOGOS: string[] = [
  "https://billiontags-media.s3.ap-south-1.amazonaws.com/img/Homepage/Section 5/Platforms/xandr-logo-freelogovectors.net_-400x101.webp",  "/logos/logo2.png",  "/logos/logo3.png",
  "/logos/logo4.png",  "/logos/logo5.png",  "/logos/logo6.png",
  "/logos/logo7.png",  "/logos/logo8.png",  "/logos/logo9.png",
  "/logos/logo10.png", "/logos/logo11.png", "/logos/logo12.png",
  "/logos/logo13.png", "/logos/logo14.png", "/logos/logo15.png",
  "/logos/logo16.png", "/logos/logo17.png", "/logos/logo18.png",
  "/logos/logo19.png", "/logos/logo20.png",
];

// ── Diagonal marquee strip at -45deg ─────────────────────────────────────────
// We rotate the whole strip -45deg around the center of the section,
// then make it wide enough to cover the full diagonal.
function DiagonalStrip({
  logos,
  direction = "left",   // "left" = top-left to bottom-right flow, "right" = reverse
  speed = 30,
  offsetY = 0,          // vertical offset from center (px) before rotation
}: {
  logos: string[];
  direction?: "left" | "right";
  speed?: number;
  offsetY?: number;
}) {
  const all = [...logos, ...logos, ...logos, ...logos];

  return (
    <div
      style={{
        position: "absolute",
        // Center the strip, then shift by offsetY, then rotate -45deg
        top: "50%",
        left: "50%",
        transform: `translate(-50%, calc(-50% + ${offsetY}px)) rotate(-45deg)`,
        // Make wide enough to cover full diagonal at 45deg
        // diagonal of a 1920x1080 viewport ≈ 2200px → use 300vw to be safe
        width: "300vw",
        height: 56,
        overflow: "hidden",
        zIndex: 2,
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Scrolling track */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 48,
          animation: `diag-${direction} ${speed}s linear infinite`,
          willChange: "transform",
          flexShrink: 0,
        }}
      >
        {all.map((src, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              width: 80,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={src}
              alt=""
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes diag-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 4)); }
        }
        @keyframes diag-right {
          0%   { transform: translateX(calc(-100% / 4)); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

// ── Main Section ──────────────────────────────────────────────────────────────
export default function GalaxyHeroSection() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        background: "#f0f0f0",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Top-right label ── */}
      <div style={{
        position: "absolute", top: 40, right: 48,
        textAlign: "right", zIndex: 6,
      }}>
        <div style={{ fontFamily: "sans-serif", fontSize: "1.2rem", color: "#222" }}>
          崭新的
        </div>
        <div style={{
          fontFamily: "'Impact', sans-serif",
          fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
          color: "#111", fontWeight: 900,
        }}>
          Galaxy A56 5G
        </div>
      </div>

      {/* ── Strip 1: top-left → bottom-right (-45deg, left flow) ── */}
      <DiagonalStrip
        logos={LOGOS}
        direction="left"
        speed={26}
        offsetY={-90}
      />

      {/* ── Strip 2: bottom-right → top-left (-45deg, right flow) ── */}
      <DiagonalStrip
        logos={[...LOGOS].reverse()}
        direction="right"
        speed={22}
        offsetY={90}
      />

      {/* ── Phone image — ON TOP of both strips ── */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 5,
      }}>
        {/* ✅ Replace /phone.png with your actual phone image in /public */}
        <img
          src="/phone.png"
          alt="Samsung Galaxy A56 5G"
          style={{
            width: "clamp(220px, 24vw, 380px)",
            objectFit: "contain",
            filter: "drop-shadow(0 32px 60px rgba(0,0,0,0.22))",
            display: "block",
          }}
        />
      </div>

      {/* ── Corner edge fades to hide strip ends ── */}
      {["top", "bottom", "left", "right"].map((side) => (
        <div
          key={side}
          style={{
            position: "absolute",
            zIndex: 3,
            pointerEvents: "none",
            ...(side === "top"    && { top: 0, left: 0, right: 0, height: 120, background: "linear-gradient(to bottom, #f0f0f0 30%, transparent 100%)" }),
            ...(side === "bottom" && { bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(to top, #f0f0f0 30%, transparent 100%)" }),
            ...(side === "left"   && { top: 0, left: 0, bottom: 0, width: 120, background: "linear-gradient(to right, #f0f0f0 30%, transparent 100%)" }),
            ...(side === "right"  && { top: 0, right: 0, bottom: 0, width: 120, background: "linear-gradient(to left, #f0f0f0 30%, transparent 100%)" }),
          }}
        />
      ))}

      {/* ── Bottom bar ── */}
      <div style={{
        position: "absolute", bottom: 28, left: 40, right: 40,
        display: "flex", justifyContent: "space-between",
        alignItems: "flex-end", zIndex: 6,
      }}>
        <span style={{ fontFamily: "sans-serif", fontSize: "1rem", color: "#444" }}>
          samsung.com.cn
        </span>
        <span style={{
          fontSize: "0.68rem", color: "#aaa",
          maxWidth: 440, textAlign: "right",
          lineHeight: 1.4, fontFamily: "sans-serif",
        }}>
          Images for illustration only. Actual UI/UX may vary.
        </span>
      </div>
    </section>
  );
}