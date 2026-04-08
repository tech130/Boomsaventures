import { useEffect, useRef } from "react";

interface PlanetaryArcProps {
  /** Pass an image URL or imported asset, e.g. image={myImg} or image="/bg.png" */
  image?: string;
}

export default function PlanetaryArc({ image }: PlanetaryArcProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H * 1.12;
    const R = W * 0.58;

    if (image) {
      // ── If an image is provided, draw it as the full background ──
      const img = new Image();
      img.onload = () => {
        // Cover-fit the image onto the canvas
        const scale = Math.max(W / img.width, H / img.height);
        const sw = img.width * scale;
        const sh = img.height * scale;
        const sx = (W - sw) / 2;
        const sy = (H - sh) / 2;
        ctx.drawImage(img, sx, sy, sw, sh);

        // Layer overlay effects on top
        drawOverlays(ctx, W, H, cx, cy, R);
      };
      img.src = image;
    } else {
      // ── Procedural dark space background ──
      const bg = ctx.createRadialGradient(cx, H * 0.3, 0, cx, H * 0.5, W * 0.9);
      bg.addColorStop(0, "#1a0505");
      bg.addColorStop(0.4, "#0d0205");
      bg.addColorStop(1, "#000000");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      drawVerticalRays(ctx, W, H, cx, cy, R);
      drawArc(ctx, W, H, cx, cy, R);
      drawOverlays(ctx, W, H, cx, cy, R);
    }
  }, [image]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        width={1240}
        height={700}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────

function drawVerticalRays(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  cx: number,
  cy: number,
  R: number
) {
  for (let i = 0; i < 22; i++) {
    const x = cx - 260 + i * 26 + Math.random() * 6;
    const topY = H * 0.08 + Math.random() * 60;
    const arcTopY = cy - R;
    const rayW = 0.4 + Math.random() * 1.4;
    const rayGrad = ctx.createLinearGradient(x, topY, x, arcTopY);
    rayGrad.addColorStop(0, "rgba(255,80,60,0)");
    rayGrad.addColorStop(0.3, `rgba(255,80,60,${0.04 + Math.random() * 0.06})`);
    rayGrad.addColorStop(0.7, `rgba(255,60,40,${0.08 + Math.random() * 0.06})`);
    rayGrad.addColorStop(1, "rgba(255,100,80,0)");
    ctx.fillStyle = rayGrad;
    ctx.fillRect(x - rayW / 2, topY, rayW, arcTopY - topY);
  }
}

function drawArc(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  cx: number,
  cy: number,
  R: number
) {
  // Atmospheric glow
  const glowGrad = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 1.15);
  glowGrad.addColorStop(0, "rgba(0,0,0,0)");
  glowGrad.addColorStop(0.75, "rgba(255,60,30,0.25)");
  glowGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, W, H);

  // Main arc
  const arcPath = new Path2D();
  arcPath.arc(cx, cy, R, Math.PI, 2 * Math.PI);
  arcPath.arc(cx, cy, R * 0.86, 2 * Math.PI, Math.PI, true);
  const arcGrad = ctx.createLinearGradient(cx, cy - R, cx, cy - R * 0.86);
  arcGrad.addColorStop(0, "rgba(255,255,220,1)");
  arcGrad.addColorStop(0.04, "rgba(255,180,120,1)");
  arcGrad.addColorStop(0.18, "rgba(240,70,40,1)");
  arcGrad.addColorStop(0.55, "rgba(160,30,10,1)");
  arcGrad.addColorStop(1, "rgba(80,8,2,1)");
  ctx.fillStyle = arcGrad;
  ctx.fill(arcPath);

  // Inner dark gap
  const innerGap = new Path2D();
  innerGap.arc(cx, cy, R * 0.86, Math.PI, 2 * Math.PI);
  innerGap.arc(cx, cy, R * 0.72, 2 * Math.PI, Math.PI, true);
  const gapGrad = ctx.createLinearGradient(cx, cy - R * 0.86, cx, cy - R * 0.72);
  gapGrad.addColorStop(0, "rgba(5,0,0,1)");
  gapGrad.addColorStop(1, "rgba(15,3,2,1)");
  ctx.fillStyle = gapGrad;
  ctx.fill(innerGap);

  // Inner rim
  const innerArc = new Path2D();
  innerArc.arc(cx, cy, R * 0.72, Math.PI, 2 * Math.PI);
  innerArc.arc(cx, cy, R * 0.62, 2 * Math.PI, Math.PI, true);
  const innerGrad = ctx.createLinearGradient(cx, cy - R * 0.72, cx, cy - R * 0.62);
  innerGrad.addColorStop(0, "rgba(120,18,6,0.8)");
  innerGrad.addColorStop(1, "rgba(20,2,0,0.3)");
  ctx.fillStyle = innerGrad;
  ctx.fill(innerArc);

  // Clip below horizon
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, cy, W, H - cy);
}

function drawOverlays(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  cx: number,
  cy: number,
  R: number
) {
  // White hotspot at apex
  const hotspot = ctx.createRadialGradient(cx, cy - R, 0, cx, cy - R, R * 0.3);
  hotspot.addColorStop(0, "rgba(255,255,255,0.6)");
  hotspot.addColorStop(0.2, "rgba(255,200,150,0.2)");
  hotspot.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = hotspot;
  ctx.fillRect(0, 0, W, H);

  // Bottom fog
  const fog = ctx.createLinearGradient(cx, cy - 80, cx, cy + 20);
  fog.addColorStop(0, "rgba(0,0,0,0)");
  fog.addColorStop(1, "rgba(0,0,0,1)");
  ctx.fillStyle = fog;
  ctx.fillRect(0, cy - 80, W, 100);

  // Vignette
  const vignette = ctx.createRadialGradient(cx, H / 2, H * 0.1, cx, H / 2, H * 0.85);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.82)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}