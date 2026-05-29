import { motion, useInView } from "motion/react";
import { useRef } from "react";

const PANELS = [
  {
    icon: "◈",
    title: "Единая digital-система",
    body: "Не набор подрядчиков — цельный механизм. Маркетинг, разработка, AI и аналитика работают как одна операционная система роста.",
  },
  {
    icon: "◎",
    title: "AI по всей цепочке",
    body: "Автоматизация процессов, умные воронки, AI-аналитика и персонализация встроены в каждый этап.",
  },
  {
    icon: "⬡",
    title: "Стратегия + исполнение",
    body: "Мы не останавливаемся на стратегии. AMS реализует её от первого контента до финальной конверсии.",
  },
  {
    icon: "◐",
    title: "Аналитика и growth",
    body: "Принятие решений на основе данных. Все точки роста видны в единой дашборд-системе.",
  },
];

export function WhyAMS() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} style={{ padding: "140px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Unified section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: 80 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#5E1A62", opacity: 0.7, marginBottom: 18 }}>
            ПОЧЕМУ AMS
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
            <h2 style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05,
              color: "#111111", margin: 0,
            }}>
              Бизнес выбирает
              <br />системы, а не
              <br />подрядчиков.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#111111", opacity: 0.45,
              letterSpacing: "-0.01em", maxWidth: 380, margin: 0,
            }}>
              Разовые исполнители дают разовые результаты. Система даёт масштабирование.
              AMS строит инфраструктуру роста — не кампании.
            </p>
          </div>
        </motion.div>

        {/* Panels */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2 }}>
          {PANELS.map((panel, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1.1, delay: 0.12 * i, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(94,26,98,0.12)" }}
              style={{
                padding: "36px 30px",
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(94,26,98,0.09)",
                borderRadius: i === 0 ? "20px 0 0 20px" : i === 3 ? "0 20px 20px 0" : "0",
                position: "relative", overflow: "hidden", cursor: "default",
                transition: "all 0.3s ease",
              }}
            >
              <div style={{ fontSize: 26, color: "#5E1A62", marginBottom: 22, opacity: 0.75 }}>{panel.icon}</div>
              <h3 style={{
                fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em",
                color: "#111111", marginBottom: 12, lineHeight: 1.3,
              }}>
                {panel.title}
              </h3>
              <p style={{
                fontSize: 13, lineHeight: 1.7, color: "#111111",
                opacity: 0.45, letterSpacing: "-0.01em",
              }}>
                {panel.body}
              </p>
              <div style={{
                position: "absolute", top: 0, right: 0, width: 70, height: 70,
                background: "radial-gradient(circle, rgba(94,26,98,0.07) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />
            </motion.div>
          ))}
        </div>

        {/* Connector */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{
            height: 1, marginTop: 40, transformOrigin: "left",
            background: "linear-gradient(90deg, transparent, rgba(94,26,98,0.2), rgba(94,26,98,0.4), rgba(94,26,98,0.2), transparent)",
          }}
        />
      </div>
    </section>
  );
}
