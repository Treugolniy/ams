import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function CTA1() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        padding: "140px 40px",
        background: "#0a080f",
        overflow: "hidden",
      }}
    >
      {/* Grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(94,26,98,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(94,26,98,0.08) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        pointerEvents: "none",
      }} />

      {/* Central glow */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 600,
        height: 400,
        background: "radial-gradient(ellipse, rgba(94,26,98,0.45) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />

      {/* Holographic lines */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${15 + i * 18}%`,
            top: 0,
            width: 1,
            height: "100%",
            background: `linear-gradient(to bottom, transparent, rgba(94,26,98,${0.08 + i * 0.04}), transparent)`,
            filter: "blur(1px)",
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Floating glass layers */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "8%",
        width: 120,
        height: 80,
        borderRadius: 16,
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(4px)",
        transform: "rotate(-6deg)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "20%",
        right: "10%",
        width: 160,
        height: 100,
        borderRadius: 16,
        background: "rgba(94,26,98,0.08)",
        border: "1px solid rgba(94,26,98,0.15)",
        backdropFilter: "blur(4px)",
        transform: "rotate(4deg)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{
            display: "inline-block",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "rgba(154,42,160,0.8)",
            marginBottom: 32,
          }}>
            БЕСПЛАТНАЯ ДИАГНОСТИКА
          </div>

          <h2 style={{
            fontSize: "clamp(36px, 5vw, 68px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "white",
            marginBottom: 28,
          }}>
            Бесплатно покажем,
            <br />
            как может выглядеть{" "}
            <span style={{
              background: "linear-gradient(135deg, #9B2AA0 0%, #C340CB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              growth-система
            </span>
            <br />
            вашего бизнеса.
          </h2>

          <p style={{
            fontSize: 17,
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.45)",
            maxWidth: 560,
            margin: "0 auto 52px",
            letterSpacing: "-0.01em",
          }}>
            Подготовим план продвижения на первые 3 месяца и
            покажем точки масштабирования.
          </p>

          <a
            href="#contact"
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "white",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              padding: "18px 48px",
              borderRadius: 100,
              background: "linear-gradient(135deg, #5E1A62 0%, #9B2AA0 100%)",
              boxShadow: "0 0 60px rgba(94,26,98,0.5), 0 4px 30px rgba(94,26,98,0.4)",
              display: "inline-block",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
              e.currentTarget.style.boxShadow = "0 0 80px rgba(94,26,98,0.7), 0 8px 40px rgba(94,26,98,0.5)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 0 60px rgba(94,26,98,0.5), 0 4px 30px rgba(94,26,98,0.4)";
            }}
          >
            Получить план роста
          </a>
        </motion.div>
      </div>
    </section>
  );
}
