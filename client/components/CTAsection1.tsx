import { useEffect, useRef, useState } from "react";

const CTAsection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Questrial&family=Urbanist:wght@400;600;700&display=swap');

        .hero-section {
          font-family: 'Questrial', sans-serif;
          background: #ffffff;
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 20px;
          box-sizing: border-box;
        }

        .hero-card {
          width: 100%;
          max-width: 1280px;
          background: #fff;
          border-radius: 48px;
          outline: 1px solid rgba(19,19,19,0.18);
          outline-offset: -1px;
          display: flex;
          flex-direction: row;
          align-items: stretch;
          gap: 40px;
          padding: 52px;
          box-sizing: border-box;
          overflow: hidden;
          position: relative;
        }

        .hero-left {
          flex: 0 0 auto;
          width: 44%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 28px;
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.75s ease, transform 0.75s ease;
        }
        .hero-left.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-headline {
          color: #131313;
          font-size: clamp(36px, 4.5vw, 64px);
          font-family: 'Questrial', sans-serif;
          font-weight: 400;
          line-height: 1.1;
          margin: 0;
          letter-spacing: -0.5px;
        }
        .hero-headline span {
          display: inline-block;
          border-bottom: 3px solid #131313;
          padding-bottom: 1px;
        }

        .hero-subtext {
          color: rgba(19,19,19,0.78);
          font-size: clamp(15px, 1.6vw, 22px);
          font-family: 'Questrial', sans-serif;
          font-weight: 400;
          line-height: 1.55;
          margin: 0;
        }

        .hero-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #131313;
          border-radius: 999px;
          padding: 8px 8px 8px 28px;
          cursor: pointer;
          border: none;
          text-decoration: none;
          max-width: 320px;
          width: 100%;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 4px 18px rgba(19,19,19,0.18);
        }
        .hero-cta:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 32px rgba(19,19,19,0.28);
        }
        .hero-cta:active { transform: scale(0.98); }

        .cta-label {
          color: #fff;
          font-family: 'Urbanist', sans-serif;
          font-weight: 600;
          font-size: clamp(15px, 1.4vw, 20px);
          white-space: nowrap;
        }
        .cta-arrow {
          width: 42px;
          height: 42px;
          border-radius: 999px;
          background: rgba(255,255,255,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background 0.2s ease;
        }
        .hero-cta:hover .cta-arrow { background: rgba(255,255,255,0.22); }
        .cta-arrow svg { width: 18px; height: 18px; }

        .hero-right {
          flex: 1 1 0;
          min-height: 360px;
          border-radius: 40px;
          background: #131313;
          overflow: hidden;
          position: relative;
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 0.75s ease 0.2s, transform 0.75s ease 0.2s;
        }
        .hero-right.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .hero-badge {
          position: absolute;
          top: 28px;
          left: 28px;
          z-index: 4;
          background: rgba(255,255,255,0.14);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 20px;
          padding: 18px 24px;
          color: #fff;
          font-family: 'Questrial', sans-serif;
          font-size: clamp(14px, 1.4vw, 20px);
          font-weight: 400;
          line-height: 1.25;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s ease 0.6s, transform 0.6s ease 0.6s;
        }
        .hero-badge.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .hero-badge strong {
          font-size: clamp(26px, 3vw, 44px);
          display: block;
        }

        @media (max-width: 900px) {
          .hero-card {
            flex-direction: column;
            padding: 36px 32px;
            gap: 28px;
            border-radius: 36px;
          }
          .hero-left { width: 100%; }
          .hero-right {
            min-height: 300px;
            transform: translateY(30px);
          }
          .hero-right.visible { transform: translateY(0); }
        }

        @media (max-width: 600px) {
          .hero-section { padding: 16px 12px; }
          .hero-card { padding: 24px 20px; border-radius: 28px; gap: 22px; }
          .hero-right { min-height: 220px; border-radius: 22px; }
          .hero-badge { top: 16px; left: 16px; padding: 12px 16px; border-radius: 14px; }
          .hero-cta { max-width: 100%; }
        }

        @media (max-width: 380px) {
          .hero-right { min-height: 180px; }
          .hero-card { padding: 18px 14px; border-radius: 22px; }
        }
      `}</style>

      <section className="hero-section" ref={sectionRef}>
        <div className="hero-card">

          {/* ── Left ── */}
          <div className={`hero-left ${isVisible ? "visible" : ""}`}>
            <h1 className="hero-headline">
              Stop&nbsp;<span>Guessing.</span>
              <br />
              Start&nbsp;Growing.
            </h1>
            <p className="hero-subtext">
              Most brands spread budget across channels that don't connect. Boomsa builds one system where your website, search, social, paid ads, creative, and influencer activity all work together. Let's build yours.
            </p>
            <a href="#form" className="hero-cta">
              <span className="cta-label">Get Started</span>
              <span className="cta-arrow">
                <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                    stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>

          {/* ── Right — orb bg + image on top ── */}
          <div className={`hero-right ${isVisible ? "visible" : ""}`}>

            {/* Layer 0 — Orb red */}
            <div style={{
              width: "553px",
              height: "696px",
              left: "-220px",
              top: "239px",
              position: "absolute",
              transform: "rotate(-55deg)",
              transformOrigin: "top left",
              background: "#CF000C",
              borderRadius: "9999px",
              filter: "blur(104px)",
              opacity: 0.9,
              zIndex: 0,
            }} />

            {/* Layer 0 — Orb orange */}
            <div style={{
              width: "323px",
              height: "413px",
              left: "-20px",
              top: "386px",
              position: "absolute",
              transform: "rotate(-55deg)",
              transformOrigin: "top left",
              background: "#D16421",
              borderRadius: "9999px",
              filter: "blur(104px)",
              opacity: 0.85,
              zIndex: 0,
            }} />

            {/* Layer 1 — Team image fully on top of orbs */}
            <img
              src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/cta.png"
              alt="Team working on marketing campaigns"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                zIndex: 1,
                opacity: 1,
              }}
            />

            {/* Layer 2 — Dot */}
            <div style={{
              position: "absolute",
              top: "24px",
              left: "24px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.7)",
              zIndex: 3,
              boxShadow: "0 0 0 4px rgba(255,255,255,0.2)",
            }} />

            {/* Layer 3 — Badge */}
            <div className={`hero-badge ${isVisible ? "visible" : ""}`}>
              <strong>200+</strong>
              Campaigns
              <br />
              Launched
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default CTAsection;