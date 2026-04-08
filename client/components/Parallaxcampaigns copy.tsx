import { useEffect, useRef, useState } from "react";

const VIDEO_DATA: string[][] = [
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/043.+DEMON+SLAYER+IN+CONCERT+TRAILER+-+16x9.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/25_PB_PNC_V_Diwali+OLV_30s_SA_h5_16+x+9.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/28+Greengate%2C+New+Epping+9x16+FINALr1.mov",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/41435+-+ZV+Member+Acquisition+2025+-+Korean+-+15+Sec+(2.0).mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/AMG2543_02.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/ATEEZ26_916-15-OSN.mp4",
  ],
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/AU21-P00002495-05_VIC-RETURNS_15SEC_CALD_16x9_UNDER50_PUNJABI_01_M.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/CA01080+Creatives.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/MAHINDRAXUV700Ebony30.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/McCain_FOTW_30s_16x9_ENG.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Nanna+Stop+Party.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/NYC_15sec_Video.mp4",
  ],
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/PCAU_TACTICAL_30_16x9_v4+(1).mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Q4+15+1080x1920_CLEAN.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Viet+Video+CC29745-1+VIET+SUB_MCDB0007T115_Online.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Walmart+FY26-2025+Diwali+15s+OLV.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Werriwa+COSHLTH30_web.mp4",
  ],
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/043.+DEMON+SLAYER+IN+CONCERT+TRAILER+-+16x9.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/25_PB_PNC_V_Diwali+OLV_30s_SA_h5_16+x+9.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/28+Greengate%2C+New+Epping+9x16+FINALr1.mov",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/41435+-+ZV+Member+Acquisition+2025+-+Korean+-+15+Sec+(2.0).mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/AMG2543_02.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/ATEEZ26_916-15-OSN.mp4",
  ],
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/AU21-P00002495-05_VIC-RETURNS_15SEC_CALD_16x9_UNDER50_PUNJABI_01_M.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/CA01080+Creatives.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/MAHINDRAXUV700Ebony30.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/McCain_FOTW_30s_16x9_ENG.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Nanna+Stop+Party.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/NYC_15sec_Video.mp4",
  ],
  [
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/PCAU_TACTICAL_30_16x9_v4+(1).mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Q4+15+1080x1920_CLEAN.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Viet+Video+CC29745-1+VIET+SUB_MCDB0007T115_Online.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Walmart+FY26-2025+Diwali+15s+OLV.mp4",
    "https://billiontags-media.s3.ap-south-1.amazonaws.com/creatives/Werriwa+COSHLTH30_web.mp4",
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

function safePlay(el: HTMLVideoElement) {
  el.muted = true;
  el.volume = 0;
  el.play().catch(() => {
    setTimeout(() => {
      el.muted = true;
      el.volume = 0;
      el.play().catch(() => {});
    }, 200);
  });
}

// ─── VideoCard ────────────────────────────────────────────────────────────────
// panelVisible is the single source of truth — avoids IntersectionObserver
// firing on scaled-to-zero cards which caused the original play failure.
function VideoCard({
  src,
  w,
  h,
  label,
  panelVisible,
}: {
  src: string;
  w: number;
  h: number;
  label: string;
  panelVisible: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  // Set muted imperatively on mount (React JSX muted prop is a known bug —
  // it sets the HTML attribute but NOT the DOM property browsers check)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.volume = 0;
    return () => { el.pause(); };
  }, []);

  // Play / pause driven by whether the panel is scaled in and visible
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (panelVisible) {
      el.muted = true;
      el.volume = 0;
      if (el.readyState >= 2) {
        safePlay(el);
      } else {
        const onCanPlay = () => safePlay(el);
        el.addEventListener("canplay", onCanPlay, { once: true });
        el.load();
        return () => el.removeEventListener("canplay", onCanPlay);
      }
    } else {
      el.pause();
    }
  }, [panelVisible]);

  const bezel = Math.round(w * 0.065);
  const fontSize = Math.max(9, Math.round(w * 0.062));

  return (
    <div
      style={{
        width: w,
        height: h,
        flexShrink: 0,
        background: "linear-gradient(155deg,#3c3c3c 0%,#1c1c1c 55%,#0e0e0e 100%)",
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
        {/*
          muted + playsInline as JSX props AND set imperatively via ref.
          preload="auto" starts buffering immediately so data is ready
          by the time panelVisible flips true.
        */}
        <video
          ref={ref}
          src={src}
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: "saturate(1.08) contrast(1.06) brightness(0.9)",
            
          }}
        />
        {/* scanline */}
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
        {/* vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse at 50% 50%,transparent 52%,rgba(0,0,0,0.6) 100%)",
          }}
        />
        {/* bottom fade */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "linear-gradient(to top,rgba(0,0,0,0.72) 0%,transparent 42%)",
          }}
        />
        {/* label */}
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
      {/* glare */}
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

// ─── ScrollColumn ─────────────────────────────────────────────────────────────
function ScrollColumn({
  videos,
  label,
  direction,
  offset,
  cardW,
  cardH,
  panelVisible,
}: {
  videos: string[];
  label: string;
  direction: "up" | "down";
  offset: number;
  cardW: number;
  cardH: number;
  panelVisible: boolean;
}) {
  const singleListH = cardH * videos.length;
  const loopH = singleListH;
  const wrapped = ((offset % loopH) + loopH) % loopH;
  const baseOffset = -singleListH;
  const ty = direction === "down" ? baseOffset + wrapped : baseOffset - wrapped;
  const items = [...videos, ...videos, ...videos];

  return (
    <div style={{ width: cardW, height: "100%", overflow: "hidden", flexShrink: 0 }}>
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
          <VideoCard
            key={i}
            src={src}
            w={cardW}
            h={cardH}
            label={label}
            panelVisible={panelVisible}
          />
        ))}
      </div>
    </div>
  );
}

// ─── CampaignSection ──────────────────────────────────────────────────────────
export default function CampaignSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);

  const [winW, setWinW] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [winH, setWinH] = useState(() =>
    typeof window !== "undefined" ? window.innerHeight : 800
  );
  const [scrollP,      setScrollP]      = useState(0);
  const [offset,       setOffset]       = useState(0);
  // Single flag that tells every VideoCard when it's safe and meaningful to play.
  // Only flips true once the panel has eased past ~50% of its scale-in animation.
  const [panelVisible, setPanelVisible] = useState(false);

  const rafRef   = useRef<number>(0);
  const lastTRef = useRef<number>(0);
  const SPEED    = 0.45;

  useEffect(() => {
    const fn = () => { setWinW(window.innerWidth); setWinH(window.innerHeight); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => {
    const tick = (ts: number) => {
      if (lastTRef.current) setOffset((p) => p + SPEED * (ts - lastTRef.current));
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
      // Flip panelVisible once the panel is meaningfully scaled in (~50%)
      const eased = 1 - Math.pow(1 - p, 2.2);
      if (eased > 0.5) setPanelVisible(true);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Fallback: if page loads already scrolled past the section, IO catches it
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && entry.intersectionRatio > 0.1) setPanelVisible(true); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isMobile   = winW < 768;
  const layout     = getLayout(winW);
  const activeCols = Math.min(layout.cols, VIDEO_DATA.length);

  const HEADING_H = 80;
  const DOTS_H    = 32;
  const GAP       = 20;
  const PADDING_V = 48;

  const panelH = Math.max(200, winH - HEADING_H - DOTS_H - GAP * 2 - PADDING_V + 120);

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

          <div
            ref={panelRef}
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
                panelVisible={panelVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}