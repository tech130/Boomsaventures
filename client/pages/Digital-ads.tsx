import { SEOHead } from "@/components/SEOHead";
import { useNavigate, Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import BoomsaFooter from "@/components/Boomsafooter";
import LandingPage from "@/components/Landingpage";
import { Navbar } from "@/components/Navbar";
import CTAsection from "@/components/CTAsection1";
import ContactSection from "@/components/Contactsection";
import PaidAdsServices from "@/components/Paidadsservices";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ServiceItem {
  id: number;
  num: string;
  category: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  hoverImage: string; // ← second image shown on hover
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PAID_SERVICES: ServiceItem[] = [
  {
    id: 1,
    num: "01",
    category: "Paid Ads Services",
    title: "Digital Advertising",
    description:
      "Digital advertising is not just about running ads. It is about putting the right message in front of the right person at exactly the right moment. At Boomsa, we build paid advertising systems that are strategically planned, creatively executed, and relentlessly optimised to turn your budget into measurable business growth.\n\ Whether you are scaling a product, entering a new market, or driving qualified leads, we engineer campaigns across every major paid channel that perform from day one and improve every month.",
    bullets: [
      "We build campaigns around business outcomes, not vanity metrics.",
      "Every channel selected based on where your audience actually spends time.",
      "Ad creatives developed in-house, aligned to your brand and your audience.",
      "Full-funnel approach from awareness through to conversion.",
      "Transparent reporting with clear attribution on every pound and rupee spent.",
      "Continuous optimisation so performance improves the longer we run.",
    ],
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Dighov.png",
    hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/Dighov.png", // ← replace with your actual second image
  },
  {
    id: 2,
    num: "02",
    category: "Paid Ads Services",
    title: "Strategy & Positioning",
    description:
      "We develop data-driven paid advertising strategies that position your brand exactly where your ideal customers are. Every campaign is built with precision targeting, compelling creatives, and clear conversion goals.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Full-funnel campaign architecture for maximum ROI.",
      "Real-time bid management and budget optimisation.",
    ],
    image: "/1.png",
    hoverImage: "/1-hover.png",
  },
  {
    id: 3,
    num: "03",
    category: "Paid Ads Services",
    title: "Google & Search Ads",
    description:
      "Capture high-intent buyers the moment they search. We build and manage Google Ads campaigns that drive measurable leads and sales — with every rupee accounted for.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Smart bidding strategies aligned to your goals.",
      "Ongoing optimisation for quality score and CTR.",
    ],
    image: "/1.png",
    hoverImage: "/1-hover.png",
  },
  {
    id: 4,
    num: "04",
    category: "Paid Ads Services",
    title: "Meta & Social Ads",
    description:
      "Reach, engage, and convert your audience on Facebook, Instagram, and beyond. We craft scroll-stopping creatives paired with precision audience targeting to maximise your return on ad spend.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Dynamic creative testing for peak performance.",
      "Retargeting funnels that recover lost revenue.",
    ],
    image: "/1.png",
    hoverImage: "/1-hover.png",
  },
];

const STATS = [
  { value: "3.2×", label: "Avg. ROAS" },
  { value: "6M+", label: "Monthly Reach" },
  { value: "-38%", label: "Cost Per Lead" },
  { value: "200+", label: "Campaigns Managed" },
];

