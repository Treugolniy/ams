import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const STEPS = [
  {
    num: "01", title: "Research", ru: "Исследование",
    desc: "Глубокий анализ рынка, конкурентов и точек роста. Формируем фундамент системы.",
    icon: "◎",
  },
  {
    num: "02", title: "Architecture", ru: "Архитектура",
    desc: "Проектируем digital-экосистему: стек, воронки, автоматизации, AI-слой.",
    icon: "⬡",
  },
  {
    num: "03", title: "Production", ru: "Производство",
    desc: "Запускаем систему: контент, реклама, боты, интеграции. Полный цикл.",
    icon: "◈",
  },
  {
    num: "04", title: "Scaling", ru: "Масштабирование",
    desc: "Анализируем, оптимизируем, масштабируем то что работает. Рост не останавливается.",
    icon: "◐",
  },
];

export function Process() {
  const sectionRef = useRef(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineProgress = useTransform(scrollYProgress, [0.1, 0.6], [0, 1]);

  return (
    <section ref={sectionRef} style={{ padding: "140px 48px" }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Unified section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: 100 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#5E1A62", opacity: 0.7, marginBottom: 18 }}>
            ПРОЦЕСС
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
            <h2 style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05,
              color: "#111111", margin: 0,
            }}>
              От стратегии —
              <br />к масштабированию.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#111111", opacity: 0.45,
              letterSpacing: "-0.01em", maxWidth: 380, margin: 0,
            }}>
              Четыре этапа трансформации бизнеса в масштабируемую digital-систему роста.
            </p>
          </div>
        </motion.div>

        {/* Pipeline */}
        <div style={{ position: "relative" }}>
          {/* Track */}
          <div style={{
            position: "absolute", top: 52, left: 52, right: 52, height: 2,
            background: "rgba(94,26,98,0.08)", borderRadius: 2, zIndex: 0,
          }} />
          {/* Animated progress */}
          <motion.div style={{
            position: "absolute", top: 52, left: 52, right: 52, height: 2, borderRadius: 2,
            background: "linear-gradient(90deg, #5E1A62, #9B2AA0, #C340CB)",
            boxShadow: "0 0 12px rgba(94,26,98,0.5), 0 0 28px rgba(94,26,98,0.22)",
            scaleX: lineProgress, transformOrigin: "left", zIndex: 1,
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, position: "relative", zIndex: 2 }}>
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 44 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.18 * i, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
              >
                {/* Node */}
                <div style={{
                  width: 104, height: 104, borderRadius: "50%",
                  background: "rgba(255,255,255,0.88)",
                  border: "1.5px solid rgba(94,26,98,0.18)",
                  backdropFilter: "blur(20px)",
                  boxShadow: "0 0 0 8px rgba(94,26,98,0.04), 0 12px 36px rgba(94,26,98,0.1), 0 4px 12px rgba(0,0,0,0.05)",
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  marginBottom: 40, position: "relative", flexShrink: 0,
                }}>
                  <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: "1px solid rgba(94,26,98,0.07)" }} />
                  <div style={{ fontSize: 22, color: "#5E1A62", opacity: 0.72, marginBottom: 4 }}>{step.icon}</div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "rgba(94,26,98,0.42)" }}>
                    {step.num}
                  </div>
                </div>

                <div style={{ textAlign: "center", padding: "0 10px" }}>
                  <div style={{
                    fontSize: 16, fontWeight: 800, letterSpacing: "-0.03em",
                    color: "#111111", marginBottom: 4, lineHeight: 1.2,
                  }}>
                    {step.title}
                  </div>
                  <div style={{
                    fontSize: 10, fontWeight: 600, letterSpacing: "0.08em",
                    color: "rgba(94,26,98,0.42)", marginBottom: 12,
                  }}>
                    {step.ru}
                  </div>
                  <p style={{
                    fontSize: 13, lineHeight: 1.7, color: "#111111",
                    opacity: 0.4, letterSpacing: "-0.01em",
                  }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
