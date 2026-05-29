import { useEffect, useRef } from "react";

// Vertical-ish flow: Input → AI Core → 3 Channels → Growth
// Layout: left column (Client), center (AI Core), right column (3 channels), far right (Growth)

interface FlowNode {
  x: number; y: number; label: string; sub?: string;
  r: number; isCore?: boolean; isResult?: boolean;
}

export const VIZ_W = 580;
export const VIZ_H = 400;

const W = VIZ_W, H = VIZ_H;

const NODES: FlowNode[] = [
  { x: 72,  y: 200, label: "Бизнес",   sub: "запрос",    r: 32 },
  { x: 220, y: 200, label: "AI",        sub: "ядро",      r: 46, isCore: true },
  { x: 390, y: 90,  label: "Авто",      sub: "задачи",    r: 32 },
  { x: 390, y: 200, label: "Аналит.",   sub: "данные",    r: 32 },
  { x: 390, y: 310, label: "Коммун.",   sub: "каналы",    r: 32 },
  { x: 524, y: 200, label: "Рост",      sub: "результат", r: 34, isResult: true },
];

const CONNECTIONS = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 1, to: 3 },
  { from: 1, to: 4 },
  { from: 2, to: 5 },
  { from: 3, to: 5 },
  { from: 4, to: 5 },
];

interface Particle {
  connIdx: number;
  t: number;
  speed: number;
}

export function AIFlowViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<{ particles: Particle[]; t: number }>({ particles: [], t: 0 });
  const rafRef = useRef<number>(0);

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

    CONNECTIONS.forEach((_, ci) => {
      // One particle per connection — controlled, minimal
      stateRef.current.particles.push({
        connIdx: ci,
        t: ci / CONNECTIONS.length,
        speed: 0.0012 + Math.random() * 0.0008,
      });
    });

    const draw = () => {
      const st = stateRef.current;
      st.t += 1;
      ctx.clearRect(0, 0, W, H);

      // Advance particles
      st.particles.forEach(p => {
        p.t += p.speed;
        if (p.t > 1) p.t -= 1;
      });

      // Connection lines
      CONNECTIONS.forEach((conn) => {
        const a = NODES[conn.from];
        const b = NODES[conn.to];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.strokeStyle = "rgba(94,26,98,0.12)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 9]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Particles
      st.particles.forEach(p => {
        const conn = CONNECTIONS[p.connIdx];
        const a = NODES[conn.from];
        const b = NODES[conn.to];
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const t = p.t;

        const px = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x;
        const py = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;

        const g = ctx.createRadialGradient(px, py, 0, px, py, 8);
        g.addColorStop(0, "rgba(154,42,160,0.75)");
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#C340CB";
        ctx.fill();
      });

      // Nodes
      NODES.forEach((node, i) => {
        const breathe = Math.sin(st.t * 0.038 + i * 0.8);

        if (node.isCore) {
          // Outer ambient glow
          const cg = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r + 36 + breathe * 8);
          cg.addColorStop(0, "rgba(94,26,98,0.22)");
          cg.addColorStop(0.5, "rgba(94,26,98,0.07)");
          cg.addColorStop(1, "transparent");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r + 36 + breathe * 8, 0, Math.PI * 2);
          ctx.fill();

          // Breathing ring
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r + 8 + breathe * 4, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(94,26,98,${0.15 + breathe * 0.05})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        if (node.isResult) {
          // Result node accent glow
          const rg = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r + 20);
          rg.addColorStop(0, "rgba(94,26,98,0.18)");
          rg.addColorStop(1, "transparent");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r + 20, 0, Math.PI * 2);
          ctx.fill();
        }

        // Node surface glow
        const ng = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r + 4);
        ng.addColorStop(0, node.isCore ? "rgba(94,26,98,0.1)" : "rgba(94,26,98,0.06)");
        ng.addColorStop(1, "transparent");
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + 4, 0, Math.PI * 2);
        ctx.fill();

        // Node fill
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        if (node.isResult) {
          const grad = ctx.createRadialGradient(node.x - 8, node.y - 8, 0, node.x, node.y, node.r);
          grad.addColorStop(0, "rgba(200,60,220,0.12)");
          grad.addColorStop(1, "rgba(255,255,255,0.9)");
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = "rgba(255,255,255,0.9)";
        }
        ctx.fill();
        ctx.strokeStyle = node.isCore
          ? "rgba(94,26,98,0.32)"
          : node.isResult
            ? "rgba(94,26,98,0.28)"
            : "rgba(94,26,98,0.16)";
        ctx.lineWidth = node.isCore ? 1.5 : 1;
        ctx.stroke();

        // Label
        const labelColor = node.isCore
          ? "#5E1A62"
          : node.isResult
            ? "#5E1A62"
            : "rgba(17,17,17,0.7)";
        ctx.fillStyle = labelColor;
        ctx.font = `${node.isCore || node.isResult ? 700 : 600} ${node.isCore ? 13 : 11}px Manrope, Inter, sans-serif`;
        ctx.textAlign = "center";
        const yOffset = node.sub ? -4 : 4;
        ctx.fillText(node.label, node.x, node.y + yOffset);

        if (node.sub) {
          ctx.fillStyle = node.isCore ? "rgba(94,26,98,0.45)" : "rgba(17,17,17,0.28)";
          ctx.font = `500 9px Manrope, Inter, sans-serif`;
          ctx.fillText(node.sub, node.x, node.y + yOffset + 13);
        }
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div style={{ position: "relative", width: W, height: H, flexShrink: 0 }}>
      <div style={{
        position: "absolute",
        top: "50%", left: "38%",
        transform: "translate(-50%, -50%)",
        width: 320, height: 220,
        background: "radial-gradient(ellipse, rgba(94,26,98,0.1) 0%, transparent 70%)",
        filter: "blur(50px)",
        pointerEvents: "none",
      }} />
      <canvas ref={canvasRef} style={{ display: "block", position: "relative", zIndex: 1, willChange: "transform" }} />
    </div>
  );
}
