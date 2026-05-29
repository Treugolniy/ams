import { useEffect, useRef } from "react";

const NODES = [
  { label: "AI", angle: -90 },
  { label: "Ads", angle: -35 },
  { label: "Content", angle: 20 },
  { label: "Telegram", angle: 75 },
  { label: "Analytics", angle: 130 },
  { label: "Websites", angle: 185 },
  { label: "Automation", angle: 240 },
  { label: "CRM", angle: 295 },
];

const W = 520, H = 520, CX = 260, CY = 260, R = 175;

export function EcosystemViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ mx: 0, my: 0, tmx: 0, tmy: 0 });
  const rafRef = useRef<number>(0);
  const tRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.scale(dpr, dpr);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      stateRef.current.tmx = (e.clientX - rect.left - W / 2) / W;
      stateRef.current.tmy = (e.clientY - rect.top - H / 2) / H;
    };
    const onLeave = () => {
      stateRef.current.tmx = 0;
      stateRef.current.tmy = 0;
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const draw = () => {
      tRef.current += 0.004;
      const t = tRef.current;
      const s = stateRef.current;

      // Smooth mouse lerp (GPU-friendly, no state update)
      s.mx += (s.tmx - s.mx) * 0.04;
      s.my += (s.tmy - s.my) * 0.04;

      ctx.clearRect(0, 0, W, H);

      // Ambient background glow
      const bg = ctx.createRadialGradient(
        CX + s.mx * 25, CY + s.my * 25, 0,
        CX, CY, 240
      );
      bg.addColorStop(0, "rgba(94,26,98,0.18)");
      bg.addColorStop(0.5, "rgba(94,26,98,0.06)");
      bg.addColorStop(1, "transparent");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(CX, CY, 240, 0, Math.PI * 2);
      ctx.fill();

      // Node positions
      const positions = NODES.map((node, i) => {
        const fx = Math.cos(t * 0.65 + i * 0.8) * 9;
        const fy = Math.sin(t + i * 0.7) * 11;
        const rad = (node.angle * Math.PI) / 180;
        return {
          x: CX + R * Math.cos(rad) + fx + s.mx * 22,
          y: CY + R * Math.sin(rad) + fy + s.my * 22,
          label: node.label,
        };
      });

      // Draw orbital ring
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(94,26,98,0.07)";
      ctx.lineWidth = 0.5;
      ctx.setLineDash([4, 10]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw connections
      positions.forEach((pos, i) => {
        const midX = (CX + pos.x) / 2 + Math.sin(t * 0.8 + i) * 14;
        const midY = (CY + pos.y) / 2 + Math.cos(t * 0.8 + i) * 14;
        const alpha = 0.12 + Math.sin(t * 1.5 + i * 0.6) * 0.05;

        ctx.beginPath();
        ctx.moveTo(CX, CY);
        ctx.quadraticCurveTo(midX, midY, pos.x, pos.y);
        ctx.strokeStyle = `rgba(94,26,98,${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      // Draw nodes
      positions.forEach((pos) => {
        // Node glow
        const ng = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 22);
        ng.addColorStop(0, "rgba(94,26,98,0.25)");
        ng.addColorStop(1, "transparent");
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
        ctx.fill();

        // Node circle
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.fill();
        ctx.strokeStyle = "rgba(94,26,98,0.4)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Inner dot
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#5E1A62";
        ctx.fill();

        // Label
        ctx.fillStyle = "rgba(17,17,17,0.7)";
        ctx.font = "600 10.5px Manrope, Inter, sans-serif";
        const rightSide = pos.x > CX;
        ctx.textAlign = rightSide ? "left" : "right";
        ctx.fillText(pos.label, pos.x + (rightSide ? 18 : -18), pos.y + 4);
      });

      // Core outer glow
      const coreGlow = ctx.createRadialGradient(CX, CY, 0, CX, CY, 70);
      coreGlow.addColorStop(0, `rgba(94,26,98,${0.22 + Math.sin(t * 2) * 0.04})`);
      coreGlow.addColorStop(1, "transparent");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(CX, CY, 70, 0, Math.PI * 2);
      ctx.fill();

      // Core glass circle
      ctx.beginPath();
      ctx.arc(CX, CY, 42, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.fill();
      ctx.strokeStyle = "rgba(94,26,98,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner ring
      ctx.beginPath();
      ctx.arc(CX, CY, 34, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(94,26,98,0.1)";
      ctx.lineWidth = 0.5;
      ctx.stroke();

      // Geometric core — abstract systemic indicator
      // Slowly rotating thin spokes
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + t * 0.12;
        ctx.save();
        ctx.translate(CX, CY);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(0, -30);
        ctx.strokeStyle = `rgba(94,26,98,${0.18 + Math.sin(t * 1.5 + i) * 0.06})`;
        ctx.lineWidth = 0.75;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
      }

      // Inner node — pulsing softly
      const innerPulse = 0.18 + Math.sin(t * 1.8) * 0.04;
      ctx.beginPath();
      ctx.arc(CX, CY, 6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(94,26,98,${innerPulse * 4})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(CX, CY, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#5E1A62";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(CX, CY, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.fill();

      // Breathing pulse
      const pr = 42 + Math.sin(t * 2) * 7;
      ctx.beginPath();
      ctx.arc(CX, CY, pr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(94,26,98,${0.08 + Math.sin(t * 2) * 0.04})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div style={{ position: "relative", width: W, height: H, flexShrink: 0 }}>
      <canvas ref={canvasRef} style={{ display: "block", willChange: "transform" }} />
    </div>
  );
}
