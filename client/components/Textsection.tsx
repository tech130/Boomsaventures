import { useEffect, useRef, useState, useCallback } from "react";

function ArrowIcon() {
  return (
    <div className="relative flex items-center justify-center flex-shrink-0 w-[30px] h-[30px]">
      <div className="absolute inset-0 rounded-full bg-[#E7E7E7]/10" />
      <svg className="relative z-10" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M13.4747 8.9341L7.54387 14.8649L6.56933 13.8904L12.5002 7.95957H7.27278V6.58136H14.8529V14.1615H13.4747V8.9341Z"
          fill="white"
        />
      </svg>
    </div>
  );
}

const TARGET_TEXT = "Grow Faster";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";
const DECODE_DURATION = 1000;

function useDecodeOnVisible(target: string, decodeMs: number) {
  const [display, setDisplay] = useState(target);
  // Observe the text span itself, not the whole section
  const textRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);
  const hasRun = useRef(false);

  const runDecode = useCallback(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const start = performance.now();
    const len = target.length;

    function frame(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / decodeMs, 1);
      const revealedCount = Math.floor(progress * len);

      setDisplay(
        target
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealedCount) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        setDisplay(target);
      }
    }

    rafRef.current = requestAnimationFrame(frame);
  }, [target, decodeMs]);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runDecode();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [runDecode]);

  return { display, textRef };
}

export function TextSection() {
  const { display, textRef } = useDecodeOnVisible(TARGET_TEXT, DECODE_DURATION);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&family=Urbanist:wght@600&display=swap');

        @keyframes gradientFlow {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .gradient-text {
          background: linear-gradient(
            90deg,
            #ff0000 0%,
            #ff4400 20%,
            #ff8800 40%,
            #ffcc00 50%,
            #ff8800 60%,
            #ff4400 80%,
            #ff0000 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientFlow 2.5s ease-in-out infinite;
          display: inline-block;
          font-variant-numeric: tabular-nums;
          letter-spacing: -0.01em;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-animate-1 { animation: fadeSlideUp 0.7s ease forwards; }
        .hero-animate-3 { animation: fadeSlideUp 0.7s 0.3s ease both; }
        .hero-animate-4 { animation: fadeSlideUp 0.7s 0.45s ease both; }

        .get-started-btn:hover .btn-arrow {
          transform: rotate(45deg);
          transition: transform 0.2s ease;
        }
      `}</style>

      <section
        className="relative w-full flex items-center overflow-hidden"
        style={{
          background: "#f9f9f9",
          fontFamily: "Poppins, sans-serif",
          padding: "80px 0",
        }}
      >
        <div className="relative w-full max-w-[1440px] mx-auto px-[60px] md:px-[80px] flex flex-col md:flex-row items-center justify-between gap-12">

          {/* LEFT: Headline */}
          <div className="flex flex-col max-w-[719px]">
            <h1
              className="hero-animate-1"
              style={{
                fontSize: "clamp(40px, 5.2vw, 75px)",
                fontWeight: 700,
                lineHeight: 1.21,
                color: "#131313",
                margin: 0,
              }}
            >
              Building Systems
              <br />
              That Make Brands
              <br />
              {/* Observer is on this span — only the word triggers decode */}
              <span ref={textRef} className="gradient-text">{display}</span>
            </h1>
          </div>

          {/* RIGHT: Description + CTA */}
          <div className="flex flex-col gap-[30px] max-w-[468px]">
            <div className="flex flex-col gap-[10px]">
              <p
                className="hero-animate-3"
                style={{
                  fontSize: "20.24px",
                  fontWeight: 400,
                  color: "#131313",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                Boomsa is a full-service digital marketing company. We go beyond running campaigns. We build marketing systems that grow with your business, get smarter over time, and deliver results that compound. Strategy first, performance always, and completely built around your growth.
              </p>
              <p
                className="hero-animate-3"
                style={{
                  fontSize: "20px",
                  fontWeight: 400,
                  color: "rgba(19,19,19,0.60)",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                Let's build something meaningful together
              </p>
            </div>

            <div className="hero-animate-4">
              <a href="#form">
              <button
                className="get-started-btn flex items-center gap-2 pl-[25px] pr-[6px] py-[6px] rounded-[24.81px] overflow-hidden transition-all hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: "#131313",
                  border: "none",
                  cursor: "pointer",
                  height: "43px",
                }}
              >
                <span
                  style={{
                    color: "white",
                    fontSize: "16px",
                    fontFamily: "Urbanist, sans-serif",
                    fontWeight: 600,
                    lineHeight: "21.5px",
                    whiteSpace: "nowrap",
                  }}
                >
                  Get Started
                </span>
                <span className="btn-arrow transition-transform duration-200">
                  <ArrowIcon />
                </span>
              </button>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}