// ─── Arrow icon ───────────────────────────────────────────────────────────────
function ArrowUpRight({ color = "white" }: { color?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

// ─── Hero (first service detail) ─────────────────────────────────────────────
function HeroService({ service }: { service: ServiceItem }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <section
      style={{
        background: "#ffffff",
        paddingTop: "clamp(80px, 10vw, 120px)",
        paddingBottom: 0,
        paddingLeft: "clamp(20px, 6vw, 80px)",
        paddingRight: "clamp(20px, 6vw, 80px)",
      }}
    >
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(66, 63, 63, 0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 999,
          padding: "8px 20px",
          color: "black",
          fontSize: 14,
          fontFamily: "Poppins, sans-serif",
          cursor: "pointer",
          marginBottom: 48,
        }}
      >
        ← Back To Services
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(32px, 5vw, 80px)",
          alignItems: "flex-start",
          maxWidth: 1280,
          margin: "0 auto",
        }}
        className="service-hero-grid"
      >
        {/* Left: text */}
        <div>
          <span
            style={{
              display: "inline-block",
              background: "rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(57, 54, 54, 0.15)",
              borderRadius: 999,
              padding: "6px 16px",
              color: "rgba(0, 0, 0, 0.7)",
              fontSize: 13,
              fontFamily: "Poppins, sans-serif",
              marginBottom: 20,
            }}
          >
            {service.category}
          </span>
          <h1
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(32px, 5vw, 64px)",
              fontWeight: 400,
              color: "black",
              margin: "0 0 24px",
              lineHeight: 1.1,
            }}
          >
            {service.num}.&nbsp;
            <em style={{ fontStyle: "italic", fontFamily: "Georgia, serif" }}>
              {service.title}
            </em>
          </h1>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(14px, 1.3vw, 17px)",
              color: "rgba(0, 0, 0, 0.65)",
              lineHeight: 1.75,
              margin: "0 0 28px",
            }}
          >
            {service.description}
          </p>
          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {service.bullets.map((b, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "clamp(13px, 1.1vw, 15px)",
                  color: "rgba(0, 0, 0, 0.65)",
                  lineHeight: 1.6,
                }}
              >
                <span
                  style={{ color: "#D1212B", marginTop: 3, flexShrink: 0 }}
                >
                  •
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: image with hover fade effect */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            borderRadius: 32,
            overflow: "hidden",
            aspectRatio: "4/5",
            height: "clamp(520px, 100vh, 720px)",
            width: "100%",
            position: "relative",
            cursor: "pointer",
          }}
        >
          {/* Base image — fades out on hover */}
          <img
            src={service.image}
            alt={service.title}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "opacity 0.6s ease",
              opacity: hovered ? 0 : 1,
            }}
          />

          {/* Hover image — fades in on hover */}
          <img
            src={service.hoverImage}
            alt={`${service.title} alternate view`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "opacity 0.6s ease",
              opacity: hovered ? 1 : 0,
            }}
          />
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          maxWidth: 1280,
          margin: "60px auto 0",
          background: "rgba(0, 0, 0, 0.05)",
          border: "1px solid rgba(0, 0, 0, 0.1)",
          borderRadius: 20,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          padding: "clamp(20px,3vw,36px) clamp(24px,4vw,60px)",
          gap: 24,
        }}
        className="stats-bar"
      >
        {STATS.map((s) => (
          <div key={s.label} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "clamp(24px,3vw,40px)",
                fontWeight: 400,
                color: "black",
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "clamp(12px,1vw,14px)",
                color: "rgba(0, 0, 0, 0.5)",
                marginTop: 4,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Creativity. Strategy. Technology. */}
      <div style={{ textAlign: "center", padding: "40px 0 60px" }}>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: 15,
            color: "rgba(0, 0, 0, 0.45)",
            margin: "0 0 16px",
          }}
        >
          Creativity. Strategy.{" "}
          <span style={{ color: "black", fontWeight: 600 }}>Technology.</span>
        </p>
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 10px 10px 28px",
            background: "black",
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            fontFamily: "Poppins, sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#fffefe",
          }}
        >
          Start With This Service
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#a4a3a3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowUpRight color="white" />
          </span>
        </button>
      </div>
    </section>
  );
}

