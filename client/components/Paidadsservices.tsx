import React, { useState } from "react";

// ── Link map ──────────────────────────────────────────────────────────────────
const SERVICE_LINKS: Record<string, string> = {
  "01": "/Digital-ads",
  "02": "/InfluencerMarket",
  "03": "/Smo",
  "04": "/Smm",
};

const VIEW_ALL_LINK = "/paid-ads";
// ──────────────────────────────────────────────────────────────────────────────

interface Service {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  bullets: string[];
  image: string;
  hoverImage: string;
}

const services: Service[] = [
  {
    id: "01",
    number: "01",
    category: "Performance Marketing",
    title: "Digital Advertising",
    subtitle: "Paid Media",
    bullets: [
      "Paid Search (Google & Bing)",
      "Paid Social (Meta, LinkedIn, X)",
      "Programmatic & Display Advertising",
      "Campaign setup, optimisation & reporting",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/DA+1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/DA.png",
  },
  {
    id: "02",
    number: "02",
    category: "Influencer Marketing",
    title: "Influencer Marketing",
    subtitle: "Creator Partnerships",
    bullets: [
      "Influencer identification and vetting",
      "Campaign briefing and content approval",
      "End-to-end campaign management",
      "Performance tracking and ROI reporting",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Influencer marketing-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Influencer marketing.png",
  },
  {
    id: "03",
    number: "03",
    category: "Social Media",
    title: "Social Media Optimisation",
    subtitle: "Organic Growth",
    bullets: [
      "Profile optimisation across all platforms",
      "Organic content strategy and calendar",
      "Community management and engagement",
      "Growth tracking and monthly reporting",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/SMO-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/SMO.png",
  },
  {
    id: "04",
    number: "04",
    category: "Social Media",
    title: "Social Media Management",
    subtitle: "Content & Community",
    bullets: [
      "Monthly content calendar planning",
      "Post creation, scheduling and publishing",
      "Community management and response handling",
      "Monthly performance analysis and reporting",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/SMM-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/SMM.png",
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={SERVICE_LINKS[service.id]}
      className="service-card"
      style={{ textDecoration: "none", color: "inherit" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-image-wrap">
        <img src={service.image} alt={service.title} className="card-img card-img-base" style={{ opacity: hovered ? 0 : 1 }} />
        <img src={service.hoverImage} alt={`${service.title} alternate`} className="card-img card-img-hover" style={{ opacity: hovered ? 1 : 0 }} />
        <span className="card-category-badge">{service.category}</span>
      </div>
      <div className="card-body">
        <div className="card-header">
          <span className="card-number">{service.number}</span>
          <div className="card-title-group">
            <span className="card-title">{service.title}</span>
            <span className="card-subtitle">{service.subtitle}</span>
          </div>
        </div>
        <ul className="card-bullets">
          {service.bullets.map((b, i) => (
            <li key={i} className="card-bullet-item">
              <span className="bullet-dot" />
              <span className="bullet-text">{b}</span>
            </li>
          ))}
        </ul>
        <div className="explore-btn">
          <span className="explore-label">Explore More</span>
          <span className="explore-icon-wrap">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H5M11 3V9" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </a>
  );
};

const PaidAdsServices: React.FC = () => {
  return (
    <section className="paid-ads-section">
      <div className="section-header">
        <h2 className="section-title">Performance Growth</h2>
        <p className="section-desc">
          Performance Services — At the intersection of creativity, strategy, and technology,
          we help brands build, scale, and connect meaningfully with their audiences.
        </p>
      </div>

      <div className="cards-grid">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>

      <div className="divider" />

      <div className="section-footer">
        <p className="footer-tagline">
          <span className="muted">Creativity. Strategy. </span>
          <span className="dark">Technology</span>
          <span className="muted">.</span>
        </p>
        <a href={VIEW_ALL_LINK} className="view-all-btn" style={{ textDecoration: "none" }}>
          <span>View More</span>
          <span className="view-all-icon">
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H5M11 3V9" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>

      <style>{`
        .paid-ads-section { width: 100%; padding: 22px 0 30px; background: #ffffff; display: flex; flex-direction: column; gap: 32px; font-family: 'Poppins', sans-serif; box-sizing: border-box; overflow: hidden; }
        .section-header { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 0 60px; text-align: center; }
        .section-title { margin: 0; color: #131313; font-size: 48px; font-weight: 400; line-height: 60px; font-family: 'Poppins', sans-serif; }
        .section-desc { margin: 0; max-width: 860px; color: rgba(19,19,19,0.80); font-size: 20px; font-weight: 400; line-height: 1.6; font-family: 'Poppins', sans-serif; }
        .cards-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; padding: 0 60px; box-sizing: border-box; }
        .service-card { background: #ffffff; border-radius: 27px; outline: 0.91px solid rgba(19,19,19,0.08); padding: 9px; display: flex; flex-direction: column; gap: 9px; box-sizing: border-box; cursor: pointer; opacity: 0; transform: translateY(28px); animation: cardFadeUp 0.55s ease forwards; }
        .service-card:nth-child(1) { animation-delay: 0.05s; }
        .service-card:nth-child(2) { animation-delay: 0.15s; }
        .service-card:nth-child(3) { animation-delay: 0.25s; }
        .service-card:nth-child(4) { animation-delay: 0.35s; }
        @keyframes cardFadeUp { to { opacity: 1; transform: translateY(0); } }
        .service-card:hover { outline-color: rgba(19,19,19,0.22); transform: translateY(-4px); box-shadow: 0 10px 28px rgba(0,0,0,0.09); transition: outline-color 0.2s, transform 0.25s ease, box-shadow 0.25s ease; }
        .card-image-wrap { position: relative; height: 233px; border-radius: 20px; overflow: hidden; background: #000000; flex-shrink: 0; }
        .card-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity 0.6s ease; }
        .card-category-badge { position: absolute; top: 6px; left: 6px; padding: 5px 7px; background: rgba(19,19,19,0.54); border-radius: 28px; color: #ffffff; font-size: 9px; font-family: 'Manrope', sans-serif; font-weight: 600; z-index: 2; }
        .card-body { display: flex; flex-direction: column; gap: 10px; padding: 4px 7px 5px; }
        .card-header { display: flex; align-items: center; gap: 9px; }
        .card-number { color: #000000; font-size: 36px; font-family: 'Manrope', sans-serif; font-weight: 600; line-height: 1; flex-shrink: 0; }
        .card-title-group { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
        .card-title { color: #000000; font-size: 14px; font-family: 'Manrope', sans-serif; font-weight: 600; line-height: 1.3; }
        .card-subtitle { color: rgba(0,0,0,0.60); font-size: 11px; font-family: 'Manrope', sans-serif; font-weight: 400; }
        .card-bullets { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
        .card-bullet-item { display: flex; align-items: flex-start; gap: 9px; padding: 0 4px; }
        .bullet-dot { width: 5px; height: 5px; min-width: 5px; border-radius: 50%; background: #000000; margin-top: 4px; }
        .bullet-text { color: rgba(19,19,19,0.60); font-size: 11px; font-family: 'Manrope', sans-serif; font-weight: 500; line-height: 1.5; }
        .explore-btn { width: 100%; height: 41px; padding: 6px 6px 6px 16px; background: transparent; border-radius: 23px; outline: 1px solid #C5C5C5; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; pointer-events: none; transition: background 0.2s; }
        .service-card:hover .explore-btn { background: rgba(213,213,213,0.15); }
        .explore-label { color: #131313; font-size: 14px; font-family: 'Urbanist', sans-serif; font-weight: 600; }
        .explore-icon-wrap { width: 28px; height: 28px; background: rgba(213,213,213,0.30); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .divider { width: 100%; height: 1px; background: rgba(19,19,19,0.08); }
        .section-footer { display: flex; justify-content: space-between; align-items: center; padding: 0 82px; flex-wrap: wrap; gap: 16px; }
        .footer-tagline { margin: 0; font-size: 20px; font-family: 'Poppins', sans-serif; font-weight: 400; }
        .footer-tagline .muted { color: rgba(19,19,19,0.60); }
        .footer-tagline .dark { color: #131313; }
        .view-all-btn { display: flex; align-items: center; gap: 9px; padding: 7px 7px 7px 27px; background: #131313; border: none; border-radius: 27px; color: #ffffff; font-size: 17px; font-family: 'Urbanist', sans-serif; font-weight: 600; cursor: pointer; transition: opacity 0.2s; white-space: nowrap; }
        .view-all-btn:hover { opacity: 0.85; }
        .view-all-icon { width: 33px; height: 33px; background: rgba(231,231,231,0.10); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        @media (max-width: 1100px) { .cards-grid { grid-template-columns: repeat(3,1fr); padding: 0 40px; } .section-header { padding: 0 40px; } .section-footer { padding: 0 40px; } .section-title { font-size: 38px; line-height: 50px; } .section-desc { font-size: 18px; } }
        @media (max-width: 768px) { .cards-grid { grid-template-columns: repeat(2,1fr); padding: 0 24px; gap: 16px; } .section-header { padding: 0 24px; } .section-footer { padding: 0 24px; } .section-title { font-size: 30px; line-height: 40px; } .section-desc { font-size: 16px; } .card-number { font-size: 28px; } .footer-tagline { font-size: 16px; } .view-all-btn { font-size: 15px; padding: 7px 7px 7px 18px; } }
        @media (max-width: 560px) { .cards-grid { grid-template-columns: 1fr; padding: 0 16px; gap: 12px; } .section-header { padding: 0 16px; } .section-footer { padding: 0 16px; flex-direction: column; align-items: stretch; } .section-title { font-size: 26px; line-height: 34px; } .section-desc { font-size: 14px; } .card-image-wrap { height: 110px; } .card-number { font-size: 24px; } .card-title { font-size: 12px; } .card-subtitle { font-size: 10px; } .bullet-text { font-size: 10px; } .explore-label { font-size: 12px; } .view-all-btn { width: 100%; justify-content: space-between; } .footer-tagline { font-size: 15px; } }
        @media (max-width: 380px) { .cards-grid { grid-template-columns: 1fr; } .card-image-wrap { height: 160px; } }
      `}</style>
    </section>
  );
};

export default PaidAdsServices;