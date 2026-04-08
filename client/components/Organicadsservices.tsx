import React, { useState } from "react";

// ─── Link map ─────────────────────────────────────────────────────────────────
const SERVICE_LINKS: Record<string, string> = {
  "01": "/Creative-Design",
  "02": "/Seo",
  "03": "/webDev",
  "04": "/ContentMarket",
};

const VIEW_ALL_LINK = "/organic-ads";
// ──────────────────────────────────────────────────────────────────────────────

interface Service {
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
    number: "01",
    category: "Creative Direction",
    title: "Creative & Design",
    subtitle: "Brand Visuals",
    bullets: [
      "Brand visuals and campaign creatives",
      "Social media content and templates",
      "Ad creatives for paid campaigns",
      "Video editing and motion content",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Creative+&+Design-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Creative+&+Design.png",
  },
  {
    number: "02",
    category: "Search",
    title: "Search Engine Optimisation",
    subtitle: "Organic Visibility",
    bullets: [
      "Technical SEO and site audits",
      "On-page and off-page optimisation",
      "Keyword strategy and content planning",
      "Local, national and international SEO",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/SEO-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/SEO.png",
  },
  {
    number: "03",
    category: "Development",
    title: "Website Development",
    subtitle: "Build & Performance",
    bullets: [
      "Custom website design and development",
      "Mobile-first and performance-optimised builds",
      "SEO-ready architecture and structure",
      "Ongoing maintenance and support",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Web+Development-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Web+Development.png",
  },
  {
    number: "04",
    category: "Content",
    title: "Content Marketing",
    subtitle: "Storytelling & Growth",
    bullets: [
      "Blog and article writing and strategy",
      "Content calendar planning and production",
      "SEO-led content for organic growth",
      "Brand storytelling across formats and platforms",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/CM-1.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/CM.png",
  },
];

const ArrowIcon: React.FC<{ color?: string }> = ({ color = "white" }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 11L11 3M11 3H5M11 3V9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={SERVICE_LINKS[service.number]}
      className="oa-card"
      style={{ textDecoration: "none", color: "inherit" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="oa-image-wrap">
        <img src={service.image} alt={service.title} className="oa-image oa-image-base" style={{ opacity: hovered ? 0 : 1 }} />
        <img src={service.hoverImage} alt={`${service.title} alternate`} className="oa-image oa-image-hover" style={{ opacity: hovered ? 1 : 0 }} />
        <span className="oa-badge">{service.category}</span>
      </div>
      <div className="oa-card-body">
        <div className="oa-card-header">
          <span className="oa-number">{service.number}</span>
          <div className="oa-title-group">
            <span className="oa-title">{service.title}</span>
            <span className="oa-subtitle">{service.subtitle}</span>
          </div>
        </div>
        <ul className="oa-bullets">
          {service.bullets.map((bullet, i) => (
            <li key={i} className="oa-bullet-item">
              <span className="oa-dot" />
              <span className="oa-bullet-text">{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="oa-explore-btn">
          <span className="oa-explore-label">Explore More</span>
          <span className="oa-explore-icon"><ArrowIcon color="white" /></span>
        </div>
      </div>
    </a>
  );
};

const OrganicAdsServices: React.FC = () => {
  return (
    <section className="oa-section">
      <div className="oa-header">
        <h2 className="oa-heading">Creative & Growth Services</h2>
        <p className="oa-desc">
          Great marketing is only as strong as the content behind it. We build the creative, the platforms, and the partnerships that make your brand impossible to ignore.
        </p>
      </div>

      <div className="oa-grid">
        {services.map((service) => (
          <ServiceCard key={service.number} service={service} />
        ))}
      </div>

      <div className="oa-divider" />

      <div className="oa-footer">
        <p className="oa-tagline">
          <span className="oa-muted">Creativity. Strategy. </span>
          <span className="oa-bright">Technology</span>
          <span className="oa-muted">.</span>
        </p>
        <a href={VIEW_ALL_LINK} className="oa-view-all-btn" style={{ textDecoration: "none" }}>
          <span>View More</span>
          <span className="oa-view-all-icon">
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H5M11 3V9" stroke="#131313" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>

      <style>{`
        .oa-section { width: 100%; background: #131313; border-radius: 26px; padding: 40px 0 30px; display: flex; flex-direction: column; gap: 32px; font-family: 'Poppins', sans-serif; box-sizing: border-box; overflow: hidden; }
        .oa-header { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 0 60px; text-align: center; }
        .oa-heading { margin: 0; color: #ffffff; font-size: clamp(22px, 4vw, 48px); font-weight: 400; line-height: 1.25; font-family: 'Poppins', sans-serif; }
        .oa-desc { margin: 0; max-width: 860px; color: rgba(255,255,255,0.6); font-size: clamp(14px,1.5vw,20px); font-weight: 400; line-height: 1.6; font-family: 'Poppins', sans-serif; }
        .oa-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; padding: 0 60px; box-sizing: border-box; }
        .oa-card { background: #282828; border-radius: 27px; outline: 0.91px solid rgba(255,255,255,0.08); padding: 9px; display: flex; flex-direction: column; gap: 9px; box-sizing: border-box; cursor: pointer; opacity: 0; transform: translateY(28px); animation: oaCardFadeUp 0.55s ease forwards; }
        .oa-card:nth-child(1) { animation-delay: 0.05s; }
        .oa-card:nth-child(2) { animation-delay: 0.15s; }
        .oa-card:nth-child(3) { animation-delay: 0.25s; }
        .oa-card:nth-child(4) { animation-delay: 0.35s; }
        @keyframes oaCardFadeUp { to { opacity: 1; transform: translateY(0); } }
        .oa-card:hover { outline-color: rgba(255,255,255,0.2); transform: translateY(-4px); box-shadow: 0 10px 32px rgba(0,0,0,0.45); transition: outline-color 0.2s, transform 0.25s ease, box-shadow 0.25s ease; }
        .oa-image-wrap { position: relative; height: 233px; border-radius: 20px; overflow: hidden; background: #555; flex-shrink: 0; }
        .oa-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity 0.6s ease; }
        .oa-badge { position: absolute; top: 6px; left: 6px; padding: 5px 8px; background: rgba(19,19,19,0.54); border-radius: 28px; color: #ffffff; font-size: 9px; font-family: 'Manrope', sans-serif; font-weight: 600; white-space: nowrap; z-index: 2; }
        .oa-card-body { display: flex; flex-direction: column; gap: 10px; padding: 4px 7px 5px; }
        .oa-card-header { display: flex; align-items: center; gap: 9px; }
        .oa-number { color: #ffffff; font-size: 36px; font-family: 'Manrope', sans-serif; font-weight: 600; line-height: 1; flex-shrink: 0; }
        .oa-title-group { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
        .oa-title { color: #ffffff; font-size: 14px; font-family: 'Manrope', sans-serif; font-weight: 600; line-height: 1.3; }
        .oa-subtitle { color: rgba(255,255,255,0.6); font-size: 11px; font-family: 'Manrope', sans-serif; font-weight: 400; }
        .oa-bullets { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
        .oa-bullet-item { display: flex; align-items: flex-start; gap: 9px; padding: 0 4px; }
        .oa-dot { width: 5px; height: 5px; min-width: 5px; border-radius: 50%; background: #ffffff; margin-top: 4px; flex-shrink: 0; }
        .oa-bullet-text { color: rgba(255,255,255,0.6); font-size: 11px; font-family: 'Manrope', sans-serif; font-weight: 500; line-height: 1.5; }
        .oa-explore-btn { width: 100%; height: 41px; padding: 6px 6px 6px 16px; background: transparent; border-radius: 23px; outline: 1px solid rgba(197,197,197,0.5); display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; pointer-events: none; transition: background 0.2s; }
        .oa-card:hover .oa-explore-btn { background: rgba(255,255,255,0.06); }
        .oa-explore-label { color: #ffffff; font-size: 14px; font-family: 'Urbanist', sans-serif; font-weight: 600; }
        .oa-explore-icon { width: 28px; height: 28px; background: rgba(213,213,213,0.3); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .oa-divider { width: 100%; height: 1px; background: rgba(255,255,255,0.08); }
        .oa-footer { display: flex; justify-content: space-between; align-items: center; padding: 0 82px; flex-wrap: wrap; gap: 16px; }
        .oa-tagline { margin: 0; font-size: clamp(14px,1.5vw,20px); font-family: 'Poppins', sans-serif; font-weight: 400; }
        .oa-muted { color: rgba(255,255,255,0.6); }
        .oa-bright { color: #ffffff; }
        .oa-view-all-btn { display: flex; align-items: center; gap: 9px; padding: 7px 7px 7px 27px; background: #ffffff; border: none; border-radius: 27px; color: #131313; font-size: clamp(13px,1.2vw,17px); font-family: 'Urbanist', sans-serif; font-weight: 600; cursor: pointer; transition: opacity 0.2s; white-space: nowrap; }
        .oa-view-all-btn:hover { opacity: 0.88; }
        .oa-view-all-icon { width: 33px; height: 33px; background: rgba(19,19,19,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        @media (min-width: 1920px) { .oa-section { max-width: 1800px; margin: 0 auto; } .oa-grid { grid-template-columns: repeat(4,1fr); padding: 0 100px; gap: 28px; } .oa-header { padding: 0 100px; } .oa-footer { padding: 0 120px; } .oa-image-wrap { height: 170px; } .oa-number { font-size: 42px; } .oa-title { font-size: 16px; } .oa-subtitle { font-size: 12px; } .oa-bullet-text { font-size: 12px; } .oa-explore-label { font-size: 15px; } }
        @media (min-width: 1440px) and (max-width: 1919px) { .oa-grid { grid-template-columns: repeat(4,1fr); padding: 0 80px; gap: 24px; } .oa-header { padding: 0 80px; } .oa-footer { padding: 0 96px; } .oa-image-wrap { height: 155px; } }
        @media (max-width: 1279px) and (min-width: 1100px) { .oa-grid { grid-template-columns: repeat(3,1fr); padding: 0 48px; gap: 18px; } .oa-header { padding: 0 48px; } .oa-footer { padding: 0 56px; } }
        @media (max-width: 1099px) and (min-width: 900px) { .oa-grid { grid-template-columns: repeat(3,1fr); padding: 0 36px; gap: 16px; } .oa-header { padding: 0 36px; } .oa-footer { padding: 0 44px; } .oa-number { font-size: 30px; } }
        @media (max-width: 899px) and (min-width: 700px) { .oa-grid { grid-template-columns: repeat(2,1fr); padding: 0 28px; gap: 16px; } .oa-header { padding: 0 28px; } .oa-footer { padding: 0 36px; } .oa-number { font-size: 28px; } .oa-title { font-size: 13px; } .oa-image-wrap { height: 140px; } }
        @media (max-width: 699px) and (min-width: 540px) { .oa-section { gap: 24px; } .oa-grid { grid-template-columns: repeat(2,1fr); padding: 0 20px; gap: 14px; } .oa-header { padding: 0 20px; } .oa-footer { padding: 0 20px; } .oa-image-wrap { height: 120px; } .oa-number { font-size: 26px; } .oa-title { font-size: 12px; } .oa-subtitle { font-size: 10px; } .oa-bullet-text { font-size: 10px; } .oa-explore-label { font-size: 12px; } .oa-explore-btn { height: 36px; } }
        @media (max-width: 539px) and (min-width: 400px) { .oa-section { gap: 20px; border-radius: 18px; } .oa-grid { grid-template-columns: 1fr; padding: 0 16px; gap: 14px; } .oa-header { padding: 0 16px; } .oa-footer { padding: 0 16px; flex-direction: column; align-items: stretch; } .oa-image-wrap { height: 180px; } .oa-number { font-size: 32px; } .oa-title { font-size: 15px; } .oa-subtitle { font-size: 11px; } .oa-bullet-text { font-size: 11px; } .oa-explore-label { font-size: 13px; } .oa-explore-btn { height: 42px; } .oa-view-all-btn { width: 100%; justify-content: space-between; padding: 8px 8px 8px 22px; } }
        @media (max-width: 399px) { .oa-section { gap: 16px; border-radius: 14px; padding: 16px 0 20px; } .oa-grid { grid-template-columns: 1fr; padding: 0 12px; gap: 12px; } .oa-header { padding: 0 12px; } .oa-footer { padding: 0 12px; flex-direction: column; align-items: stretch; gap: 12px; } .oa-image-wrap { height: 160px; } .oa-number { font-size: 28px; } .oa-title { font-size: 13px; } .oa-subtitle { font-size: 10px; } .oa-bullet-text { font-size: 10px; } .oa-bullet-item { gap: 7px; } .oa-explore-label { font-size: 12px; } .oa-explore-btn { height: 38px; padding: 5px 5px 5px 12px; } .oa-explore-icon { width: 24px; height: 24px; } .oa-view-all-btn { width: 100%; justify-content: space-between; padding: 7px 7px 7px 16px; font-size: 13px; } .oa-view-all-icon { width: 28px; height: 28px; } }
      `}</style>
    </section>
  );
};

export default OrganicAdsServices;