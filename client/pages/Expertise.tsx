import { SEOHead } from "@/components/SEOHead";
import { Navbar } from "@/components/Navbar";
import BoomsaFooter from "@/components/Boomsafooter";
import BlueprintSection from "@/components/Blueprintsection";
import CTAsection from "@/components/CTAsection1";
import BuildSection from "@/components/Buildersection";
import Boostsection from "@/components/Boostsection";
import BroadcastSection from "@/components/Broadcastsection";
import Benchmarksection from "@/components/Benchmarksection";

// 👇 Change these paths to match your image filenames in /public/images/
const IMAGES = {
  blueprint: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex1.png",
  build:     "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex2.png",
  broadcast: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex3.png",
  boost:     "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex4.png",
  benchmark: "https://billiontags-media.s3.ap-south-1.amazonaws.com/Boomsaventures/ex5.png",
};

const BG_IMAGES = {
  p1: "/bg1.png",
  p2: "/bg2.png",
  p3: "/bg3.png",
  p4: "/bg4.png",
  p5: "/bg5.png",
};

function GridOverlay({ color = "white" }: { color?: string }) {
  const lines = Array.from({ length: 16 }, (_, i) => i * 104);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity: 0.07, zIndex: 0 }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        {lines.map((x) => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="100%" stroke={color} strokeWidth="1" />)}
        {lines.map((y) => <line key={`h${y}`} x1="0" y1={y} x2="100%" y2={y} stroke={color} strokeWidth="1" />)}
      </svg>
    </div>
  );
}

/** Top + Right bracket — only rendered on Panel01 */
function BracketTopRight() {
  const color = "rgba(255,255,255,0.4)";
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        right: 60,
        top: 100,
        width: 44,
        height: 470,
        zIndex: 5,
        borderTop: `1px solid ${color}`,
        borderRight: `1px solid ${color}`,
        borderBottom: `1px solid ${color}`,
      }}
    />
  );
}

function GhostNumber({ n, dark = false }: { n: string; dark?: boolean }) {
  return (
    <div
      className="absolute pointer-events-none select-none overflow-hidden"
      style={{
        zIndex: 2,
        top: 0,
        right: 0,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-end",
      }}
    >
      <span
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "clamp(180px, 28vw, 480px)",
          fontWeight: 400,
          color: dark ? "rgba(19,19,19,0.06)" : "rgba(255,255,255,0.06)",
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {n}
      </span>
    </div>
  );
}

function RedGlow({ style }: { style?: React.CSSProperties }) {
  return <div className="absolute rounded-full pointer-events-none" style={{ background: "#CF000C", filter: "blur(194px)", opacity: 0.85, zIndex: 1, ...style }} />;
}
function OrangeGlow({ style }: { style?: React.CSSProperties }) {
  return <div className="absolute rounded-full pointer-events-none" style={{ background: "#FF6607", filter: "blur(163px)", opacity: 0.7, zIndex: 1, ...style }} />;
}
function WhiteGlow({ style }: { style?: React.CSSProperties }) {
  return <div className="absolute rounded-full pointer-events-none" style={{ background: "white", filter: "blur(125px)", opacity: 0.55, zIndex: 1, ...style }} />;
}

function DarkGradient() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{
      zIndex: 4,
      background: "linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.28) 55%, transparent 100%)",
    }} />
  );
}
function LightGradient() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{
      zIndex: 4,
      background: "linear-gradient(to top, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.32) 55%, transparent 100%)",
    }} />
  );
}

