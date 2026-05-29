import { motion } from "motion/react";
import { EcosystemViz } from "./EcosystemViz";

export function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      position: "relative",
      overflow: "hidden",
      paddingTop: 80,
    }}>

      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "0 48px",
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 60,
      }}>
        {/* Left content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 32,
              padding: "6px 16px 6px 8px",
              borderRadius: 100,
              background: "rgba(94,26,98,0.07)",
              border: "1px solid rgba(94,26,98,0.15)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#5E1A62",
              boxShadow: "0 0 8px rgba(94,26,98,0.7)",
              animation: "pulse 2s infinite",
            }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#5E1A62", letterSpacing: "0.05em" }}>
              DIGITAL ECOSYSTEM STUDIO
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(40px, 5.5vw, 72px)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: "#111111",
              marginBottom: 28,
              maxWidth: 620,
            }}
          >
            Создаём{" "}
            <span style={{
              background: "linear-gradient(135deg, #5E1A62 0%, #9B2AA0 50%, #C340CB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              digital-
              <br />
              экосистему
            </span>{" "}
            роста 
            для <br />бизнеса.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.5 }}
            style={{
              fontSize: 17,
              fontWeight: 400,
              lineHeight: 1.65,
              color: "#111111",
              opacity: 0.55,
              maxWidth: 480,
              marginBottom: 48,
              letterSpacing: "-0.01em",
            }}
          >
            AMS объединяет маркетинг, AI, контент, разработку и автоматизацию
            в единую систему масштабирования бренда.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
          >
            <a
              href="#contact"
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "white",
                textDecoration: "none",
                letterSpacing: "-0.02em",
                padding: "14px 32px",
                borderRadius: 100,
                background: "linear-gradient(135deg, #5E1A62 0%, #7A2080 100%)",
                boxShadow: "0 4px 24px rgba(94,26,98,0.4), 0 0 0 1px rgba(94,26,98,0.2)",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(94,26,98,0.5), 0 0 0 1px rgba(94,26,98,0.3)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 24px rgba(94,26,98,0.4), 0 0 0 1px rgba(94,26,98,0.2)";
              }}
            >
              Обсудить проект
            </a>
            <a
              href="#cases"
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#5E1A62",
                textDecoration: "none",
                letterSpacing: "-0.02em",
                padding: "14px 32px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.55)",
                border: "1px solid rgba(94,26,98,0.2)",
                backdropFilter: "blur(12px)",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.background = "rgba(255,255,255,0.85)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(94,26,98,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background = "rgba(255,255,255,0.55)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Смотреть кейсы
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            style={{
              display: "flex",
              gap: 40,
              marginTop: 64,
              paddingTop: 32,
              borderTop: "1px solid rgba(94,26,98,0.08)",
            }}
          >
            {[
              { num: "87+", label: "проектов запущено" },
              { num: "4.2×", label: "средний рост" },
              { num: "12", label: "AI-инструментов" },
            ].map((stat) => (
              <div key={stat.num}>
                <div style={{
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "#5E1A62",
                  lineHeight: 1,
                  marginBottom: 4,
                }}>
                  {stat.num}
                </div>
                <div style={{
                  fontSize: 12,
                  color: "#111111",
                  opacity: 0.45,
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Ecosystem visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <EcosystemViz />
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
      `}</style>
    </section>
  );
}
