import { useEffect, useRef, useState } from "react";

// --- Counter Hook ---
function useCountUp(target: string, duration: number, triggered: boolean) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!triggered) return;

    const match = target.match(/^(-?)(\d+\.?\d*)(.*)$/);
    if (!match) { setDisplay(target); return; }

    const negative = match[1] === "-";
    const numericValue = parseFloat(match[2]);
    const suffix = match[3];
    const isDecimal = match[2].includes(".");
    const decimalPlaces = isDecimal ? match[2].split(".")[1].length : 0;

    let startTime: number | null = null;
    let animFrame: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericValue;
      const formatted = isDecimal
        ? current.toFixed(decimalPlaces)
        : Math.floor(current).toString();
      setDisplay(`${negative ? "-" : ""}${formatted}${suffix}`);
      if (progress < 1) animFrame = requestAnimationFrame(step);
    };

    animFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animFrame);
  }, [triggered, target, duration]);

  return display;
}

// --- Single Stat ---
function AnimatedStat({
  value,
  label,
  delay,
  triggered,
}: {
  value: string;
  label: string;
  delay: number;
  triggered: boolean;
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!triggered) return;
    const t = setTimeout(() => setActive(true), delay);
    return () => clearTimeout(t);
  }, [triggered, delay]);

  const display = useCountUp(value, 1800, active);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        opacity: active ? 1 : 0,
        transform: active ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease, transform 0.5s ease`,
      }}
    >
      <span
        style={{
          fontFamily: "'Questrial', sans-serif",
          fontSize: "clamp(28px, 4vw, 44px)",
          color: "#131313",
          lineHeight: 1,
        }}
      >
        {display}
      </span>
      <span
        style={{
          fontFamily: "'Urbanist', sans-serif",
          fontSize: "clamp(12px, 1.3vw, 14px)",
          color: "rgba(19,19,19,0.5)",
          fontWeight: 500,
        }}
      >
        {label}
      </span>
    </div>
  );
}

// --- Stats ---
const stats = [
  { value: "3.2×", label: "Avg. ROAS" },
  { value: "6M+", label: "Monthly Reach" },
  { value: "-38%", label: "Cost Per Lead" },
  { value: "200+", label: "Campaigns Managed" },
];

// --- Main Section ---
export default function WhyBoomsaSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Questrial&family=Urbanist:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .why-section * { box-sizing: border-box; margin: 0; padding: 0; }
        .why-section {
          background: #ffffff;
          padding: clamp(48px, 7vw, 96px) clamp(20px, 7vw, 96px);
          font-family: 'Questrial', sans-serif;
        }
        .why-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: clamp(40px, 5vw, 64px);
        }
        .why-top {
          display: flex;
          align-items: center;
          gap: clamp(32px, 5vw, 64px);
          flex-wrap: wrap;
        }
        .why-text {
          flex: 1 1 320px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .why-badge {
          display: inline-flex;
          align-items: center;
          background: #f2f2f2;
          border-radius: 999px;
          padding: 6px 16px;
          font-family: 'Urbanist', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #131313;
          width: fit-content;
        }
        .why-heading {
          font-family: 'Questrial', sans-serif;
          font-size: clamp(36px, 5vw, 58px);
          font-weight: 400;
          color: #131313;
          line-height: 1.1;
        }
        .why-desc {
          font-family: 'Urbanist', sans-serif;
          font-size: clamp(14px, 1.5vw, 16px);
          color: rgba(19,19,19,0.6);
          line-height: 1.7;
          max-width: 360px;
        }
        .why-image-wrap {
          flex: 1 1 320px;
          border-radius: 24px;
          overflow: hidden;
          aspect-ratio: 16 / 10;
          background: #c0522a;
        }
        .why-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        // .why-stats {
        //   display: grid;
        //   grid-template-columns: repeat(4, 1fr);
        //   gap: clamp(16px, 3vw, 32px);
        //   border: 2px solid rgba(19,19,19,0.1);
        //   padding-top: clamp(32px, 4vw, 48px);
        //   background: #cecbcb;
        //   border-radius:20px;
          
        // }


       .why-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(20px, 3vw, 36px);
 width: 100%;
margin: 0 auto;
  padding: clamp(26px, 4vw, 16px);
  border: 2px solid rgba(19,19,19,0.1);
  background: #ffffff;
  border-radius: 20px;
  justify-items: center;
  align-items: center;   /* ⭐ vertical centering */
}
        @media (max-width: 768px) {
          .why-top { flex-direction: column; }
          .why-image-wrap { width: 100%; flex: unset; }
          .why-stats { grid-template-columns: repeat(2, 1fr); gap: 28px 20px; }
        }
      `}</style>

      <section className="why-section">
        <div className="why-inner">

          {/* Top: Text + Image */}
          <div className="why-top">
            <div className="why-text">
              <span className="why-badge">Why BOOMSA</span>
              <h2 className="why-heading">
                Built for Scale.<br />Backed by Data.
              </h2>
              <p className="why-desc">
                We don't offer services in silos. Every channel we manage is connected to a bigger strategy, a shared goal, and one performance framework. You get the full picture, every time.
              </p>
            </div>
            <div className="why-image-wrap">
              <img
                src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ser11.png"
                alt="BOOMSA — Built for Scale"
              />
            </div>
          </div>

          {/* Animated Stats */}
          <div className="why-stats" ref={statsRef}>
            {stats.map((stat, i) => (
              <AnimatedStat
                key={stat.label}
                value={stat.value}
                label={stat.label}
                delay={i * 150}
                triggered={triggered}
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}