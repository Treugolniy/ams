import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function CTA2() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="cta2"
      ref={ref}
      style={{
        position: "relative",
        padding: "140px 48px",
        background: "#0a080f",
        overflow: "hidden",
      }}
    >
      {/* Cinematic grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(94,26,98,0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(94,26,98,0.07) 1px, transparent 1px)
        `,
        backgroundSize: "70px 70px",
        pointerEvents: "none",
      }} />

      {/* Layered glows */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 700,
        height: 500,
        background: "radial-gradient(ellipse, rgba(94,26,98,0.4) 0%, transparent 65%)",
        filter: "blur(80px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        top: "20%",
        right: "10%",
        width: 300,
        height: 300,
        background: "radial-gradient(circle, rgba(154,42,160,0.2) 0%, transparent 70%)",
        filter: "blur(50px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "15%",
        left: "10%",
        width: 250,
        height: 250,
        background: "radial-gradient(circle, rgba(94,26,98,0.15) 0%, transparent 70%)",
        filter: "blur(50px)",
        pointerEvents: "none",
      }} />

      {/* Light beams */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "35%",
        width: 1,
        height: "100%",
        background: "linear-gradient(to bottom, transparent, rgba(94,26,98,0.25), rgba(154,42,160,0.15), transparent)",
        filter: "blur(12px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        top: 0,
        right: "30%",
        width: 1,
        height: "100%",
        background: "linear-gradient(to bottom, transparent, rgba(94,26,98,0.15), transparent)",
        filter: "blur(8px)",
        pointerEvents: "none",
      }} />

      {/* Floating glass reflections */}
      <div style={{
        position: "absolute",
        top: "15%",
        left: "6%",
        width: 140,
        height: 90,
        borderRadius: 18,
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.05)",
        backdropFilter: "blur(4px)",
        transform: "rotate(-8deg)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "12%",
        right: "7%",
        width: 180,
        height: 110,
        borderRadius: 18,
        background: "rgba(94,26,98,0.06)",
        border: "1px solid rgba(94,26,98,0.12)",
        backdropFilter: "blur(4px)",
        transform: "rotate(5deg)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "rgba(154,42,160,0.8)",
            marginBottom: 32,
          }}>
            НАЧАТЬ СЕЙЧАС
          </div>

          <h2 style={{
            fontSize: "clamp(34px, 5vw, 64px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.06,
            color: "white",
            marginBottom: 24,
          }}>
            Давайте строить{" "}
            <span style={{
              background: "linear-gradient(135deg, #9B2AA0 0%, #C340CB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              систему,
            </span>
            <br />
            а не просто запускать рекламу.
          </h2>

          <p style={{
            fontSize: 16,
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.38)",
            maxWidth: 500,
            margin: "0 auto 52px",
            letterSpacing: "-0.01em",
          }}>
            Один разговор — и у вас будет чёткое понимание,
            как выглядит система роста именно вашего бизнеса.
          </p>

          <a
            href="#contact"
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "white",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              padding: "18px 50px",
              borderRadius: 100,
              background: "linear-gradient(135deg, #5E1A62 0%, #9B2AA0 100%)",
              boxShadow: "0 0 60px rgba(94,26,98,0.6), 0 4px 30px rgba(94,26,98,0.4)",
              display: "inline-block",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
              e.currentTarget.style.boxShadow = "0 0 90px rgba(94,26,98,0.7), 0 8px 40px rgba(94,26,98,0.55)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 0 60px rgba(94,26,98,0.6), 0 4px 30px rgba(94,26,98,0.4)";
            }}
          >
            Обсудить проект →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
