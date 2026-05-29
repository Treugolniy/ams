import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { AIFlowViz, VIZ_W } from "./AIFlowViz";

const FEATURES = [
  { icon: "⬡", label: "AI-агенты", desc: "Автономные агенты управляют коммуникацией и задачами 24/7." },
  { icon: "◈", label: "Telegram-боты", desc: "Умные боты для продаж, поддержки и квалификации лидов." },
  { icon: "◎", label: "Автоматизация", desc: "Бизнес-процессы на автопилоте без потери качества." },
  { icon: "◐", label: "AI-аналитика", desc: "Предиктивные модели и real-time инсайты для роста." },
];

export function AISection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ai" ref={ref} style={{ padding: "140px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Unified section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: 80 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#5E1A62", opacity: 0.7, marginBottom: 18 }}>
            AI & АВТОМАТИЗАЦИЯ
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
            <h2 style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "#111111",
              margin: 0,
            }}>
              AI встроен
              <br />в каждый процесс
              <br />вашего бизнеса.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#111111", opacity: 0.45,
              letterSpacing: "-0.01em", maxWidth: 380, margin: 0,
            }}>
              Не просто инструменты — умная инфраструктура, которая работает на масштабирование пока вы спите.
            </p>
          </div>
        </motion.div>

        {/* Content: Viz + Features */}
        <div style={{ display: "flex", gap: 72, alignItems: "center" }}>

          {/* Left: Flow visualization */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              flexShrink: 0,
              width: VIZ_W + 48,
              borderRadius: 28,
              background: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(94,26,98,0.1)",
              backdropFilter: "blur(16px)",
              padding: "28px 24px",
              boxShadow: "0 4px 30px rgba(94,26,98,0.08)",
            }}
          >
            <div style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
              color: "rgba(94,26,98,0.45)", marginBottom: 16, textAlign: "center",
            }}>
              КАК AI ВСТРАИВАЕТСЯ В БИЗНЕС
            </div>
            <AIFlowViz />
          </motion.div>

          {/* Right: Features grid */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {FEATURES.map((feat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  style={{
                    padding: "24px 24px",
                    borderRadius: 20,
                    background: "rgba(255,255,255,0.65)",
                    border: "1px solid rgba(94,26,98,0.1)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 2px 16px rgba(94,26,98,0.05)",
                    cursor: "default",
                    transition: "box-shadow 0.25s ease",
                  }}
                >
                  <div style={{ fontSize: 22, color: "#5E1A62", opacity: 0.75, marginBottom: 12 }}>
                    {feat.icon}
                  </div>
                  <div style={{
                    fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em",
                    color: "#111111", marginBottom: 8,
                  }}>
                    {feat.label}
                  </div>
                  <div style={{
                    fontSize: 12.5, lineHeight: 1.65, color: "#111111",
                    opacity: 0.42, letterSpacing: "-0.01em",
                  }}>
                    {feat.desc}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              style={{
                display: "flex",
                gap: 0,
                marginTop: 14,
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid rgba(94,26,98,0.1)",
              }}
            >
              {[
                { num: "98%", label: "точность AI-квалификации" },
                { num: "24/7", label: "работа без остановок" },
                { num: "×3.2", label: "ускорение процессов" },
              ].map((stat, i) => (
                <div key={i} style={{
                  flex: 1,
                  padding: "18px 20px",
                  background: i === 1 ? "rgba(94,26,98,0.06)" : "rgba(255,255,255,0.6)",
                  borderLeft: i > 0 ? "1px solid rgba(94,26,98,0.08)" : "none",
                  textAlign: "center",
                  backdropFilter: "blur(12px)",
                }}>
                  <div style={{
                    fontSize: 22, fontWeight: 800, letterSpacing: "-0.04em",
                    color: "#5E1A62", lineHeight: 1, marginBottom: 4,
                  }}>
                    {stat.num}
                  </div>
                  <div style={{ fontSize: 11, color: "#111111", opacity: 0.38, letterSpacing: "-0.01em", fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
