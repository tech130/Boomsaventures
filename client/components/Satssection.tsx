import { useEffect, useRef, useState } from "react";

const services = [
  {
    number: "01",
    title: "Paid Advertising",
    description:
      "Google, Meta, TikTok — we craft data-driven ad systems that turn spend into scalable, predictable revenue.",
    tags: ["Google Ads", "Meta Ads", "TikTok Ads"],
    icon: "📈",
  },
  {
    number: "02",
    title: "SEO & Organic Growth",
    description:
      "We build long-term visibility engines. From technical SEO to content strategy — rank higher, stay there.",
    tags: ["Technical SEO", "Content Strategy", "Link Building"],
    icon: "🔍",
  },
  {
    number: "03",
    title: "Conversion Optimization",
    description:
      "Traffic means nothing without conversion. We audit, redesign, and test until your funnel actually converts.",
    tags: ["CRO Audits", "A/B Testing", "Landing Pages"],
    icon: "⚡",
  },
  {
    number: "04",
    title: "Brand Strategy",
    description:
      "Your brand is the reason people choose you over everyone else. We sharpen your positioning and voice.",
    tags: ["Positioning", "Identity", "Messaging"],
    icon: "✦",
  },
];

function useIntersection(ref: React.RefObject<Element>, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return visible;
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIntersection(ref as React.RefObject<Element>);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s, background 0.3s ease, box-shadow 0.3s ease`,
        background: hovered ? "#131313" : "#ffffff",
        borderRadius: "32px",
        padding: "clamp(28px, 4vw, 48px)",
        border: "1px solid rgba(19,19,19,0.12)",
        boxShadow: hovered
          ? "0 24px 60px rgba(19,19,19,0.18)"
          : "0 2px 16px rgba(19,19,19,0.06)",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circle */}
      <div
        style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "160px",
          height: "160px",
          borderRadius: "50%",
          background: hovered
            ? "rgba(255,255,255,0.04)"
            : "rgba(19,19,19,0.03)",
          transition: "background 0.3s ease",
        }}
      />

      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span
          style={{
            fontFamily: "Questrial, sans-serif",
            fontSize: "clamp(13px, 1.5vw, 15px)",
            color: hovered ? "rgba(255,255,255,0.4)" : "rgba(19,19,19,0.35)",
            letterSpacing: "0.08em",
            transition: "color 0.3s ease",
          }}
        >
          {service.number}
        </span>
        <span style={{ fontSize: "clamp(22px, 2.5vw, 28px)" }}>{service.icon}</span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "Questrial, sans-serif",
          fontSize: "clamp(22px, 2.8vw, 32px)",
          fontWeight: 400,
          color: hovered ? "#ffffff" : "#131313",
          margin: 0,
          lineHeight: 1.2,
          transition: "color 0.3s ease",
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "Urbanist, sans-serif",
          fontSize: "clamp(14px, 1.5vw, 16px)",
          color: hovered ? "rgba(255,255,255,0.65)" : "rgba(19,19,19,0.65)",
          margin: 0,
          lineHeight: 1.7,
          flex: 1,
          transition: "color 0.3s ease",
        }}
      >
        {service.description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {service.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "Urbanist, sans-serif",
              fontSize: "clamp(11px, 1.2vw, 13px)",
              fontWeight: 600,
              letterSpacing: "0.05em",
              padding: "5px 14px",
              borderRadius: "999px",
              border: hovered
                ? "1px solid rgba(255,255,255,0.2)"
                : "1px solid rgba(19,19,19,0.15)",
              color: hovered ? "rgba(255,255,255,0.75)" : "rgba(19,19,19,0.6)",
              transition: "all 0.3s ease",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow CTA */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginTop: "4px",
        }}
      >
        <span
          style={{
            fontFamily: "Urbanist, sans-serif",
            fontSize: "clamp(13px, 1.4vw, 15px)",
            fontWeight: 600,
            color: hovered ? "rgba(255,255,255,0.9)" : "#131313",
            transition: "color 0.3s ease",
          }}
        >
          Learn more
        </span>
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: hovered ? "rgba(255,255,255,0.12)" : "rgba(19,19,19,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.3s ease",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
              stroke={hovered ? "white" : "#131313"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingVisible = useIntersection(headingRef as React.RefObject<Element>, 0.2);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Questrial&family=Urbanist:wght@400;600;700&display=swap"
        rel="stylesheet"
      />
      <section
        style={{
          background: "#F7F6F3",
          padding: "clamp(60px, 10vw, 120px) clamp(20px, 6vw, 80px)",
          fontFamily: "Questrial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle background texture dots */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(19,19,19,0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
          {/* Header */}
          <div
            ref={headingRef}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "24px",
              marginBottom: "clamp(40px, 6vw, 72px)",
              opacity: headingVisible ? 1 : 0,
              transform: headingVisible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <div style={{ maxWidth: "560px" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#131313",
                  color: "white",
                  padding: "7px 18px",
                  borderRadius: "999px",
                  fontFamily: "Urbanist, sans-serif",
                  fontSize: "clamp(11px, 1.2vw, 13px)",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  marginBottom: "20px",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#4ADE80",
                    display: "inline-block",
                  }}
                />
                WHAT WE DO
              </div>
              <h2
                style={{
                  fontFamily: "Questrial, sans-serif",
                  fontSize: "clamp(36px, 5.5vw, 64px)",
                  fontWeight: 400,
                  color: "#131313",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                Everything your brand needs to{" "}
                <span
                  style={{
                    color: "transparent",
                    WebkitTextStroke: "2px #131313",
                  }}
                >
                  dominate.
                </span>
              </h2>
            </div>

            <div style={{ maxWidth: "340px" }}>
              <p
                style={{
                  fontFamily: "Urbanist, sans-serif",
                  fontSize: "clamp(15px, 1.6vw, 17px)",
                  color: "rgba(19,19,19,0.6)",
                  margin: "0 0 24px 0",
                  lineHeight: 1.7,
                }}
              >
                We don't do one-size-fits-all. Every service is built around
                your growth stage and goals.
              </p>
              <button
                style={{
                  background: "transparent",
                  border: "1.5px solid #131313",
                  borderRadius: "999px",
                  padding: "12px 28px",
                  fontFamily: "Urbanist, sans-serif",
                  fontSize: "clamp(13px, 1.4vw, 15px)",
                  fontWeight: 600,
                  color: "#131313",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#131313";
                  (e.currentTarget as HTMLButtonElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = "#131313";
                }}
              >
                View All Services
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 11L11 3M11 3H5M11 3V9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "clamp(16px, 2vw, 24px)",
            }}
          >
            {services.map((service, i) => (
              <ServiceCard key={service.number} service={service} index={i} />
            ))}
          </div>

          {/* Bottom Stats Bar */}
          <div
            style={{
              marginTop: "clamp(48px, 7vw, 80px)",
              background: "#131313",
              borderRadius: "28px",
              padding: "clamp(28px, 4vw, 44px) clamp(24px, 5vw, 64px)",
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(24px, 4vw, 0px)",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            {[
              { value: "200+", label: "Campaigns Launched" },
              { value: "3.8×", label: "Avg. ROAS Delivered" },
              { value: "98%", label: "Client Retention Rate" },
              { value: "$40M+", label: "Ad Spend Managed" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  textAlign: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontFamily: "Questrial, sans-serif",
                    fontSize: "clamp(32px, 4.5vw, 52px)",
                    color: "#ffffff",
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "Urbanist, sans-serif",
                    fontSize: "clamp(12px, 1.3vw, 14px)",
                    color: "rgba(255,255,255,0.45)",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}