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
const WEBDEV_SERVICE: ServiceItem = {
  id: 8,
  num: "07",
  category: "Website Development",
  title: "Website Development",
  description:
    "Your website is the one place online that you fully own and control. It is where every campaign lands, every lead converts, and every first impression is made. At Boomsa, we build websites that are fast, professionally designed, conversion-optimised, and built on an SEO-ready foundation so that every visit has the best possible chance of turning into a result.\n\nWe do not build websites just to look good. We build them to work, to rank, to load fast on every device, and to grow with your business over time.",
  bullets: [
    "Custom website design built around your brand identity and business goals.",
    "Mobile-first development with full responsiveness across every device.",
    "SEO-ready architecture, structure and on-page foundations built in from day one.",
    "Fast load times and Core Web Vitals optimised for both users and search engines.",
    "Conversion-focused layouts and user journeys designed to drive action.",
    "Ongoing maintenance and support so your website never falls behind.",
  ],
  image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/0WD.png",
  hoverImage: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/WD+1.png",
};

const STATS = [
  { value: "2.9×", label: "Avg. Conversion Rate Improvement" },
  { value: "98%", label: "Avg. Google PageSpeed Score" },
  { value: "-47%", label: "Avg. Bounce Rate Reduction" },
  { value: "180+", label: "Websites Built and Launched" },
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
export default function WebDevPage() {
  return (
    <>
      <SEOHead
        title="Website Development – Boomsaventures | Fast, Conversion-Optimised Websites"
        description="Custom websites built to rank, convert and perform. Mobile-first, SEO-ready, Core Web Vitals optimised website development by Boomsaventures."
        canonical="https://boomsaventures.com/website-development"
        keywords="website development agency, custom website design, SEO-ready website, conversion optimised website, web development"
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

        <HeroService service={WEBDEV_SERVICE} />

        <OrganicAdsServices/>
        <ContactSection />

        <CTAsection />

        <BoomsaFooter />
      </div>
    </>
  );
}