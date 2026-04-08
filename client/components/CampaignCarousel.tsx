import { useEffect, useRef, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// IMAGE COLUMNS — replace these URLs with your actual image URLs
// Columns 1, 3, 5 → scroll TOP to BOTTOM
// Columns 2, 4, 6 → scroll BOTTOM to TOP
// Each column needs at least 3 images for a smooth seamless loop.
// ─────────────────────────────────────────────────────────────────────────────
const IMAGE_COLUMNS: string[][] = [
  // ── Column 1 (top → bottom) ──────────────────────────────────────────────
  [
   

    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/224.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case1.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/222.png",
  ],
  // ── Column 2 (bottom → top) ──────────────────────────────────────────────
  [
   "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/111.jpg",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case2.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/112.jpg",
  ],
  // ── Column 3 (top → bottom) ──────────────────────────────────────────────
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/111.jpg",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case3.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/223.png",
  ],
  // ── Column 4 (bottom → top) ──────────────────────────────────────────────
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/224.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case2.2.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/1.png",
  ],
  // ── Column 5 (top → bottom) ──────────────────────────────────────────────
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/222.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case1.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/112.jpg",
  ],
  // ── Column 6 (bottom → top) ──────────────────────────────────────────────
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/223.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case2.2.png",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/case2.png",
  ],
];

const SPEED = 82; // px per second — increase to scroll faster

