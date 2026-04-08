import { useState } from "react";

// ── SVG Social Icons ──────────────────────────────────────────────
const TwitterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);
const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const YoutubeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const socialIcons = [
  { Icon: TwitterIcon, label: "Twitter" },
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: LinkedInIcon, label: "LinkedIn" },
  { Icon: YoutubeIcon, label: "YouTube" },
];

const quickLinks = ["Home", "Brands", "Works", "Approaches"];
const supportLinks = ["Style guide", "License", "Changelog", "404 Error"];

// ── Component ─────────────────────────────────────────────────────
export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    /* Outer white wrapper */
    <div
      style={{
        width: "100%",
        background: "white",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Decorative rotated blur box */}
      <div
        style={{
          width: "129px",
          height: "129px",
          position: "absolute",
          right: "160px",
          top: "0px",
          transform: "rotate(42deg)",
          background: "white",
          boxShadow: "20px 20px 20px rgba(0,0,0,0.08)",
          filter: "blur(10px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Dark footer panel ── */}
      <div
        style={{
          width: "100%",
          paddingTop: "60px",
          paddingBottom: "40px",
          paddingLeft: "20px",
          paddingRight: "20px",
          position: "relative",
          background: "#151313",
          overflow: "hidden",
          borderTopLeftRadius: "80px",
          borderTopRightRadius: "80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "88px",
          boxSizing: "border-box",
          zIndex: 1,
        }}
      >
        {/* Background watermark image */}
        <img
          src="https://placehold.co/1204x254"
          alt=""
          aria-hidden
          style={{
            width: "1204px",
            height: "254px",
            position: "absolute",
            left: "102px",
            top: "180px",
            opacity: 0.05,
            pointerEvents: "none",
            maxWidth: "none",
          }}
        />

        {/* Gradient overlay */}
        <div
          style={{
            width: "1200px",
            height: "191px",
            position: "absolute",
            left: "104px",
            top: "216px",
            background: "linear-gradient(180deg, #151313 0%, rgba(21,19,19,0) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* ── Top row: description + email + logo + link columns ── */}
        <div
          style={{
            width: "100%",
            maxWidth: "1207px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            gap: "72px",
            flexWrap: "wrap",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Brand description */}
          <p
            style={{
              width: "402px",
              maxWidth: "100%",
              color: "white",
              fontSize: "15px",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: "1.6",
              margin: 0,
              flexShrink: 0,
            }}
          >
            Empowering brands to connect with top NRI creators across the world.
            We help you scale globally through authentic influencer-driven marketing.
          </p>

          {/* Email */}
          <span
            style={{
              color: "white",
              fontSize: "13.5px",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              lineHeight: "19.5px",
              flexShrink: 0,
              alignSelf: "flex-start",
            }}
          >
            boomsa@example.com
          </span>

          {/* Logo placeholder */}
          <img
            src="https://placehold.co/140x29"
            alt="Logo"
            style={{ width: "139.5px", height: "29.28px", flexShrink: 0 }}
          />

          {/* Link columns */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: "clamp(40px, 8vw, 220px)",
              flexWrap: "wrap",
              flex: "1 1 0",
            }}
          >
            {/* Quick Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "21px" }}>
              <span
                style={{
                  color: "white",
                  fontSize: "18px",
                  fontFamily: "'General Sans', 'Inter', sans-serif",
                  fontWeight: 600,
                  lineHeight: "25.5px",
                }}
              >
                Quick Links
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {quickLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    onMouseEnter={() => setHoveredLink(`ql-${link}`)}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{
                      color: hoveredLink === `ql-${link}` ? "rgba(255,255,255,0.6)" : "white",
                      fontSize: "13.5px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      lineHeight: "19.5px",
                      textDecoration: "none",
                      transition: "color 0.2s",
                      cursor: "pointer",
                    }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Support */}
            <div style={{ display: "flex", flexDirection: "column", gap: "21px" }}>
              <span
                style={{
                  color: "white",
                  fontSize: "18px",
                  fontFamily: "'General Sans', 'Inter', sans-serif",
                  fontWeight: 600,
                  lineHeight: "25.5px",
                }}
              >
                Support
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {supportLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    onMouseEnter={() => setHoveredLink(`sp-${link}`)}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{
                      color: hoveredLink === `sp-${link}` ? "rgba(255,255,255,0.6)" : "white",
                      fontSize: "13.5px",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      lineHeight: "19.5px",
                      textDecoration: "none",
                      transition: "color 0.2s",
                      cursor: "pointer",
                    }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact US */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <span
                style={{
                  color: "white",
                  fontSize: "18px",
                  fontFamily: "'General Sans', 'Inter', sans-serif",
                  fontWeight: 600,
                  lineHeight: "25.5px",
                }}
              >
                Contact US
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", fontFamily: "'Inter',sans-serif", lineHeight: "24px" }}>
                  Call Us Directly
                </span>
                <span style={{ color: "white", fontSize: "15px", fontFamily: "'Inter',sans-serif", lineHeight: "24px" }}>
                  888 456 7890
                </span>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", fontFamily: "'Inter',sans-serif", lineHeight: "24px" }}>
                  Location
                </span>
                <span style={{ color: "white", fontSize: "15px", fontFamily: "'Inter',sans-serif", lineHeight: "24px", width: "155px" }}>
                  410 Sandtown, California 94001, USA
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <p
          style={{
            color: "white",
            fontSize: "15px",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            lineHeight: "24px",
            margin: 0,
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          All rights reserved — 2024 © Hurraytheme
        </p>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            maxWidth: "1320px",
            height: "1px",
            background: "rgba(255,255,255,0.6)",
            position: "relative",
            zIndex: 1,
          }}
        />

        {/* Social icons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            position: "relative",
            zIndex: 1,
          }}
        >
          {socialIcons.map(({ Icon, label }) => (
            <button
              key={label}
              aria-label={label}
              onMouseEnter={() => setHoveredSocial(label)}
              onMouseLeave={() => setHoveredSocial(null)}
              style={{
                width: "39px",
                height: "39px",
                borderRadius: "30px",
                background: hoveredSocial === label ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.17)",
                backdropFilter: "blur(40px)",
                WebkitBackdropFilter: "blur(40px)",
                border: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 0.2s ease, transform 0.2s ease",
                transform: hoveredSocial === label ? "translateY(-2px)" : "translateY(0)",
                flexShrink: 0,
              }}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}