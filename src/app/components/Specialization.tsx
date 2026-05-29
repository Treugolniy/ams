import { motion, useInView } from "motion/react";
import { useRef } from "react";

const SERVICES = [
  {
    group: "Стратегия",
    color: "#5E1A62",
    items: ["Growth-стратегия", "Аналитика", "Брендинг"],
  },
  {
    group: "Перформанс",
    color: "#7A1A7E",
    items: ["Google Ads", "Meta Ads", "Яндекс Директ"],
  },
  {
    group: "Контент",
    color: "#6A1A78",
    items: ["SMM", "YouTube / TikTok", "Reels", "Инфографика"],
  },
  {
    group: "Разработка",
    color: "#5E1A62",
    items: ["Сайты", "UX/UI дизайн", "Telegram Mini Apps"],
  },
  {
    group: "AI & Авто",
    color: "#9B2AA0",
    items: ["AI-агенты", "Telegram-боты", "Автоматизация", "AI-интеграция"],
  },
];

export function Specialization() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} style={{ padding: "140px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Unified section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: 80 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#5E1A62", opacity: 0.7, marginBottom: 18 }}>
            ЭКОСИСТЕМА УСЛУГ
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
            <h2 style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05,
              color: "#111111", margin: 0,
            }}>
              Полный стек
              <br />digital-производства
              <br />в одной системе.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#111111", opacity: 0.45,
              letterSpacing: "-0.01em", maxWidth: 380, margin: 0,
            }}>
              Не точечные подрядчики, а единая операционная система роста.
              Каждый модуль усиливает другой.
            </p>
          </div>
        </motion.div>

        {/* Service ecosystem map */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, position: "relative" }}>
          <div style={{
            position: "absolute", top: 44, left: "10%", right: "10%", height: 1,
            background: "linear-gradient(90deg, transparent, rgba(94,26,98,0.14), rgba(94,26,98,0.3), rgba(94,26,98,0.3), rgba(94,26,98,0.14), transparent)",
            pointerEvents: "none", zIndex: 0,
          }} />

          {SERVICES.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.07 * i, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, scale: 1.02 }}
              style={{
                position: "relative", zIndex: 1,
                borderRadius: 20,
                background: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(94,26,98,0.09)",
                backdropFilter: "blur(16px)",
                overflow: "hidden", cursor: "default",
                transition: "box-shadow 0.3s ease",
              }}
            >
              <div style={{
                padding: "18px 18px 14px",
                background: `linear-gradient(135deg, ${svc.color}14 0%, transparent 100%)`,
                borderBottom: "1px solid rgba(94,26,98,0.06)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: "-0.02em", color: svc.color }}>
                  {svc.group}
                </span>
                <div style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: svc.color, opacity: 0.55,
                  boxShadow: `0 0 7px ${svc.color}80`,
                }} />
              </div>

              <div style={{ padding: "14px 18px 18px" }}>
                {svc.items.map((item, j) => (
                  <div key={j} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "6px 0",
                    borderBottom: j < svc.items.length - 1 ? "1px solid rgba(94,26,98,0.05)" : "none",
                  }}>
                    <div style={{
                      width: 3, height: 3, borderRadius: "50%",
                      background: svc.color, opacity: 0.4, flexShrink: 0,
                    }} />
                    <span style={{
                      fontSize: 12, fontWeight: 500, color: "#111111",
                      opacity: 0.6, letterSpacing: "-0.01em", lineHeight: 1.3,
                    }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{
                position: "absolute", bottom: 0, right: 0, width: 50, height: 50,
                background: `radial-gradient(circle, ${svc.color}14 0%, transparent 70%)`,
                pointerEvents: "none",
              }} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.55 }}
          style={{ marginTop: 48, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}
        >
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(94,26,98,0.14))" }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: "#5E1A62", opacity: 0.45, letterSpacing: "0.07em", whiteSpace: "nowrap" }}>
            + КАСТОМНЫЕ DIGITAL-РЕШЕНИЯ
          </span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(94,26,98,0.14), transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
}