function StepLabel({
  num, title, desc, dark = false, numAtTop = true,
}: {
  num: string; title: string; desc: string; dark?: boolean; numAtTop?: boolean;
}) {
  const text  = dark ? "#131313" : "#ffffff";
  const muted = dark ? "rgba(19,19,19,0.80)" : "rgba(255,255,255,0.80)";
  return (
    <>
      {/* Desktop labels — hidden on mobile */}
      <div
        className="absolute pointer-events-none hidden md:block"
        style={{
          zIndex: 20, left: 82,
          top:    numAtTop ? 83 : undefined,
          bottom: numAtTop ? undefined : 220,
          fontFamily: "Poppins, sans-serif", fontSize: 100, fontWeight: 400, color: text, lineHeight: 1,
        }}
      >
        {num}
      </div>
      <div
        className="absolute pointer-events-none hidden md:block"
        style={{
          zIndex: 20, left: 82, bottom: 72,
          fontFamily: "Questrial, sans-serif", fontSize: "clamp(52px, 6.5vw, 103px)", fontWeight: 400, color: text, lineHeight: 1,
        }}
      >
        {title}
      </div>
      <div
        className="absolute pointer-events-none hidden md:block"
        style={{
          zIndex: 20, right: 82, bottom: 110, maxWidth: 400,
          fontFamily: "Questrial, sans-serif", fontSize: "clamp(20px, 2.4vw, 40px)", fontWeight: 400, color: muted, lineHeight: 1.3,
        }}
      >
        {desc}
      </div>

      {/* Mobile labels — stacked at bottom */}
      <div
        className="absolute pointer-events-none flex flex-col md:hidden"
        style={{
          zIndex: 20,
          left: 0, right: 0, bottom: 0,
          padding: "24px 24px 36px",
          gap: 8,
        }}
      >
        <div style={{ fontFamily: "Questrial, sans-serif", fontSize: 36, fontWeight: 400, color: text, lineHeight: 1 }}>
          {title}
        </div>
        <div style={{ fontFamily: "Questrial, sans-serif", fontSize: 16, fontWeight: 400, color: muted, lineHeight: 1.4 }}>
          {desc}
        </div>
      </div>

      {/* Mobile number — top-left */}
      <div
        className="absolute pointer-events-none md:hidden"
        style={{
          zIndex: 20,
          left: 20,
          top: 80,
          fontFamily: "Poppins, sans-serif",
          fontSize: 64,
          fontWeight: 400,
          color: text,
          lineHeight: 1,
        }}
      >
        {num}
      </div>
    </>
  );
}

/** Full-cover background image — all panels */
function BackgroundImage({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      style={{ zIndex: 0, opacity: 1 }}
    />
  );
}

/** Default center image — anchored to lower half of section */
function CenteredImage({
  src,
  alt,
  opacity = 1,
}: {
  src: string;
  alt: string;
  opacity?: number;
}) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        zIndex: 3,
        left: 0,
        right: 0,
        bottom: 50,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxHeight: "100%",
          maxWidth: "100%",
          width: "100vh",
          height: "auto",
          objectFit: "contain",
          opacity,
          transform: "translateY(8%)",
        }}
      />
    </div>
  );
}

/** Panel02 image — left-aligned, anchored to lower half */
function LeftImage({
  src,
  alt,
  opacity = 1,
}: {
  src: string;
  alt: string;
  opacity?: number;
}) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        zIndex: 3,
        left: 0,
        right: 0,
        bottom: 50,
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        paddingLeft: "15%",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxHeight: "100%",
          maxWidth: "100%",
          width: "100vh",
          height: "auto",
          objectFit: "contain",
          opacity,
          transform: "translateY(8%)",
        }}
      />
    </div>
  );
}

/** Panel03 image — larger and anchored to top of section */
function TopImage({
  src,
  alt,
  opacity = 1,
}: {
  src: string;
  alt: string;
  opacity?: number;
}) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        zIndex: 3,
        left: -150,
        right: 0,
        top: -100,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxHeight: "100%",
          maxWidth: "100%",
          width: "200vh",
          height: "auto",
          objectFit: "contain",
          opacity,
        }}
      />
    </div>
  );
}

function Panel01() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: 700, background: "#0A0A0A" }}>
      <GridOverlay color="white" />
      <BackgroundImage src={BG_IMAGES.p1} />
      <RedGlow   style={{ width: 1028, height: 1028, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }} />
      <OrangeGlow style={{ width: 600, height: 606, left: "42%", top: "30%", transform: "translate(-50%,-50%)" }} />
      <OrangeGlow style={{ width: 500, height: 500, right: -80, bottom: -80, opacity: 0.45 }} />
      <RedGlow   style={{ width: 1099, height: 1091, left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: 0.35 }} />
      {/* <GhostNumber n="01" /> */}
      <CenteredImage src={IMAGES.blueprint} alt="Blueprint" opacity={1} />
      {/* <DarkGradient /> */}
      {/* <BracketTopRight /> */}
      <StepLabel num="01" title="Blueprint" desc="Define strategy, audience, and goals" numAtTop />
    </section>
  );
}

