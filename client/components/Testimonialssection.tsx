"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Testimonial {
  id: number;
  highlight: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    highlight: "The Best!",
    quote: " Boomsa brought structure to our entire digital marketing effort. Every channel finally feels connected and the results have been consistent month on month.",
    author: "Natalie Kingston",
    role: "Managing Partner",
    initials: "NK",
  },
  {
    id: 2,
    highlight: "Awesome!",
    quote: " We handed over our SEO and paid campaigns to Boomsa and within three months we saw a significant drop in cost per lead and a jump in qualified traffic.",
    author: "Natalie Kingston",
    role: "Managing Partner",
    initials: "NK",
  },
  {
    id: 3,
    highlight: "Excelent!",
    quote: " The creative output from Boomsa is consistently on brand and consistently high quality. Our social engagement has nearly doubled since we started working with them.",
    author: "Natalie Kingston",
    role: "Managing Partner",
    initials: "NK",
  },
  {
    id: 4,
    highlight: "Good!",
    quote: "What sets Boomsa apart is that they think like a business partner, not just a marketing vendor. Every recommendation they make is tied to growth.",
    author: "Natalie Kingston",
    role: "Managing Partner",
    initials: "NK",
  },
  
];

function useVisibleCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 600) setCount(1);
      else if (w < 960) setCount(2);
      else setCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visibleCount = useVisibleCount();
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;
  const maxIndex = Math.max(0, total - visibleCount);

  // Clamp when screen resizes
  useEffect(() => {
    setCurrent((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goTo = useCallback(
    (index: number) => setCurrent(Math.max(0, Math.min(index, maxIndex))),
    [maxIndex]
  );

  const next = useCallback(
    () => setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1)),
    [maxIndex]
  );

  const resetAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(next, 4000);
  }, [next]);

  useEffect(() => {
    resetAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [resetAuto]);

  const GAP = 20; // px

  return (
    <section
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "48px 5% 52px",
        boxSizing: "border-box",
        fontFamily: "'Questrial', sans-serif",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Questrial&family=Poppins:wght@400;500;600&display=swap');
        .ts * { box-sizing: border-box; }
        .ts-track-wrap { overflow: hidden; width: 100%; }
        .ts-track {
          display: flex;
          transition: transform 0.45s cubic-bezier(0.4,0,0.2,1);
          will-change: transform;
        }
        .ts-card {
          flex-shrink: 0;
          border: 0.5px solid rgba(19,19,19,0.25);
          border-radius: 14px;
          background: #fff;
          padding: 28px 26px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-height: 280px;
        }
        .ts-qbadge {
          width: 30px; height: 30px;
          border-radius: 50%;
          background: #030303;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ts-avatar {
          width: 48px; height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg,#1a1a1a 0%,#555 100%);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Poppins', sans-serif;
          font-weight: 600; font-size: 13px;
          flex-shrink: 0;
        }
        .ts-dot {
          border: none; padding: 0; cursor: pointer;
          border-radius: 4px; background: #131313; height: 8px;
          transition: width 0.3s ease, opacity 0.3s ease;
        }
        .ts-nav {
          border: none; cursor: pointer; border-radius: 50%;
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          font-size: 15px;
          transition: transform 0.15s ease;
        }
        .ts-nav:hover { transform: scale(1.08); }
        @media (max-width: 600px) {
          .ts-header { flex-direction: column !important; gap: 10px !important; }
        }
      `}</style>

      <div className="ts">
        {/* Header */}
        <div
          className="ts-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 36,
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontFamily: "'Questrial', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(44px, 7.5vw, 96px)",
                lineHeight: 1,
                color: "#030303",
              }}
            >
              Clients
              <br />
              Testimonials
            </h2>
            <p
              style={{
                margin: "16px 0 0",
                fontFamily: "'Questrial', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(14px, 2vw, 22px)",
                color: "rgba(19,19,19,0.68)",
                maxWidth: 500,
                lineHeight: 1.45,
              }}
            >
              Real results from real brands. Here is what our clients say about working with Boomsa.
              
              
            </p>
          </div>

          <span
            style={{
              fontFamily: "'Questrial', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(16px, 2vw, 28px)",
              color: "#D1212B",
              whiteSpace: "nowrap",
              paddingTop: 6,
              flexShrink: 0,
            }}
          >
            3x Revenue . 60Days
          </span>
        </div>

        {/* Track */}
        <div className="ts-track-wrap">
          <div
            className="ts-track"
            style={{
              gap: GAP,
              transform: `translateX(calc(-${current} * (${100 / visibleCount}% + ${GAP / visibleCount}px)))`,
            }}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="ts-card"
                style={{
                  width: `calc(${100 / visibleCount}% - ${(GAP * (visibleCount - 1)) / visibleCount}px)`,
                }}
              >
                {/* Quote badge */}
                <div className="ts-qbadge">
                  <svg width="13" height="11" viewBox="0 0 13 11" fill="none">
                    <path
                      d="M0 11V6.85C0 4.62.72 2.9 2.17 1.67 3.62.44 5.4 0 5.4 0l.9 1.12C5.08 1.57 4.08 2.32 3.62 3.37H5.4V11H0ZM7.2 11V6.85c0-2.23.72-3.95 2.17-5.18C10.82.44 12.6 0 12.6 0l.9 1.12c-1.22.45-2.22 1.2-2.68 2.25H12.6V11H7.2Z"
                      fill="white"
                    />
                  </svg>
                </div>

                {/* Quote text */}
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "clamp(12.5px, 1.15vw, 15px)",
                    lineHeight: 1.72,
                    color: "#030303",
                    flex: 1,
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{t.highlight}</span>
                  <span style={{ fontWeight: 400 }}>{t.quote}</span>
                </p>

                {/* Author */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div className="ts-avatar">{t.initials}</div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 600,
                        fontSize: "clamp(12.5px, 1.15vw, 15px)",
                        color: "#030303",
                        lineHeight: 1.2,
                      }}
                    >
                      {t.author}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 400,
                        fontSize: "clamp(10.5px, 1vw, 12.5px)",
                        color: "rgba(3,3,3,0.52)",
                        marginTop: 3,
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            marginTop: 28,
          }}
        >
          <button
            className="ts-nav"
            onClick={() => { goTo(current - 1); resetAuto(); }}
            style={{
              background: "transparent",
              border: "1.5px solid rgba(19,19,19,0.25)",
              color: "#030303",
            }}
            aria-label="Previous"
          >
            ←
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                className="ts-dot"
                onClick={() => { goTo(i); resetAuto(); }}
                style={{ width: i === current ? 22 : 8, opacity: i === current ? 1 : 0.15 }}
                aria-label={`Go to ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="ts-nav"
            onClick={() => { goTo(current + 1); resetAuto(); }}
            style={{
              background: "#030303",
              border: "1.5px solid #030303",
              color: "#fff",
            }}
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}