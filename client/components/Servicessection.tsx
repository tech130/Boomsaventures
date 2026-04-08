import { useRef, useState, useEffect } from "react";

interface Service {
  title: string;
  description: string;
  image: string;
  slug: string;
}

const SERVICES: Service[] = [
  {
    title: "Creative & Design",
    description:
      "We build brand-aligned visuals, campaign creatives, and content that earns attention across every format and platform. From concept to final asset — sharp, strategic, and on brand.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s1.png",
    slug: "/Creative-Design",
  },
  {
    title: "Influencer Marketing",
    description:
      "We identify, brief, and manage creator partnerships that connect your brand to the right audiences authentically. Every collaboration is scoped for reach, relevance, and results.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s2.png",
    slug: "/InfluencerMarket",
  },
  {
    title: "Web Development",
    description:
      "Your website is your best-performing salesperson. We build fast, conversion-ready websites that are SEO-optimised, mobile-first, and built to grow with your business.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s3.png",
    slug: "/webDev",
  },
  {
    title: "Social Media Optimization (SMO)",
    description:
      "Your audience lives on social. We make sure your brand shows up, stands out, and keeps them coming back. Organic strategy, content, and community — built for growth.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s4.png",
    slug: "/Smo",
  },
  {
    title: "Digital Advertising",
    description:
      "Every ad placed with purpose. We run paid campaigns across search, social, and programmatic networks — the right audience, at the right moment, at the right cost.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s5.png",
    slug: "/Digital-ads",
  },
  {
    title: "Social Media Management",
    description:
      "Consistent presence. Consistent growth. We handle your content calendar, publishing, engagement, and reporting across every platform so your brand never goes quiet.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s6.png",
    slug: "/Smm",
  },
  {
    title: "SEO & Content Strategy",
    description:
      "Rank higher, reach further. We craft data-driven SEO strategies and content plans that drive organic traffic, build authority, and keep your brand visible long-term.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s7.png",
    slug: "/Seo",
  },
  {
    title: "Brand & Campaign Consulting",
    description:
      "From positioning to go-to-market, we partner with your team to shape campaigns that are coherent, compelling, and built to convert across every channel you operate in.",
    image: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/s8.png",
    slug: "/ContentMarket",
  },
];

/* ─── Orb background inside each card ─── */
function OrbBg() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        borderRadius: "inherit",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "200%",
          top: "-20%",
          right: "20%",
          background: "#CF000C",
          borderRadius: "100%",
          filter: "blur(80px)",
          opacity: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "55%",
          height: "60%",
          bottom: "-15%",
          left: "-15%",
          background: "#D16421",
          borderRadius: "80%",
          filter: "blur(75px)",
          opacity: 1,
        }}
      />
    </div>
  );
}

/* ─── Hook: current breakpoint ─── */
type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl";

function useBreakpoint(): Breakpoint {
  const getBreakpoint = (w: number): Breakpoint => {
    if (w < 480) return "xs";
    if (w < 640) return "sm";
    if (w < 900) return "md";
    if (w < 1200) return "lg";
    return "xl";
  };

  const [bp, setBp] = useState<Breakpoint>(() =>
    getBreakpoint(typeof window !== "undefined" ? window.innerWidth : 1280)
  );

  useEffect(() => {
    const handler = () => setBp(getBreakpoint(window.innerWidth));
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return bp;
}

/* ─── Individual service card ─── */
function ServiceCard({
  service,
  index,
  cardHeight,
  imgWidth,
  titleSize,
  descSize,
  fromLeft,
}: {
  service: Service;
  index: number;
  cardHeight: number;
  imgWidth: string;
  titleSize: string;
  descSize: string;
  fromLeft: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleInteractionStart = () => setHovered(true);
  const handleInteractionEnd = () => setHovered(false);

  return (
    <div
      ref={cardRef}
      onClick={() => { window.location.href = service.slug; }}
      onMouseEnter={handleInteractionStart}
      onMouseLeave={handleInteractionEnd}
      onTouchStart={handleInteractionStart}
      onTouchEnd={handleInteractionEnd}
      style={{
        width: "100%",
        opacity: visible ? 1 : 0,
        cursor: "pointer",
        transform: visible
          ? hovered
            ? "translateY(-6px)"
            : "translateY(0)"
          : `translateX(${fromLeft ? "-60px" : "60px"})`,
        transition: visible
          ? `opacity 0.55s ease ${index * 0.07}s, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${index * 0.07}s`
          : "none",
      }}
    >
      {/* Image box */}
      <div
        style={{
          height: `${cardHeight}px`,
          borderRadius: "32px",
          overflow: "hidden",
          position: "relative",
          background: "#0d0d0d",
          transition: "box-shadow 0.3s ease",
          boxShadow: hovered
            ? "0 20px 50px rgba(0,0,0,0.20)"
            : "0 4px 18px rgba(0,0,0,0.07)",
        }}
      >
        <OrbBg />

        <img
          src={service.image}
          alt={service.title}
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            height: "100%",
            width: imgWidth,
            objectFit: "contain",
            objectPosition: "bottom right",
            zIndex: 1,
            transition: "transform 0.45s ease",
            transform: hovered ? "scale(1.04)" : "scale(1)",
          }}
        />

        {/* Hover vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.30) 0%, transparent 50%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />

        {/* Title overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 3,
            padding: "22px 22px 0",
            maxWidth: "58%",
          }}
        >
          <h3
            style={{
              fontFamily: "Urbanist, sans-serif",
              fontSize: titleSize,
              fontWeight: 700,
              color: "#ffffff",
              margin: 0,
              lineHeight: 1.2,
              textShadow: "0 2px 10px rgba(0,0,0,0.28)",
            }}
          >
            {service.title}
          </h3>
        </div>

        {/* Arrow button */}
        <div
          style={{
            position: "absolute",
            bottom: "18px",
            right: "20px",
            zIndex: 3,
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.18)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "scale(1)" : "scale(0.7)",
            transition: "opacity 0.28s ease, transform 0.28s ease",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
            <path
              d="M4 14L14 4M14 4H7M14 4V11"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Description */}
      <div style={{ padding: "10px 4px 0" }}>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: descSize,
            fontWeight: 400,
            color: "rgba(19,19,19,0.60)",
            margin: 0,
            lineHeight: 1.65,
          }}
        >
          {service.description}
        </p>
      </div>
    </div>
  );
}

