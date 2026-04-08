import { SEOHead } from "@/components/SEOHead";
import { useNavigate, Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import BoomsaFooter from "@/components/Boomsafooter";
import LandingPage from "@/components/Landingpage";
import { Navbar } from "@/components/Navbar";
import CTAsection from "@/components/CTAsection1";
import ContactSection from "@/components/Contactsection";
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
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const ORGANIC_SERVICES: ServiceItem[] = [
  {
    id: 1,
    num: "01",
    category: "Organic Ads Services",
    title: "Identity & Presence",
    description:
      "Build strong visual and verbal identities that represent your brand essence. We craft designs that reflect your values and connect with your audience. Our approach ensures your brand looks and feels consistent everywhere. From social media to search platforms, we maintain a unified presence.",
    bullets: [
      "We define tone, voice, and messaging that aligns with your identity.",
      "Every visual element is designed to enhance recognition and trust.",
      "We focus on storytelling that resonates with your target audience.",
      "Consistency across channels helps build long-term brand recall.",
      "We ensure your brand stands out in a crowded digital space.",
      "Creating a seamless and impactful brand experience at every touchpoint.",
    ],
    image: "/1.png",
  },
  {
    id: 2,
    num: "02",
    category: "Organic Ads Services",
    title: "Strategy & Positioning",
    description:
      "Build authority that compounds. We craft organic strategies rooted in data — content architecture, keyword mapping, and audience insights — to create a perpetual traffic engine that grows while you sleep.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Content roadmaps aligned to search intent and buyer journey.",
      "Long-form authority content that ranks and converts.",
    ],
    image: "/1.png",
  },
  {
    id: 3,
    num: "03",
    category: "Organic Ads Services",
    title: "SEO & Technical Optimisation",
    description:
      "From crawlability to Core Web Vitals, we ensure search engines can find, understand, and rank your site. Our technical SEO work builds the foundation for lasting organic growth.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Full technical audits covering site architecture and speed.",
      "Schema markup and structured data implementation.",
    ],
    image: "/1.png",
  },
  {
    id: 4,
    num: "04",
    category: "Organic Ads Services",
    title: "Content Marketing",
    description:
      "We build content ecosystems that educate, engage, and convert. From blog strategy to pillar pages, every piece of content is crafted to drive traffic and establish topical authority.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Pillar-cluster content architecture for SEO dominance.",
      "Data-driven editorial calendars with measurable outcomes.",
    ],
    image: "/1.png",
  },
  {
    id: 5,
    num: "05",
    category: "Organic Ads Services",
    title: "Social Media Growth",
    description:
      "Grow an engaged, loyal audience on the platforms that matter most. We develop platform-native content strategies that build community, increase reach, and drive organic conversions.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Platform-specific content calendars and community management.",
      "Influencer partnership strategies for organic amplification.",
    ],
    image: "/1.png",
  },
  {
    id: 6,
    num: "06",
    category: "Organic Ads Services",
    title: "YouTube & Video SEO",
    description:
      "YouTube is the world's second largest search engine. We help you build a video presence that ranks, grows, and converts — turning views into leads and subscribers into customers.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Video keyword research and title/thumbnail optimisation.",
      "Channel growth strategies and subscriber retention tactics.",
    ],
    image: "/1.png",
  },
  {
    id: 7,
    num: "07",
    category: "Organic Ads Services",
    title: "Link Building & Authority",
    description:
      "Earn high-quality backlinks that signal trust to search engines and drive referral traffic. Our outreach-led approach builds domain authority without shortcuts.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Digital PR and journalist outreach for editorial links.",
      "Broken link building and resource page acquisition.",
    ],
    image: "/1.png",
  },
  {
    id: 8,
    num: "08",
    category: "Organic Ads Services",
    title: "Analytics & Organic Reporting",
    description:
      "We track every organic signal to surface what's working and where to double down. Our reporting translates complex data into clear, actionable decisions that accelerate growth.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Custom GA4 and Search Console dashboards.",
      "Monthly organic performance reviews with next-step recommendations.",
    ],
    image: "/1.png",
  },
  {
    id: 9,
    num: "09",
    category: "Organic Ads Services",
    title: "Analytics & Organic Reporting",
    description:
      "We track every organic signal to surface what's working and where to double down. Our reporting translates complex data into clear, actionable decisions that accelerate growth.",
    bullets: [
      "Define brand purpose, values & market differentiation.",
      "Strategic positioning frameworks that build recognition.",
      "Backed by audience insights & competitor analysis.",
      "Custom GA4 and Search Console dashboards.",
      "Monthly organic performance reviews with next-step recommendations.",
    ],
    image: "/1.png",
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

// ─── Hero (first service detail) ─────────────────────────────────────────────
function HeroService({ service }: { service: ServiceItem }) {
  const navigate = useNavigate();
  return (
    <section
      style={{
        background: "#131313",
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
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 999,
          padding: "8px 20px",
          color: "white",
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
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 999,
              padding: "6px 16px",
              color: "rgba(255,255,255,0.7)",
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
              color: "white",
              margin: "0 0 24px",
              lineHeight: 1.1,
            }}
          >
            {service.num}.&nbsp;
            <em style={{ fontStyle: "italic", fontFamily: "Georgia, serif" }}>{service.title}</em>
          </h1>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "clamp(14px, 1.3vw, 17px)",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.75,
              margin: "0 0 28px",
            }}
          >
            {service.description}
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
            {service.bullets.map((b, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: "Poppins, sans-serif", fontSize: "clamp(13px, 1.1vw, 15px)", color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>
                <span style={{ color: "#D1212B", marginTop: 3, flexShrink: 0 }}>•</span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: image */}
        <div
          style={{
            borderRadius: 32,
            overflow: "hidden",

            /* ⭐ BIGGER IMAGE */
            aspectRatio: "4/5",
            height: "clamp(520px, 100vh, 720px)",
            width: "100%",
          }}
        >
          <img
            src={service.image}
            alt={service.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          maxWidth: 1280,
          margin: "60px auto 0",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.10)",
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
            <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(24px,3vw,40px)", fontWeight: 400, color: "white" }}>
              {s.value}
            </div>
            <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(12px,1vw,14px)", color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Creativity. Strategy. Technology. */}
      <div style={{ textAlign: "center", padding: "40px 0 60px" }}>
        <p style={{ fontFamily: "Poppins, sans-serif", fontSize: 15, color: "rgba(255,255,255,0.45)", margin: "0 0 16px" }}>
          Creativity. Strategy.{" "}
          <span style={{ color: "white", fontWeight: 600 }}>Technology.</span>
        </p>
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 10px 10px 28px",
            background: "white",
            border: "none",
            borderRadius: 999,
            cursor: "pointer",
            fontFamily: "Poppins, sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#131313",
          }}
        >
          Start With This Service
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(19,19,19,0.10)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ArrowUpRight color="#131313" />
          </span>
        </button>
      </div>
    </section>
  );
}

