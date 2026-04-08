"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Orb { color: string; size: string; top: string; left: string; opacity: number; }
interface CardData {
  subtitle: string;
  desc: string;
  num: string;
  label: string;
  img: string;
  orbs: Orb[];
}

const STATIC_TITLE = "Channel Strategy & Planning";

const CARDS: CardData[] = [
  {
    subtitle: "Discovery & Strategy",
    desc: "We study your market, map your audience, and build a channel strategy across SEO, social, paid, and creative before a single campaign goes live.",
    num: "01", label: "Discovery & Strategy",
    img: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/serv1.png",
    orbs: [
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
    ],
  },
  {
    subtitle: "Website & Digital Foundation",
    desc: "A high-performance website is where every campaign lands. We build fast, conversion-ready websites that are SEO-optimised and built to turn visitors into customers.",
    num: "02", label: "Website & Digital Foundation",
    img: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/serv2.png",
    orbs: [
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
    ],
  },
  {
    subtitle: "Content, Creative & Influence",
    desc: "We produce brand-aligned creatives and connect you with the right influencers to build authentic reach across every platform your audience is on.",
    num: "03", label: "Content, Creative & Influence",
    img: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/serv3.png",
    orbs: [
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
    ],
  },
  {
    subtitle: "Campaign Activation & Advertising",
    desc: "Paid search, paid social, programmatic, SMO. Every channel activated with intent, managed in real time, and optimised for performance.",
    num: "04", label: "SEO & Organic",
    img: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/serv4.png",
    orbs: [
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
    ],
  },
  {
    subtitle: "Reporting & Growth Planning",
    desc: "Clear monthly reporting with honest attribution, performance insights, and the next strategic move always mapped out ahead of time.",
    num: "05", label: "Reporting & Growth Planning",
    img: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/serv5.png",
    orbs: [
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
    ],
  },
  {
    subtitle: "Reporting & Growth Planning",
    desc: "Customer journey automation, segmentation strategy, and loyalty programmes that maximise lifetime value.",
    num: "05", label: "CRM & Retention",
    img: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/serv5.png",
    orbs: [
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
      { color: "#cf000c", size: "100%", top: "20%", left: "-15%", opacity: 0.9 },
    ],
  },
];

/** Shared image + number + label layout for the right panel */
function RightPanelContent({ card, isMobile }: { card: CardData; isMobile: boolean }) {
  return (
    <>
      <div style={{ flex: "1 1 0", borderRadius: "clamp(16px,2.5vw,43px)", overflow: "hidden", background: "rgba(255,255,255,0.1)" }}>
        <img src={card.img} alt={card.label} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </div>
      {/* Bottom num + label bar — on mobile pull it up with a negative margin */}
      <div style={{
        display: "flex",
        gap: "clamp(6px,1vw,10px)",
        height: "clamp(80px,10vw,137px)",
        flexShrink: 0,
        marginBottom: isMobile ? "8px" : "0",
      }}>
        <div style={{ width: "clamp(70px,8vw,126px)", flexShrink: 0, background: "rgba(225,225,225,0.6)", borderRadius: "clamp(16px,2.5vw,40px)", display: "flex", alignItems: "center", justifyContent: "center", color: "#131313", fontFamily: "'Poppins',sans-serif", fontSize: "clamp(1.8rem,3.5vw,4rem)" }}>
          {card.num}
        </div>
        <div style={{ flex: "1 1 0", background: "rgba(225,225,225,0.6)", borderRadius: "clamp(16px,2.5vw,40px)", display: "flex", alignItems: "center", padding: "0 clamp(12px,2vw,30px)", color: "#131313", fontFamily: "'Questrial',sans-serif", fontSize: "clamp(1rem,2.2vw,3.25rem)", lineHeight: 1.1 }}>
          {card.label}
        </div>
      </div>
    </>
  );
}