/* ─── Main export ─── */
export function ServicesSection() {
  const bp = useBreakpoint();

  /* Layout config per breakpoint */
  const config = {
    xs: {
      columns: 1,
      cardHeight: 220,
      imgWidth: "65%",
      titleSize: "25px",
      descSize: "13px",
      gap: "18px",
      sectionPadding: "40px 16px 60px",
    },
    sm: {
      columns: 1,
      cardHeight: 240,
      imgWidth: "62%",
      titleSize: "20px",
      descSize: "13px",
      gap: "20px",
      sectionPadding: "48px 20px 64px",
    },
    md: {
      columns: 2,
      cardHeight: 240,
      imgWidth: "58%",
      titleSize: "20px",
      descSize: "13px",
      gap: "16px",
      sectionPadding: "48px 24px 64px",
    },
    lg: {
      columns: 2,
      cardHeight: 270,
      imgWidth: "60%",
      titleSize: "clamp(18px,2vw,26px)",
      descSize: "14px",
      gap: "18px",
      sectionPadding: "56px 32px 72px",
    },
    xl: {
      columns: 2,
      cardHeight: 300,
      imgWidth: "60%",
      titleSize: "clamp(20px,2.2vw,34px)",
      descSize: "16px",
      gap: "22px",
      sectionPadding: "60px 20px 80px",
    },
  }[bp];

  const isSingleCol = config.columns === 1;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&family=Urbanist:wght@600;700&display=swap');
      `}</style>

      <section
        style={{
          width: "100%",
          background: "white",
          padding: config.sectionPadding,
          fontFamily: "Poppins, sans-serif",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: bp === "xs" || bp === "sm" ? "32px" : "48px" }}>
          <h2
            style={{
              fontSize:
                bp === "xs"
                  ? "clamp(28px,8vw,36px)"
                  : bp === "sm"
                  ? "clamp(30px,7vw,40px)"
                  : bp === "md"
                  ? "clamp(32px,5vw,48px)"
                  : "clamp(36px,5vw,64px)",
              fontFamily: "Urbanist, sans-serif",
              fontWeight: 700,
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            <span style={{ color: "#000" }}>Services </span>
            <span style={{ color: "#D1212B" }}>We Offer</span>
          </h2>
        </div>

        {/* Grid */}
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          {isSingleCol ? (
            /* Single column */
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: config.gap,
              }}
            >
              {SERVICES.map((service, i) => (
                <ServiceCard
                  key={i}
                  service={service}
                  index={i}
                  cardHeight={config.cardHeight}
                  imgWidth={config.imgWidth}
                  titleSize={config.titleSize}
                  descSize={config.descSize}
                  fromLeft={i % 2 === 0}
                />
              ))}
            </div>
          ) : (
            /* Two-column grid */
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: config.gap,
              }}
            >
              {SERVICES.map((service, i) => (
                <ServiceCard
                  key={i}
                  service={service}
                  index={i}
                  cardHeight={config.cardHeight}
                  imgWidth={config.imgWidth}
                  titleSize={config.titleSize}
                  descSize={config.descSize}
                  fromLeft={i % 2 === 0}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}