// ─── Service Card (explore more grid) ────────────────────────────────────────
function ServiceCard({ service }: { service: ServiceItem }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: 27,
        overflow: "hidden",
        border: `1px solid ${hovered ? "rgba(19,19,19,0.2)" : "rgba(19,19,19,0.08)"}`,
        transition:
          "border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.10)" : "none",
        cursor: "pointer",
        padding: 9,
        display: "flex",
        flexDirection: "column",
        gap: 9,
      }}
    >
      {/* Image */}
      <div
        style={{
          height: 133,
          overflow: "hidden",
          position: "relative",
          borderRadius: 20,
          background: "#666",
        }}
      >
        {/* Category badge */}
        <div
          style={{
            position: "absolute",
            top: 6,
            left: 6,
            background: "rgba(19,19,19,0.54)",
            borderRadius: 28,
            padding: "5px 10px",
            fontSize: 9,
            fontFamily: "Manrope, Poppins, sans-serif",
            color: "white",
            fontWeight: 600,
            zIndex: 2,
          }}
        >
          Brand Consulting
        </div>
        <img
          src={service.image}
          alt={service.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          padding: "4px 7px 5px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Number + title row */}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span
            style={{
              fontFamily: "Manrope, Poppins, sans-serif",
              fontSize: 36,
              fontWeight: 600,
              color: "#000000",
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            {service.num}
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span
              style={{
                fontFamily: "Manrope, Poppins, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: "#000000",
                lineHeight: 1.3,
              }}
            >
              {service.title}
            </span>
            <span
              style={{
                fontFamily: "Manrope, Poppins, sans-serif",
                fontSize: 11,
                fontWeight: 400,
                color: "rgba(0,0,0,0.60)",
              }}
            >
              Brand Foundation
            </span>
          </div>
        </div>

        {/* Bullets */}
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {service.bullets.slice(0, 3).map((b, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 9,
                fontFamily: "Manrope, Poppins, sans-serif",
                fontSize: 11,
                color: "rgba(19,19,19,0.60)",
                lineHeight: 1.5,
                fontWeight: 500,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#131313",
                  flexShrink: 0,
                  marginTop: 4,
                  display: "inline-block",
                }}
              />
              {b}
            </li>
          ))}
        </ul>

        {/* Explore More button */}
        <button
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "6px 6px 6px 16px",
            background: "transparent",
            border: "1px solid #C5C5C5",
            borderRadius: 999,
            cursor: "pointer",
            color: "#131313",
            fontFamily: "Urbanist, Poppins, sans-serif",
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          Explore More
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "rgba(213,213,213,0.30)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ArrowUpRight color="#131313" />
          </span>
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PaidAdsServicesPage() {
  const firstService = PAID_SERVICES[0];
  const otherServices = PAID_SERVICES.slice(1);

  return (
    <>
      <SEOHead
        title="Paid Ads Services – Boomsaventures | ROI-Driven Advertising"
        description="Performance-driven paid advertising across Google, Meta, TikTok and more. Maximise your ROI with expert Boomsaventures campaign management."
        canonical="https://boomsaventures.com/paid-ads"
        keywords="paid ads agency, Google Ads, Meta Ads, TikTok advertising, PPC management, paid social"
      />
      <div style={{ background: "#0d0d0d", minHeight: "100vh" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Manrope:wght@400;500;600&display=swap');
          *, *::before, *::after { box-sizing: border-box; }

          .service-hero-grid {
            grid-template-columns: 1fr 1fr;
          }
          .stats-bar {
            grid-template-columns: repeat(4, 1fr);
          }
          .explore-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
          }

          @media (max-width: 1100px) {
            .explore-grid { grid-template-columns: repeat(3, 1fr) !important; }
          }
          @media (max-width: 800px) {
            .service-hero-grid { grid-template-columns: 1fr !important; }
            .stats-bar { grid-template-columns: repeat(2, 1fr) !important; }
            .explore-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 500px) {
            .explore-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>

        <Navbar />

        {/* Hero service detail with hover fade image */}
        <HeroService service={firstService} />

        <PaidAdsServices />

        <ContactSection />

        {/* CTA section */}
        <CTAsection />

        {/* Footer */}
        <BoomsaFooter />
      </div>
    </>
  );
}