export default function StickyScrollCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timerRef   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex,   setPrevIndex]   = useState<number | null>(null);
  const [animating,   setAnimating]   = useState(false);
  const [dotsVisible, setDotsVisible] = useState(false);
  const [scrollDir, setScrollDir]     = useState<"down" | "up">("down");

  // ── Mobile detection ──────────────────────────────────────────────────────
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 700);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // On mobile show only 5 cards; on desktop show all 6
  const ACTIVE_CARDS  = isMobile ? CARDS.slice(0, 5) : CARDS;
  const N             = ACTIVE_CARDS.length;
  const SCROLL_SLOTS  = N - 1;
  // ─────────────────────────────────────────────────────────────────────────

  const calculate = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;

    const currentScrollY = window.scrollY;
    const dir: "down" | "up" = currentScrollY >= lastScrollY.current ? "down" : "up";
    lastScrollY.current = currentScrollY;
    setScrollDir(dir);

    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const scrolled   = (window.scrollY - sectionTop) / window.innerHeight;

    setDotsVisible(scrolled >= 0 && scrolled < SCROLL_SLOTS);

    const next = Math.max(0, Math.min(N - 1, Math.round(Math.max(0, scrolled))));

    setActiveIndex((cur) => {
      if (next !== cur) {
        setPrevIndex(cur);
        setAnimating(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => { setAnimating(false); setPrevIndex(null); }, 530);
        return next;
      }
      return cur;
    });
  }, [N, SCROLL_SLOTS]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", calculate, { passive: true });
    window.addEventListener("resize", calculate);
    calculate();
    return () => {
      window.removeEventListener("scroll", calculate);
      window.removeEventListener("resize", calculate);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [calculate]);

  const scrollToCard = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.max(0, i) * window.innerHeight, behavior: "smooth" });
  };

  const active = ACTIVE_CARDS[Math.min(activeIndex, N - 1)];
  const prev   = prevIndex !== null ? ACTIVE_CARDS[prevIndex] : null;

  const innerPad = "clamp(10px,1.5vw,20px)";

  const rightInAnim  = scrollDir === "down" ? "rightInDown"  : "rightInUp";
  const rightOutAnim = scrollDir === "down" ? "rightOutDown" : "rightOutUp";
  const leftInAnim   = scrollDir === "down" ? "leftInDown"   : "leftInUp";
  const leftOutAnim  = scrollDir === "down" ? "leftOutDown"  : "leftOutUp";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Questrial&display=swap');

        @keyframes leftInDown  { from { opacity:0; transform:translateY(26px);   } to { opacity:1; transform:translateY(0);     } }
        @keyframes leftOutDown { from { opacity:1; transform:translateY(0);      } to { opacity:0; transform:translateY(-22px); } }
        @keyframes leftInUp    { from { opacity:0; transform:translateY(-26px);  } to { opacity:1; transform:translateY(0);     } }
        @keyframes leftOutUp   { from { opacity:1; transform:translateY(0);      } to { opacity:0; transform:translateY(22px);  } }

        @keyframes rightInDown  { from { transform:translateY(103%);  } to { transform:translateY(0);    } }
        @keyframes rightOutDown { from { transform:translateY(0);     } to { transform:translateY(-103%); } }
        @keyframes rightInUp    { from { transform:translateY(-103%); } to { transform:translateY(0);    } }
        @keyframes rightOutUp   { from { transform:translateY(0);     } to { transform:translateY(103%);  } }

        .left-in-down   { animation: leftInDown   0.44s cubic-bezier(0.22,1,0.36,1) forwards; }
        .left-out-down  { animation: leftOutDown  0.44s cubic-bezier(0.22,1,0.36,1) forwards; }
        .left-in-up     { animation: leftInUp     0.44s cubic-bezier(0.22,1,0.36,1) forwards; }
        .left-out-up    { animation: leftOutUp    0.44s cubic-bezier(0.22,1,0.36,1) forwards; }

        .right-in-down  { animation: rightInDown  0.52s cubic-bezier(0.22,1,0.36,1) forwards; }
        .right-out-down { animation: rightOutDown 0.52s cubic-bezier(0.22,1,0.36,1) forwards; }
        .right-in-up    { animation: rightInUp    0.52s cubic-bezier(0.22,1,0.36,1) forwards; }
        .right-out-up   { animation: rightOutUp   0.52s cubic-bezier(0.22,1,0.36,1) forwards; }

        @media (max-width: 700px) {
          .ssc-body  { flex-direction: column !important; }

          /* ── FIX 1: top static title — smaller on mobile ── */
          .ssc-title {
            font-size: clamp(1.5rem, 6vw, 2rem) !important;
          }

          .ssc-right {
            width: 100% !important;
            height: 55% !important;
            min-height: 260px;
            /* ── FIX 2: lift the right panel up so the num/label bar is visible ── */
            margin-top: -12px !important;
            padding-bottom: 6px !important;
          }
          .ssc-right img {
            object-fit: cover;
            height: 100% !important;
          }
        }
      `}</style>

      <div ref={sectionRef} style={{ position: "relative", height: `${SCROLL_SLOTS * 100}vh` }}>
        <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

          {/* Card shell */}
          <div style={{
            position: "absolute", inset: 0,
            borderRadius: "clamp(20px,4vw,80px)",
            background: "#131313",
            overflow: "hidden",
            display: "flex",
            padding: innerPad,
          }}>

            {/* Orbs */}
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "inherit", pointerEvents: "none", zIndex: 0 }}>
              {active.orbs.map((orb, i) => (
                <div key={`${activeIndex}-${i}`} style={{ position: "absolute", borderRadius: "50%", width: orb.size, height: orb.size, background: orb.color, top: orb.top, left: orb.left, opacity: orb.opacity, filter: "blur(120px)", transition: "all 0.7s ease" }} />
              ))}
            </div>

            {/* Body */}
            <div className="ssc-body" style={{ position: "relative", zIndex: 1, display: "flex", width: "100%", height: "100%", gap: "clamp(12px,2vw,24px)" }}>

              {/* ── LEFT ── */}
              <div style={{ flex: "1 1 0", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "clamp(12px,2.5vw,20px) clamp(16px,3vw,50px)", overflow: "hidden" }}>

                {/* Static top title — class added for mobile font override */}
                <p className="ssc-title" style={{ fontFamily: "'questrial',sans-serif", fontWeight: 500, fontSize: "clamp(4.4rem,8.2vw,3.25rem)", lineHeight: 1.1, color: "#fff", maxWidth: 440, margin: 0 }}>
                  {STATIC_TITLE}
                </p>

                {/* Animated bottom block */}
                <div style={{ position: "relative", overflow: "hidden", minHeight: "clamp(130px,22vh,270px)" }}>

                  {/* Exit */}
                  {animating && prev && (
                    <div
                      key={`lo-${prevIndex}-${scrollDir}`}
                      className={`left-out-${scrollDir}`}
                      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 14 }}
                    >
                      <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 500, fontSize: "clamp(1.2rem,2.5vw,3.25rem)", lineHeight: 1.1, color: "#fff", maxWidth: 440, margin: 0 }}>{prev.subtitle}</p>
                      <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 400, fontSize: "clamp(0.85rem,1.3vw,1.5rem)", lineHeight: 1.5, color: "rgba(255,255,255,0.9)", maxWidth: 440, margin: 0 }}>{prev.desc}</p>
                    </div>
                  )}

                  {/* Enter */}
                  <div
                    key={`li-${activeIndex}-${scrollDir}`}
                    className={animating ? `left-in-${scrollDir}` : ""}
                    style={{ display: "flex", flexDirection: "column", gap: 14 }}
                  >
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 500, fontSize: "clamp(1.2rem,2.5vw,3.25rem)", lineHeight: 1.1, color: "#fff", maxWidth: 440, margin: 0 }}>{active.subtitle}</p>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 400, fontSize: "clamp(0.85rem,1.3vw,1.5rem)", lineHeight: 1.5, color: "rgba(255,255,255,0.9)", textTransform: "capitalize", maxWidth: 440, margin: 0 }}>{active.desc}</p>
                  </div>
                </div>
              </div>

              {/* ── RIGHT ── */}
              <div
                className="ssc-right"
                style={{
                  width: "clamp(260px,42%,744px)",
                  flexShrink: 0,
                  borderRadius: "clamp(20px,3vw,63px)",
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.06)",
                  padding: innerPad,
                  position: "relative",
                }}
              >
                {/* Outgoing */}
                {animating && prev && (
                  <div
                    key={`ro-${prevIndex}-${scrollDir}`}
                    className={`right-out-${scrollDir}`}
                    style={{ position: "absolute", inset: innerPad, display: "flex", flexDirection: "column", gap: "clamp(8px,1.5vw,20px)" }}
                  >
                    <RightPanelContent card={prev} isMobile={isMobile} />
                  </div>
                )}

                {/* Incoming */}
                <div
                  key={`ri-${activeIndex}-${scrollDir}`}
                  className={animating ? `right-in-${scrollDir}` : ""}
                  style={{ position: "absolute", inset: innerPad, display: "flex", flexDirection: "column", gap: "clamp(8px,1.5vw,20px)" }}
                >
                  <RightPanelContent card={active} isMobile={isMobile} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}