function Panel02() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: 700, background: "#ffffff" }}>
      {/* <GridOverlay color="#131313" /> */}
      <BackgroundImage src={BG_IMAGES.p2} />
      <WhiteGlow style={{ width: 839, height: 821, left: "45%", top: "30%", transform: "translate(-50%,-50%)" }} />
      {/* <GhostNumber n="02" dark /> */}
      <LeftImage src={IMAGES.build} alt="Build" opacity={1} />
      {/* <LightGradient /> */}
      <StepLabel num="02" title="Build" desc="Create assets, funnels, and campaigns" dark numAtTop />
    </section>
  );
}

function Panel03() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: 700, background: "#0A0A0A" }}>
      <GridOverlay color="white" />
      <BackgroundImage src={BG_IMAGES.p3} />
      <OrangeGlow style={{ width: 537, height: 537, left: 265, top: -127, opacity: 0.65 }} />
      <RedGlow    style={{ width: 877, height: 871, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }} />
      <OrangeGlow style={{ width: 512, height: 517, left: "50%", top: "50%", transform: "translate(-30%,-40%)", opacity: 0.55 }} />
      <OrangeGlow style={{ width: 362, height: 362, left: "45%", top: "30%", opacity: 0.5 }} />
      <RedGlow    style={{ width: 1096, height: 1191, left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: 0.3 }} />
      {/* <GhostNumber n="03" /> */}
      <TopImage src={IMAGES.broadcast} alt="Broadcast" opacity={1} />
      <DarkGradient />
      <StepLabel num="03" title="Broadcast" desc="Launch across channels" numAtTop={true} />
    </section>
  );
}

function Panel04() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: 700, background: "#ffffff" }}>
      <GridOverlay color="#131313" />
      <BackgroundImage src={BG_IMAGES.p4} />
      <WhiteGlow style={{ width: 839, height: 821, left: "45%", top: "30%", transform: "translate(-50%,-50%)" }} />
      <div className="absolute rounded-full pointer-events-none" style={{ width: 526, height: 515, left: "43%", top: "70%", transform: "translate(-50%,-50%)", background: "white", filter: "blur(78px)", opacity: 0.55, zIndex: 1 }} />
      {/* <GhostNumber n="04" dark /> */}
      <CenteredImage src={IMAGES.boost} alt="Boost" opacity={1} />
      {/* <LightGradient /> */}
      <StepLabel num="04" title="Boost" desc="Optimize performance & scale winners" dark numAtTop />
    </section>
  );
}

function Panel05() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: 700, background: "#0A0A0A" }}>
      <GridOverlay color="white" />
      <BackgroundImage src={BG_IMAGES.p5} />
      
      {/* <GhostNumber n="05" /> */}
      {/* <CenteredImage src={IMAGES.benchmark} alt="Benchmark" opacity={1} /> */}
      {/* <DarkGradient /> */}
      <StepLabel num="05" title="Benchmark" desc="Measure, Analyze, and Refine" numAtTop={true} />
    </section>
  );
}

export default function ExpertisePage() {
  return (
<>
      <SEOHead
        title="Expertise – Boomsaventures | Blueprint, Build, Broadcast, Boost, Benchmark"
        description="Discover Boomsaventures five-stage expertise framework: Blueprint, Build, Broadcast, Boost and Benchmark for measurable marketing results."
        canonical="https://boomsaventures.com/expertise"
        keywords="marketing expertise, brand blueprint, campaign strategy, performance boost, benchmark analytics"
      />
          <div className="w-full">
      <div className="relative z-50">
        <Navbar />
      </div>
      <BlueprintSection/>
      <BuildSection/>
      <BroadcastSection/>
      <Boostsection/>
      <Benchmarksection/>

      {/* <Panel01 /> */}
      {/* <Panel02 /> */}
      {/* <Panel03 /> */}
      {/* <Panel04 /> */}
      {/* <Panel05 /> */}
      
      <CTAsection/>
      <BoomsaFooter />
    </div>
    </>
  );
}