// ─── Service Card (explore more grid) ────────────────────────────────────────
// Matches PaidAdsServicesPage: white card, outline border, black text, dark bullet dots, light "Explore More" pill
function ServiceCard({ service }: { service: ServiceItem }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#282828",
        borderRadius: 27,
        overflow: "hidden",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.15)" : "rgba(19,19,19,0.08)"}`,
        transition: "border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.30)" : "none",
        cursor: "pointer",
        padding: 9,
        display: "flex",
        flexDirection: "column",
        gap: 9,
      }}
    >
      {/* Image */}
      <div style={{ height: 133, overflow: "hidden", position: "relative", borderRadius: 20, background: "#666" }}>
        {/* Category badge — dark pill top-left */}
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
          Organic Services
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
      <div style={{ padding: "4px 7px 5px", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Number + title row */}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{
            fontFamily: "Manrope, Poppins, sans-serif",
            fontSize: 36,
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1,
            flexShrink: 0,
          }}>
            {service.num}
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{
              fontFamily: "Manrope, Poppins, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "#ffffff",
              lineHeight: 1.3,
            }}>
              {service.title}
            </span>
            <span style={{
              fontFamily: "Manrope, Poppins, sans-serif",
              fontSize: 11,
              fontWeight: 400,
              color: "rgba(255,255,255,0.60)",
            }}>
              Brand Foundation
            </span>
          </div>
        </div>

        {/* Bullets */}
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
          {service.bullets.slice(0, 3).map((b, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9, fontFamily: "Manrope, Poppins, sans-serif", fontSize: 11, color: "rgba(255,255,255,0.60)", lineHeight: 1.5, fontWeight: 500 }}>
              <span style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "white",
                flexShrink: 0,
                marginTop: 4,
                display: "inline-block",
              }} />
              {b}
            </li>
          ))}
        </ul>

        {/* Explore More button — light pill, black text */}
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
            color: "white",
            fontFamily: "Urbanist, Poppins, sans-serif",
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          Explore More
          <span style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "rgba(213,213,213,0.30)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <ArrowUpRight color="white" />
          </span>
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function OrganicAdsServicesPage() {
  const firstService = ORGANIC_SERVICES[0];
  const otherServices = ORGANIC_SERVICES.slice(1);

  return (
<>
      <SEOHead
        title="Organic Growth Services – Boomsaventures | SEO & Content Marketing"
        description="Boomsaventures delivers organic growth through SEO, content marketing, social media and community management that build long-term authority."
        canonical="https://boomsaventures.com/organic-ads"
        keywords="organic growth agency, SEO content marketing, social media management, community building"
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

      {/* Hero service detail */}
      <HeroService service={firstService} />

      {/* ── Explore More Services — dark bg #131313, dark cards #282828, white text ── */}
      {/* <section
        style={{
          background: "#131313",
          padding: "clamp(60px,8vw,10px) clamp(20px,6vw,80px)",
        }}
      >
        <h2
          style={{
            fontFamily: "Questrial, Poppins, sans-serif",
            fontSize: "clamp(28px,4vw,48px)",
            fontWeight: 400,
            color: "white",
            textAlign: "center",
            margin: "0 0 40px",
            lineHeight: "60px",
          }}
        >
          Explore More Services
        </h2>

        <div className="explore-grid" style={{ maxWidth: 1280, margin: "0 auto" }}>
          {otherServices.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section> */}
      <OrganicAdsServices/>

      <ContactSection />

      {/* CTA section */}
      <CTAsection />

      {/* Footer */}
      <BoomsaFooter />
    </div>
    </>
  );
}