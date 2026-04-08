import { SEOHead } from "@/components/SEOHead";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import BoomsaFooter from "@/components/Boomsafooter";
import { Navbar } from "@/components/Navbar";
import CTAsection from "@/components/CTAsection1";
import ContactSection from "@/components/Contactsection";
import PaidAdsServices from "@/components/Paidadsservices";
import OrganicAdsServices from "@/components/Organicadsservices";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ServiceItem {
  id: number;
  num: string;
  category: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  hoverImage: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const CONTENT_SERVICE: ServiceItem = {
  id: 6,
  num: "05",
  category: "Content Marketing",
  title: "Content Marketing",
  description:
    "Content is the foundation that every other marketing channel is built on. Good content builds trust before anyone buys, drives organic traffic that compounds over time, and positions your brand as the authority people turn to in your space. At Boomsa, we build content marketing strategies that are tied directly to your business goals and executed consistently.\n\nWe plan it, write it, optimise it, and distribute it so that every piece of content is doing meaningful work for your brand long after it is published.",
  bullets: [
    "Content strategy built around your audience's questions and your business goals.",
    "SEO-led content that ranks, drives traffic, and builds domain authority.",
    "Blog articles, long-form guides, and thought leadership pieces produced consistently.",
    "Content calendar planned monthly so nothing ever falls behind.",
    "Distribution strategy built in so every piece of content reaches the right audience.",
    "Performance tracking on every piece including traffic, engagement and conversions.",
  ],
  image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/CM+1.png",
  hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/CM+1.png",
};

const STATS = [
  { value: "5.4×", label: "Avg. Organic Traffic Growth" },
  { value: "9M+", label: "Content Views Delivered" },
  { value: "+71%", label: "Avg. Lead Quality Improvement" },
  { value: "2,400+", label: "Pieces of Content Produced" },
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

// ─── Hero ─────────────────────────────────────────────────────────────────────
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
              whiteSpace: "pre-line",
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
                <span style={{ color: "#D1212B", marginTop: 3, flexShrink: 0 }}>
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

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ContentMarketPage() {
  return (
    <>
      <SEOHead
        title="Content Marketing – Boomsaventures | SEO-Led Content Strategy"
        description="Content marketing strategies tied directly to your business goals. SEO-led articles, guides, thought leadership and distribution by Boomsaventures."
        canonical="https://boomsaventures.com/content-marketing"
        keywords="content marketing agency, SEO content strategy, blog writing, thought leadership, content distribution"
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

          @media (max-width: 800px) {
            .service-hero-grid { grid-template-columns: 1fr !important; }
            .stats-bar { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>

        <Navbar />

        <HeroService service={CONTENT_SERVICE} />

        <OrganicAdsServices/>

        <ContactSection />

        <CTAsection />

        <BoomsaFooter />
      </div>
    </>
  );
}