// ─────────────────────────────────────────────────────────────────────────────
// ImageCard
// ─────────────────────────────────────────────────────────────────────────────
function ImageCard({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return (
    <div style={{ width, height, flexShrink: 0, background: "#111", position: "relative", overflow: "hidden" }}>
      <img
        src={src}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      {/* Bottom fade for visual depth */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(to top, rgba(0,0,0,0.38) 0%, transparent 36%)",
      }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// InfiniteColumn — 3-copy seamless vertical loop, zero gap, no cut
// ─────────────────────────────────────────────────────────────────────────────
function InfiniteColumn({
  images,
  direction,
  cardWidth,
  cardHeight,
  offset,
}: {
  images: string[];
  direction: "down" | "up";
  cardWidth: number;
  cardHeight: number;
  offset: number;
}) {
  const listH  = cardHeight * images.length;
  const looped = ((offset % listH) + listH) % listH;
  const baseY  = -listH;
  const ty     = direction === "down" ? baseY + looped : baseY - looped;
  const items  = [...images, ...images, ...images];

  return (
    <div style={{ width: cardWidth, flexShrink: 0, overflow: "hidden", height: "100%" }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 0,
        transform: `translateY(${ty}px)`,
        willChange: "transform",
      }}>
        {items.map((src, i) => (
          <ImageCard key={i} src={src} width={cardWidth} height={cardHeight} />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CampaignCarousel — TV-shaped panel
// ─────────────────────────────────────────────────────────────────────────────
export default function CampaignCarousel() {
  const [vw, setVw] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = vw < 640;
  const isTablet = vw >= 640 && vw < 1024;

  // Responsive column count
  const visibleCols = isMobile ? 2 : isTablet ? 4 : 6;

  // TV dimensions
  const bezel    = isMobile ? 12 : isTablet ? 18 : 26;
  const tvRadius = isMobile ? 28 : isTablet ? 44 : 60;
  const shellPad = isMobile ? 16 : isTablet ? 32 : 56;
  const screenH  = isMobile ? 460 : isTablet ? 580 : 700;

  // Card fills full column width, portrait 9:16 ratio
  const screenW   = vw - shellPad * 2;
  const cardWidth  = Math.floor(screenW / visibleCols);
  const cardHeight = Math.round(cardWidth * (16 / 9));

  // rAF scroll offset
  const offsetRef = useRef(0);
  const [offset, setOffset] = useState(0);
  const lastTRef  = useRef<number>(0);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const tick = (ts: number) => {
      if (lastTRef.current)
        offsetRef.current += (SPEED * (ts - lastTRef.current)) / 1000;
      lastTRef.current = ts;
      setOffset(offsetRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section style={{
      width: "100%",
      background: "#f0efe9",
      fontFamily: "'Urbanist', sans-serif",
      paddingBottom: isMobile ? 48 : 80,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@400;700;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      {/* ── Heading ── */}
      <div style={{ textAlign: "center", padding: isMobile ? "40px 20px 32px" : "72px 20px 48px" }}>
        <h2 style={{
          fontSize: isMobile ? 30 : isTablet ? 44 : 58,
          fontWeight: 900,
          color: "#111",
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
        }}>
          Campaigns That Rewrote{" "}
          <span style={{ color: "#e8173a" }}>the Numbers</span>
        </h2>
      </div>

      {/* ── TV Shell ── */}
      <div style={{ margin: `0 ${shellPad}px`, position: "relative" }}>

        {/* Outer TV body */}
        <div style={{
          borderRadius: tvRadius + bezel,
          background: "linear-gradient(160deg, #3d3d3d 0%, #1c1c1c 45%, #0d0d0d 100%)",
          padding: bezel,
          boxShadow: [
            "0 0 0 2px rgba(255,255,255,0.07)",
            "0 10px 48px rgba(0,0,0,0.60)",
            "0 36px 90px rgba(0,0,0,0.42)",
            "inset 0 1px 0 rgba(255,255,255,0.13)",
            "inset 0 -2px 0 rgba(0,0,0,0.65)",
          ].join(", "),
          position: "relative",
        }}>

          {/* TV Screen */}
          <div style={{
            borderRadius: tvRadius,
            overflow: "hidden",
            height: screenH,
            position: "relative",
            background: "#000",
            boxShadow: [
              "inset 0 0 80px rgba(0,0,0,0.95)",
              "inset 0 0 0 1px rgba(0,0,0,0.9)",
            ].join(", "),
          }}>
            {/* Image columns */}
            <div style={{ display: "flex", width: "100%", height: "100%", overflow: "hidden" }}>
              {IMAGE_COLUMNS.slice(0, visibleCols).map((images, colIdx) => (
                <InfiniteColumn
                  key={colIdx}
                  images={images}
                  direction={colIdx % 2 === 0 ? "down" : "up"}
                  cardWidth={cardWidth}
                  cardHeight={cardHeight}
                  offset={offset}
                />
              ))}
            </div>

            {/* Screen-edge vignette */}
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none", zIndex: 4,
              background: "radial-gradient(ellipse at 50% 50%, transparent 46%, rgba(0,0,0,0.72) 100%)",
            }} />
          </div>

          {/* Bezel inner inset shadow */}
          <div style={{
            position: "absolute", inset: bezel, borderRadius: tvRadius,
            boxShadow: "inset 0 4px 28px rgba(0,0,0,0.85), inset 0 -2px 14px rgba(0,0,0,0.65)",
            pointerEvents: "none", zIndex: 6,
          }} />

          {/* Bezel top sheen */}
          <div style={{
            position: "absolute", top: 0, left: "12%", right: "12%", height: bezel,
            background: "linear-gradient(to bottom, rgba(255,255,255,0.11) 0%, transparent 100%)",
            borderRadius: `${tvRadius + bezel}px ${tvRadius + bezel}px 0 0`,
            pointerEvents: "none", zIndex: 7,
          }} />
        </div>

        {/* TV neck */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: -1 }}>
          <div style={{
            width: isMobile ? 64 : 108,
            height: isMobile ? 18 : 28,
            background: "linear-gradient(to bottom, #1e1e1e, #111)",
            boxShadow: "0 2px 10px rgba(0,0,0,0.45)",
          }} />
        </div>

        {/* TV base foot */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{
            width: isMobile ? 150 : 240,
            height: isMobile ? 10 : 16,
            background: "linear-gradient(to bottom, #222, #111)",
            borderRadius: "0 0 14px 14px",
            boxShadow: "0 6px 24px rgba(0,0,0,0.55)",
          }} />
        </div>
      </div>
    </section>
  );
}