import { useEffect, useRef, useState } from "react";

// ─── Brand logo SVGs ──────────────────────────────────────────────────────────

function SamsungLogo({ size = 1 }: { size?: number }) {
  return (
    <svg width={90 * size} height={14 * size} viewBox="0 0 90 14">
      <text x="0" y="12" fontSize={12 * size} fontWeight="500" fill="white"
        fontFamily="sans-serif" letterSpacing="2.5">SAMSUNG</text>
    </svg>
  );
}

function LGLogo({ size = 1 }: { size?: number }) {
  return (
    <svg width={46 * size} height={26 * size} viewBox="0 0 46 26">
      <circle cx="13" cy="13" r="12" stroke="white" strokeWidth="1.4" fill="none" />
      <text x="4" y="18" fontSize={13 * size} fontWeight="700" fill="white" fontFamily="sans-serif">LG</text>
    </svg>
  );
}

function VodafoneLogo({ size = 1 }: { size?: number }) {
  return (
    <svg width={85 * size} height={20 * size} viewBox="0 0 85 20">
      <circle cx="9" cy="10" r="8" fill="#E60000" />
      <text x="21" y="14" fontSize={11 * size} fill="white" fontFamily="sans-serif">vodafone</text>
    </svg>
  );
}

function INGLogo({ size = 1 }: { size?: number }) {
  return (
    <svg width={50 * size} height={20 * size} viewBox="0 0 50 20">
      <rect x="0" y="2" width="15" height="15" rx="2.5" fill="#FF6200" />
      <text x="2" y="13" fontSize={9 * size} fill="white" fontFamily="sans-serif" fontWeight="700">ING</text>
      <text x="19" y="14" fontSize={10 * size} fill="white" fontFamily="sans-serif" fontWeight="500">ING</text>
    </svg>
  );
}

function LogitechLogo({ size = 1 }: { size?: number }) {
  return (
    <svg width={76 * size} height={20 * size} viewBox="0 0 76 20">
      <text x="0" y="14" fontSize={12 * size} fill="white" fontFamily="sans-serif" fontWeight="400" letterSpacing="0.3">logitech</text>
    </svg>
  );
}

// ─── Brand / arc data ─────────────────────────────────────────────────────────

const BRANDS = [
  { id: "s1",  Logo: SamsungLogo,  arc: 0, speed: 0.00018, start: 0.18 },
  { id: "i1",  Logo: INGLogo,      arc: 0, speed: 0.00018, start: 0.55 },
  { id: "v1",  Logo: VodafoneLogo, arc: 0, speed: 0.00018, start: 0.82 },
  { id: "s2",  Logo: SamsungLogo,  arc: 1, speed: 0.00015, start: 0.10 },
  { id: "lg1", Logo: LGLogo,       arc: 1, speed: 0.00015, start: 0.38 },
  { id: "v2",  Logo: VodafoneLogo, arc: 1, speed: 0.00015, start: 0.65 },
  { id: "i2",  Logo: INGLogo,      arc: 1, speed: 0.00015, start: 0.88 },
  { id: "i3",  Logo: INGLogo,      arc: 2, speed: 0.00012, start: 0.05 },
  { id: "lg2", Logo: LGLogo,       arc: 2, speed: 0.00012, start: 0.28 },
  { id: "s3",  Logo: SamsungLogo,  arc: 2, speed: 0.00012, start: 0.52 },
  { id: "l1",  Logo: LogitechLogo, arc: 2, speed: 0.00012, start: 0.75 },
  { id: "v3",  Logo: VodafoneLogo, arc: 3, speed: 0.00009, start: 0.12 },
  { id: "lg3", Logo: LGLogo,       arc: 3, speed: 0.00009, start: 0.40 },
  { id: "s4",  Logo: SamsungLogo,  arc: 3, speed: 0.00009, start: 0.68 },
  { id: "l2",  Logo: LogitechLogo, arc: 3, speed: 0.00009, start: 0.92 },
  { id: "l3",  Logo: LogitechLogo, arc: 4, speed: 0.00007, start: 0.05 },
  { id: "s5",  Logo: SamsungLogo,  arc: 4, speed: 0.00007, start: 0.45 },
  { id: "i4",  Logo: INGLogo,      arc: 4, speed: 0.00007, start: 0.75 },
];

const ARCS = [
  { rxP: 0.30, ryP: 0.16, cyP: 0.92 },
  { rxP: 0.37, ryP: 0.22, cyP: 0.95 },
  { rxP: 0.44, ryP: 0.30, cyP: 0.98 },
  { rxP: 0.52, ryP: 0.40, cyP: 1.02 },
  { rxP: 0.60, ryP: 0.52, cyP: 1.06 },
];

