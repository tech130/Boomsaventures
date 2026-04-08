import React from "react";

// ── REPLACE YOUR IMAGES HERE ──────────────────────────────────────────────────
const LEFT_SPRING_IMAGE  = "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/spring1.png";   // 👈 your left spring image
const RIGHT_SPRING_IMAGE = "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/spring1.png";  // 👈 your right spring image
// ─────────────────────────────────────────────────────────────────────────────

const ArrowIcon: React.FC<{ color?: string }> = ({ color = "#4C4C4C" }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 30, height: 30, borderRadius: "50%",
    background: "rgba(230,230,230,0.4)", flexShrink: 0,
  }}>
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 12L12 2M12 2H5M12 2V9" stroke={color} strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const HeroBanner: React.FC = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Questrial&family=Poppins:wght@400&family=Urbanist:wght@600&display=swap');

        .hb-root {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background: #000000;
          border-bottom-left-radius: 60px;
          border-bottom-right-radius: 60px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 24px 80px;
          box-sizing: border-box;
        }

        .hb-spring {
          position: absolute;
          top: 0;
          height: 100%;
          width: 30%;
          pointer-events: none;
        }
        .hb-spring img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .hb-spring--left {
          left: 120px;
          top:-110px;
          transform: rotate(18deg);
          -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%);
          mask-image: linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%);
        }
        // .hb-spring--right {
        //   right: 0;

        //   transform: rotate(18deg);
        //   -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%);
        //   mask-image: linear-gradient(to left, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%);
        // }

.hb-spring--right {
  right: 50px;              /* push outside edge */
  transform: rotate(18deg);  /* 🔥 opposite angle */
  top:180px;
  transform-origin: top right;

  -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%);
  mask-image: linear-gradient(to left, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%);
}


        .hb-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 55% 80% at 50% 50%, rgba(19,19,19,0.6) 0%, transparent 100%);
          pointer-events: none;
        }

        .hb-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 560px;
          width: 100%;
          animation: hbFadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes hbFadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hb-headline {
          font-family: 'Questrial', sans-serif;
          font-weight: 400;
          color: #fff;
          white-space: pre-line;
          line-height: 1.13;
          margin: 0 0 28px;
          font-size: clamp(36px, 6vw, 94px);
        }

        .hb-sub {
          font-family: 'Poppins', sans-serif;
          font-weight: 400;
          color: rgba(255,255,255,0.82);
          line-height: 1.65;
          margin: 0 0 36px;
          max-width: 590px;
          font-size: clamp(14px, 1.5vw, 10px);
        }

        .hb-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          align-items: center;
        }

        .hb-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 44px;
          padding: 6px 6px 6px 24px;
          border-radius: 999px;
          font-family: 'Urbanist', sans-serif;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          text-decoration: none;
          border: none;
          transition: transform 0.2s ease, opacity 0.2s ease;
          white-space: nowrap;
        }
        .hb-btn:hover { transform: translateY(-2px); opacity: 0.92; }
        .hb-btn:active { transform: translateY(0); }

        .hb-btn--primary {
          background: #ffffff;
          color: #454444;
          box-shadow: 0 2px 16px rgba(0,0,0,0.18);
        }
        .hb-btn--secondary {
          background: rgba(255,255,255,0.10);
          color: #ffffff;
          outline: 1.05px solid rgba(197,197,197,0.7);
          outline-offset: -1.05px;
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
        }

        @media (max-width: 900px) {
          .hb-root { border-bottom-left-radius: 40px; border-bottom-right-radius: 40px; padding: 90px 20px 70px; }
            @media (max-width: 900px) {

  .hb-spring--left {
    left: -60px;
    top: -60px;
    width: 340px;
    height: 620px;
    transform: rotate(20deg);
  }

  .hb-spring--right {
    right: -80px;
    top: 160px;
    width: 340px;
    height: 620px;
    transform: rotate(20deg);
  }
}
        }
        @media (max-width: 600px) {
          .hb-root { border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; padding: 80px 16px 60px; min-height: 100svh; }
       
          .hb-btn { font-size: 14px; height: 42px; padding: 5px 5px 5px 20px; }
          .hb-spring--right {
    display: none;
  }

  /* Keep only left spring and reposition beautifully */
  .hb-spring--left {
    left:40px;
    top: 0px;
    width: 300px;
    height: 560px;
    transform: rotate(22deg);
    opacity: 1;
  }
        }
        @media (max-width: 380px) {
          .hb-ctas { flex-direction: column; width: 100%; }
          .hb-btn { width: 100%; justify-content: center; }
        }
      `}</style>

      <section className="hb-root">

        {/* LEFT SPRING IMAGE */}
        <div className="hb-spring hb-spring--left">
          <img src={LEFT_SPRING_IMAGE} alt="" aria-hidden="true" />
        </div>

        {/* RIGHT SPRING IMAGE */}
        <div className="hb-spring hb-spring--right">
          <img src={RIGHT_SPRING_IMAGE} alt="" aria-hidden="true" />
        </div>

        <div className="hb-vignette" aria-hidden="true" />

        <div className="hb-content">
          <h1 className="hb-headline">
            {"Every Service Your Brand Needs to Grow"}
          </h1>

          <p className="hb-sub">
            Six specialisms. One team. We cover the full spectrum of digital marketing so your brand shows up, stands out, and scales across every channel that matters
          </p>

          <div className="hb-ctas">
            <a href="#form" className="hb-btn hb-btn--primary">
              Get Started
              <ArrowIcon color="#4C4C4C" />
            </a>
            <a href="/case-studies" className="hb-btn hb-btn--secondary">
              View Case Studies
              <ArrowIcon color="#ffffff" />
            </a>
          </div>
        </div>

      </section>
    </>
  );
};

export default HeroBanner;