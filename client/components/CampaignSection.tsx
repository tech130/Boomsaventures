import { useEffect, useRef, useState } from "react";

// ─── video data ───────────────────────────────────────────────────────────────
const VIDEO_DATA: string[][] = [
  [
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
  ],
  [
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
  ],
  [
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
  ],
  [
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
  ],
  [
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
  ],
  [
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://www.w3schools.com/html/mov_bbb.mp4",
  ],
];

const COL_LABELS = [
  "Brand Lift +240%",
  "2.4M Reach",
  "CTR 8.7%",
  "ROAS 14×",
  "Engagement +320%",
  "Sales +180%",
];

// ─── layout ───────────────────────────────────────────────────────────────────
interface Layout {
  cols: number;
  cardW: number;
  cardH: number;
  br: number;
  outline: number;
}

function getLayout(w: number): Layout {
  if (w < 480)  return { cols: 3, cardW: 110, cardH: 190, br: 16, outline: 15 };
  if (w < 768)  return { cols: 4, cardW: 140, cardH: 245, br: 24, outline: 15 };
  if (w < 1024) return { cols: 5, cardW: 170, cardH: 295, br: 36, outline: 15 };
  return               { cols: 6, cardW: 200, cardH: 355, br: 48, outline: 15 };
}

// ─── Video Card ───────────────────────────────────────────────────────────────
//
// ROOT CAUSE OF THE BUG:
// The panel wrapper uses CSS `transform: scaleX(0.03) scaleY(0.02)` at start.
// Browsers compute IntersectionObserver ratios on the *visual* bounding box,
// which is nearly zero when scaled down. So play() was always rejected.
//
// FIX: Remove IntersectionObserver entirely. Play all videos immediately on
// mount. Muted + loop videos are low-cost and this is the standard approach
// used by every major landing page with background video grids.
//
function VideoCard({
  src,
  w,
  h,
  label,
}: {
  src: string;
  w: number;
  h: number;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // React has a known bug: the `muted` JSX prop sets the DOM *property*
    // but NOT the HTML *attribute*. Browsers check the attribute for autoplay
    // policy. We must set both explicitly.
    el.muted = true;
    (el as any).defaultMuted = true;
    el.loop = true;
    el.playsInline = true;
    el.setAttribute("muted", "");
    el.setAttribute("loop", "");
    el.setAttribute("playsinline", "");

    // Attempt to play. On failure (e.g. strict mobile autoplay policy),
    // register a one-time user-gesture listener to retry.
    const attemptPlay = () => {
      el.play().catch(() => {
        const onGesture = () => {
          el.play().catch(() => {});
        };
        document.addEventListener("click",      onGesture, { once: true });
        document.addEventListener("touchstart", onGesture, { once: true });
        document.addEventListener("keydown",    onGesture, { once: true });
      });
    };

    // Wait until the browser has buffered enough to play
    if (el.readyState >= 2) {
      attemptPlay();
    } else {
      el.addEventListener("canplay", attemptPlay, { once: true });
    }

    return () => {
      el.removeEventListener("canplay", attemptPlay);
    };
  }, [src]);

  const bezel    = Math.round(w * 0.065);
  const fontSize = Math.max(9, Math.round(w * 0.062));

  return (
    <div
      style={{
        width: w,
        height: h,
        flexShrink: 0,
        background:
          "linear-gradient(155deg,#3c3c3c 0%,#1c1c1c 55%,#0e0e0e 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: bezel,
          borderRadius: Math.round(bezel * 0.5),
          overflow: "hidden",
          background: "#000",
          boxShadow: "inset 0 0 16px rgba(0,0,0,0.95)",
        }}
      >
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: "saturate(1.08) contrast(1.06) brightness(0.9)",
          }}
        />
        {/* CRT scanlines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.16) 2px,rgba(0,0,0,0.16) 4px)",
            mixBlendMode: "multiply",
          }}
        />
        {/* Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse at 50% 50%,transparent 52%,rgba(0,0,0,0.6) 100%)",
          }}
        />
        {/* Bottom fade for label */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(to top,rgba(0,0,0,0.72) 0%,transparent 42%)",
          }}
        />
        <span
          style={{
            position: "absolute",
            bottom: 8,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize,
            fontWeight: 700,
            color: "rgba(255,255,255,0.9)",
            fontFamily: "'Urbanist',sans-serif",
            letterSpacing: "0.01em",
            lineHeight: 1.25,
            padding: "0 4px",
            pointerEvents: "none",
            textShadow: "0 1px 4px rgba(0,0,0,0.9)",
          }}
        >
          {label}
        </span>
      </div>
      {/* Glass sheen */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "55%",
          height: "28%",
          background:
            "linear-gradient(135deg,rgba(255,255,255,0.055) 0%,transparent 60%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

// ─── Seamless scrolling column ────────────────────────────────────────────────
function ScrollColumn({
  videos,
  label,
  direction,
  offset,
  cardW,
  cardH,
}: {
  videos: string[];
  label: string;
  direction: "up" | "down";
  offset: number;
  cardW: number;
  cardH: number;
}) {
  const singleListH = cardH * videos.length;
  const loopH       = singleListH;
  const wrapped     = ((offset % loopH) + loopH) % loopH;
  const baseOffset  = -singleListH;
  const ty =
    direction === "down" ? baseOffset + wrapped : baseOffset - wrapped;
  const items = [...videos, ...videos, ...videos];

  return (
    <div
      style={{ width: cardW, height: "100%", overflow: "hidden", flexShrink: 0 }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 0,
          transform: `translateY(${ty}px)`,
          willChange: "transform",
        }}
      >
        {items.map((src, i) => (
          <VideoCard key={i} src={src} w={cardW} h={cardH} label={label} />
        ))}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function CampaignSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [winW, setWinW] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [winH, setWinH] = useState(() =>
    typeof window !== "undefined" ? window.innerHeight : 800
  );
  const [scrollP, setScrollP] = useState(0);
  const [offset, setOffset]   = useState(0);

  const rafRef   = useRef<number>(0);
  const lastTRef = useRef<number>(0);
  const SPEED    = 0.45;

  useEffect(() => {
    const fn = () => {
      setWinW(window.innerWidth);
      setWinH(window.innerHeight);
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => {
    const tick = (ts: number) => {
      if (lastTRef.current) {
        setOffset((p) => p + SPEED * (ts - lastTRef.current));
      }
      lastTRef.current = ts;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const fn = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect    = el.getBoundingClientRect();
      const vh      = window.innerHeight;
      const scrolled = vh - rect.top;
      const range   = vh * 2.4;
      const p       = Math.max(0, Math.min(1, scrolled / range));
      setScrollP(p);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isMobile  = winW < 768;
  const layout    = getLayout(winW);
  const activeCols = Math.min(layout.cols, VIDEO_DATA.length);

  const HEADING_H = 80;
  const DOTS_H    = 32;
  const GAP       = 20;
  const PADDING_V = 48;

  const panelH =
    Math.max(200, winH - HEADING_H - DOTS_H - GAP * 2 - PADDING_V + 120);

  const rawCardH     = layout.cardH;
  const cardsVisible = Math.round(panelH / rawCardH);
  const cardH        = Math.round(panelH / Math.max(1, cardsVisible));

  const totalW = Math.min(layout.cardW * activeCols * 1.2, winW - 8);
  const colW   = Math.floor(totalW / activeCols);

  const eased   = 1 - Math.pow(1 - scrollP, 2.2);
  const scaleX  = 0.03 + eased * 0.97;
  const scaleY  = 0.02 + eased * 0.98;
  const opacity = Math.min(1, eased * 2);

  const headingEased      = Math.max(0, Math.min(1, (scrollP - 0.1) / 0.6));
  const headingOpacity    = headingEased;
  const headingTranslateY = (1 - headingEased) * 20;

  const scrollHeight = isMobile ? "180vh" : "300vh";

  return (
    <div
      style={{
        fontFamily: "'Urbanist','Inter',sans-serif",
        background: "#eeede7",
        minHeight: scrollHeight,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@400;600;700;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      <div ref={sectionRef} style={{ position: "relative", height: scrollHeight }}>
        <div
          style={{
            position: "sticky",
            top: 0,
            height: isMobile ? "100vh" : "125vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingTop: "clamp(20px, 4vh, 40px)",
            paddingBottom: "clamp(8px, 2vh, 24px)",
            gap: GAP,
            overflow: "hidden",
          }}
        >
          {/* Heading */}
          <h2
            style={{
              textAlign: "center",
              color: "#111",
              fontSize: "clamp(20px,4vw,54px)",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-.03em",
              maxWidth: 820,
              zIndex: 2,
              opacity: headingOpacity,
              transform: `translateY(${headingTranslateY}px)`,
              flexShrink: 0,
            }}
          >
            Campaigns That&nbsp;Rewrote&nbsp;the&nbsp;Numbers
          </h2>

          {/* Video panel */}
          <div
            style={{
              background: "#1a1a1a",
              borderRadius: layout.br,
              border: `${layout.outline}px solid rgba(0,0,0,0.55)`,
              width: totalW,
              height: panelH,
              overflow: "hidden",
              display: "flex",
              alignItems: "stretch",
              justifyContent: "center",
              gap: 0,
              padding: 0,
              zIndex: 2,
              transform: `scaleX(${scaleX}) scaleY(${scaleY})`,
              opacity,
              transformOrigin: "top center",
              willChange: "transform, opacity",
              flexShrink: 0,
            }}
          >
            {VIDEO_DATA.slice(0, activeCols).map((videos, colIdx) => (
              <ScrollColumn
                key={colIdx}
                videos={videos}
                label={COL_LABELS[colIdx] ?? `Campaign ${colIdx + 1}`}
                direction={colIdx % 2 === 0 ? "down" : "up"}
                offset={offset}
                cardW={colW}
                cardH={cardH}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}