// ─── Canvas dome ──────────────────────────────────────────────────────────────

function DomeCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      const ctx = canvas.getContext("2d")!;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      const cx    = W / 2;
      // dome center is pushed below canvas so only top arc is visible
      const domeY = H * 1.10;
      const domeRX = W * 0.46;
      const domeRY = H * 0.90;

      // helper — clipped elliptical dome fill + stroke rim
      const drawLayer = (
        scaleX: number, scaleY: number,
        fillTop: string, fillMid: string, fillBot: string,
        rimColor: string, rimW: number
      ) => {
        const rx = domeRX * scaleX;
        const ry = domeRY * scaleY;
        const topY = domeY - ry;

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, domeY, rx, ry, 0, Math.PI, 2 * Math.PI);
        ctx.clip();

        const fill = ctx.createLinearGradient(cx, topY, cx, domeY);
        fill.addColorStop(0,    fillTop);
        fill.addColorStop(0.10, fillMid);
        fill.addColorStop(0.55, fillBot);
        fill.addColorStop(1,    "rgba(3,0,0,1)");
        ctx.beginPath();
        ctx.ellipse(cx, domeY, rx, ry, 0, 0, 2 * Math.PI);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.restore();

        // arc rim stroke — only the top visible arc
        ctx.beginPath();
        ctx.ellipse(cx, domeY, rx, ry, 0, Math.PI * 1.03, Math.PI * 1.97);
        ctx.strokeStyle = rimColor;
        ctx.lineWidth   = rimW;
        ctx.stroke();
      };

      // ── layer 1: outermost dark halo ────────────────────────────────────
      drawLayer(
        1.14, 1.12,
        "rgba(100,18,6,0.85)", "rgba(40,6,2,0.95)", "rgba(8,1,0,1)",
        "rgba(150,40,15,0.28)", 1.2
      );
      // ── layer 2: mid dome ───────────────────────────────────────────────
      drawLayer(
        1.03, 1.01,
        "rgba(180,42,14,0.90)", "rgba(85,14,5,0.97)", "rgba(16,2,1,1)",
        "rgba(210,80,32,0.48)", 1.8
      );
      // ── layer 3: main bright red dome ───────────────────────────────────
      drawLayer(
        0.88, 0.87,
        "rgba(228,72,26,0.96)", "rgba(135,26,9,0.99)", "rgba(28,4,2,1)",
        "rgba(255,150,70,0.65)", 2.4
      );

      // ── hot white-pink rim crown ─────────────────────────────────────────
      const rimY = domeY - domeRY * 0.87;
      const rimGrad = ctx.createRadialGradient(cx, rimY + 6, 0, cx, rimY + 6, domeRX * 0.52);
      rimGrad.addColorStop(0,    "rgba(255,248,238,0.96)");
      rimGrad.addColorStop(0.07, "rgba(255,210,140,0.88)");
      rimGrad.addColorStop(0.20, "rgba(230,85,32,0.52)");
      rimGrad.addColorStop(0.48, "rgba(160,32,10,0.16)");
      rimGrad.addColorStop(1,    "rgba(0,0,0,0)");
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, domeY, domeRX * 0.88, domeRY * 0.87, 0, Math.PI * 1.04, Math.PI * 1.96);
      ctx.lineWidth   = 32;
      ctx.strokeStyle = rimGrad;
      ctx.stroke();
      ctx.restore();

      // ── vertical corona rays ─────────────────────────────────────────────
      const rayCount  = 16;
      const raySpreadX = domeRX * 0.50;
      for (let i = 0; i < rayCount; i++) {
        const t       = (i / (rayCount - 1)) - 0.5;   // –0.5 … +0.5
        const rx2     = cx + t * raySpreadX * 2;
        const falloff = 1 - Math.abs(t) * 1.8;
        if (falloff <= 0) continue;
        const rayH  = H * 0.60 * falloff;
        const alpha = 0.075 * falloff;
        const rg    = ctx.createLinearGradient(rx2, rimY, rx2, rimY - rayH);
        rg.addColorStop(0,   `rgba(255,185,100,${(alpha * 1.9).toFixed(3)})`);
        rg.addColorStop(0.28,`rgba(200,60,20,${alpha.toFixed(3)})`);
        rg.addColorStop(1,   "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.moveTo(rx2 - 1.8, rimY);
        ctx.lineTo(rx2 + 1.8, rimY);
        ctx.lineTo(rx2 + 0.5, rimY - rayH);
        ctx.lineTo(rx2 - 0.5, rimY - rayH);
        ctx.fillStyle = rg;
        ctx.fill();
      }

      // ── central hotspot glow ─────────────────────────────────────────────
      const hg = ctx.createRadialGradient(cx, rimY + 3, 0, cx, rimY + 3, domeRX * 0.30);
      hg.addColorStop(0,    "rgba(255,255,245,0.52)");
      hg.addColorStop(0.12, "rgba(255,225,160,0.38)");
      hg.addColorStop(0.36, "rgba(220,72,25,0.18)");
      hg.addColorStop(1,    "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.ellipse(cx, rimY + 3, domeRX * 0.30, H * 0.18, 0, 0, 2 * Math.PI);
      ctx.fillStyle = hg;
      ctx.fill();
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 }}
    />
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function BrandsOrbitSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef       = useRef<number>(0);
  const anglesRef    = useRef<Record<string, number>>(
    Object.fromEntries(BRANDS.map((b) => [b.id, b.start * Math.PI]))
  );
  const [positions, setPositions] = useState<
    { id: string; x: number; y: number; alpha: number; size: number }[]
  >([]);

  useEffect(() => {
    let last = 0;
    const tick = (ts: number) => {
      const dt = ts - last;
      last = ts;
      const el = containerRef.current;
      if (!el) { rafRef.current = requestAnimationFrame(tick); return; }
      const W = el.clientWidth;
      const H = el.clientHeight;
      const cx = W / 2;

      setPositions(
        BRANDS.map((b) => {
          anglesRef.current[b.id] = (anglesRef.current[b.id] + b.speed * dt) % Math.PI;
          const angle = anglesRef.current[b.id];
          const arc   = ARCS[b.arc];
          const x = cx + W * arc.rxP * Math.cos(Math.PI - angle);
          const y = H * arc.cyP - H * arc.ryP * Math.sin(angle);
          const s = Math.sin(angle);
          return { id: b.id, x, y, alpha: Math.max(0.12, Math.min(1, s * 1.7)), size: 0.5 + s * 0.52 };
        })
      );
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div style={{ width: "100%", background: "#080808", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');`}</style>

      <div ref={containerRef} style={{ position: "relative", width: "100%", maxWidth: 1100, height: "clamp(380px,60vw,680px)", overflow: "hidden" }}>

        {/* canvas dome */}
        <DomeCanvas />

        {/* faint orbit ring lines */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }}
          viewBox="0 0 100 100" preserveAspectRatio="none">
          {ARCS.map((arc, i) => (
            <ellipse key={i} cx="50" cy={arc.cyP * 100}
              rx={arc.rxP * 100} ry={arc.ryP * 100}
              fill="none" stroke="white"
              strokeWidth={0.15 - i * 0.02}
              opacity={Math.max(0, 0.10 - i * 0.013)} />
          ))}
        </svg>

        {/* edge fades */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(180deg,#080808 0%,transparent 100%)", pointerEvents: "none", zIndex: 4 }} />
        <div style={{ position: "absolute", inset: "0 auto 0 0", width: "11%", background: "linear-gradient(90deg,#080808,transparent)", pointerEvents: "none", zIndex: 4 }} />
        <div style={{ position: "absolute", inset: "0 0 0 auto", width: "11%", background: "linear-gradient(270deg,#080808,transparent)", pointerEvents: "none", zIndex: 4 }} />

        {/* animated logos */}
        {positions.map((pos) => {
          const b = BRANDS.find((x) => x.id === pos.id)!;
          const Logo = b.Logo;
          return (
            <div key={pos.id} style={{ position: "absolute", left: pos.x, top: pos.y, transform: "translate(-50%,-50%)", opacity: pos.alpha, zIndex: 5, pointerEvents: "none", willChange: "transform,opacity" }}>
              <Logo size={pos.size} />
            </div>
          );
        })}

        {/* BOOMSA watermark */}
        <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", fontSize: "clamp(52px,14vw,160px)", fontFamily: "'Bebas Neue','Arial Black',sans-serif", fontWeight: 900, color: "rgba(255,255,255,0.055)", letterSpacing: "0.04em", whiteSpace: "nowrap", lineHeight: 1, userSelect: "none", pointerEvents: "none", zIndex: 6 }}>
          BOOMSA
        </div>
      </div>

      <div style={{ paddingBottom: "clamp(32px,5vw,60px)", paddingTop: "clamp(12px,2vw,24px)", textAlign: "center", color: "rgba(255,255,255,0.40)", fontSize: "clamp(11px,1.3vw,14px)", letterSpacing: "0.14em", fontFamily: "sans-serif" }}>
        TRUSTED BY GLOBAL BRANDS
      </div>
    </div>
  );
}