import React from "react";
import { Link } from "react-router-dom";

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.653 0L5.523 6.27L0.62 11.5H1.7L6.01 6.93L9.5 11.5H13.35L8.19 4.86L12.74 0H11.66L7.7 4.2L4.5 0H0.653ZM2.24 0.79H4.1L11.76 10.71H9.9L2.24 0.79Z" fill="white"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="12" height="12" rx="3.5" stroke="white" strokeWidth="1.2" fill="none"/>
    <circle cx="7" cy="7" r="2.8" stroke="white" strokeWidth="1.2" fill="none"/>
    <circle cx="10.2" cy="3.8" r="0.6" fill="white"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="12" height="12" rx="2" stroke="white" strokeWidth="1.2" fill="none"/>
    <path d="M3.5 5.5H5V10.5H3.5V5.5ZM4.25 4.8C3.84 4.8 3.5 4.46 3.5 4.05C3.5 3.64 3.84 3.3 4.25 3.3C4.66 3.3 5 3.64 5 4.05C5 4.46 4.66 4.8 4.25 4.8ZM6 5.5H7.4V6.15C7.65 5.75 8.15 5.4 8.85 5.4C10.15 5.4 10.5 6.2 10.5 7.3V10.5H9V7.6C9 7.05 8.9 6.5 8.2 6.5C7.5 6.5 7.4 7.05 7.4 7.6V10.5H6V5.5Z" fill="white"/>
  </svg>
);

const PinterestIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 1C3.69 1 1 3.69 1 7C1 9.54 2.56 11.72 4.8 12.67C4.75 12.23 4.71 11.55 4.83 11.07L5.58 7.92C5.58 7.92 5.37 7.5 5.37 6.88C5.37 5.9 5.93 5.17 6.63 5.17C7.22 5.17 7.5 5.62 7.5 6.15C7.5 6.74 7.12 7.63 6.92 8.46C6.75 9.15 7.26 9.72 7.94 9.72C9.16 9.72 10.1 8.44 10.1 6.59C10.1 4.94 8.92 3.79 7.02 3.79C4.85 3.79 3.57 5.41 3.57 7.08C3.57 7.67 3.8 8.3 4.08 8.62C4.13 8.68 4.14 8.73 4.12 8.79L3.88 9.76C3.85 9.87 3.79 9.89 3.67 9.84C2.8 9.43 2.27 8.18 2.27 7.05C2.27 4.72 3.97 2.59 7.2 2.59C9.8 2.59 11.8 4.42 11.8 6.56C11.8 8.81 10.35 10.62 8.33 10.62C7.62 10.62 6.96 10.25 6.73 9.82L6.35 11.25C6.18 11.87 5.74 12.65 5.46 13.1C5.96 13.25 6.47 13.33 7 13.33C10.31 13.33 13 10.64 13 7.33C13 4.02 10.31 1.33 7 1.33L7 1Z" fill="white"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.8 3.8C12.65 3.25 12.2 2.8 11.65 2.65C10.65 2.4 7 2.4 7 2.4C7 2.4 3.35 2.4 2.35 2.65C1.8 2.8 1.35 3.25 1.2 3.8C0.95 4.8 0.95 7 0.95 7C0.95 7 0.95 9.2 1.2 10.2C1.35 10.75 1.8 11.2 2.35 11.35C3.35 11.6 7 11.6 7 11.6C7 11.6 10.65 11.6 11.65 11.35C12.2 11.2 12.65 10.75 12.8 10.2C13.05 9.2 13.05 7 13.05 7C13.05 7 13.05 4.8 12.8 3.8ZM5.75 9V5L9 7L5.75 9Z" fill="white"/>
  </svg>
);

// ─── Social links config ───────────────────────────────────────────────────────
const SOCIAL_LINKS = [
  { icon: <XIcon />,         href: "https://x.com/BoomsaVenture" },
  { icon: <InstagramIcon />, href: "https://www.instagram.com/boomsaventures/" },
  { icon: <LinkedInIcon />,  href: "https://www.linkedin.com/company/boomsa-ventures/?viewAsMember=true" },
  { icon: <PinterestIcon />, href: "https://kr.pinterest.com/Boomsaventure/" },
  { icon: <YoutubeIcon />,   href: "https://www.youtube.com/@Boomsaventures" },
];

const SocialButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      width: 39,
      height: 39,
      background: "rgba(255,255,255,0.17)",
      borderRadius: 30,
      backdropFilter: "blur(40px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: "pointer",
      textDecoration: "none",
    }}
  >
    {children}
  </a>
);

// ─── Nav links — mirrored from Navbar ─────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Expertise", href: "/expertise" },
  { label: "Case Studies", href: "/case-studies" },
];

export default function BoomsaFooter() {
  return (
    <>
      {/* Hide watermark on mobile only */}
      <style>{`
        @media (max-width: 768px) {
          .boomsa-watermark {
            display: none !important;
          }
        }
      `}</style>

      <div
        style={{
          width: "100%",
          background: "white",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#151313",
            borderTopLeftRadius: 80,
            borderTopRightRadius: 80,
            paddingTop: 60,
            paddingBottom: 40,
            paddingLeft: 20,
            paddingRight: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 88,
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          {/* Watermark text — hidden on mobile via CSS class */}
          <div
            className="boomsa-watermark"
            style={{
              position: "absolute",
              top: 190,
              transform: "translateX(-50%)",
              width: "50%",
              textAlign: "center",
              fontSize: 310,
              fontFamily: "'General Sans', 'DM Sans', sans-serif",
              fontWeight: 800,
              color: "white",
              opacity: 0.05,
              letterSpacing: -4,
              pointerEvents: "none",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            BOOMSA
          </div>

          {/* Gradient overlay over watermark */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              top: 216,
              width: 1200,
              height: 154,
              background: "linear-gradient(180deg, #151313 0%, rgba(21,19,19,0) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Main footer content row */}
          <div
            style={{
              width: "100%",
              maxWidth: 1207,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 48,
              position: "relative",
              zIndex: 1,
              flexWrap: "wrap",
            }}
          >
            {/* Brand column */}
            <div style={{ maxWidth: 402, display: "flex", flexDirection: "column", gap: 16 }}>
              <Link to="/">
                <img
                  src="https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/logo-red.png"
                  alt="BOOMSA"
                  style={{ height: 32, width: "auto", display: "block" }}
                />
              </Link>

              <p
                style={{
                  color: "white",
                  fontSize: 15,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                Boomsa is a full-service digital marketing company specialising in web development, SEO, creative, social media, influencer marketing, and programmatic advertising.
              </p>
              <div
                style={{
                  color: "white",
                  fontSize: 13.5,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 400,
                }}
              >
                hey@boomsaventures.com
              </div>
            </div>

            {/* Quick Links — from Navbar */}
            <div style={{ display: "flex", flexDirection: "column", gap: 21 }}>
              <div
                style={{
                  color: "white",
                  fontSize: 18,
                  fontFamily: "'General Sans', 'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                Quick Links
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    style={{
                      color: "white",
                      fontSize: 13.5,
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 400,
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Us */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  color: "white",
                  fontSize: 18,
                  fontFamily: "'General Sans', 'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                Contact US
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 15,
                    fontFamily: "Inter, sans-serif",
                    lineHeight: "24px",
                  }}
                >
                  Call Us Directly
                </div>
                <div
                  style={{
                    color: "white",
                    fontSize: 15,
                    fontFamily: "Inter, sans-serif",
                    lineHeight: "24px",
                  }}
                >
                  805-606-7778
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 15,
                    fontFamily: "Inter, sans-serif",
                    lineHeight: "24px",
                  }}
                >
                  Location
                </div>
                <div
                  style={{
                    color: "white",
                    fontSize: 15,
                    fontFamily: "Inter, sans-serif",
                    lineHeight: "24px",
                    maxWidth: 155,
                  }}
                >
                  New Door No.782, Old No.427, 1st Floor, Anna Salai, Nandanam, Chennai, Tamil Nadu <br/> 600 035.
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              width: "100%",
              maxWidth: 1320,
              height: 0,
              border: "none",
              borderTop: "0.75px solid rgba(255,255,255,0.6)",
              margin: "-44px 0",
            }}
          />

          {/* Bottom row */}
          <div
            style={{
              width: "100%",
              maxWidth: 1207,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                color: "white",
                fontSize: 15,
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
              }}
            >
              All rights reserved — 2026 © boomsaventures
            </div>

            {/* Social icons — now with real links */}
            <div style={{ display: "flex", flexDirection: "row", gap: 6, alignItems: "center" }}>
              {SOCIAL_LINKS.map((social, i) => (
                <SocialButton key={i} href={social.href}>
                  {social.icon}
                </SocialButton>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}