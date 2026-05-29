import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const CASES = [
  {
    title: "ArtHouse Estate",
    category: "Real Estate",
    result: "+340% лидов",
    period: "за 3 месяца",
    desc: "AI-воронка с квалификацией заявок и CRM-автоматизацией.",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  },
  {
    title: "MedCenter Pro",
    category: "Клиники",
    result: "×4.1 записей",
    period: "за 2 месяца",
    desc: "Экосистема привлечения пациентов: Telegram-бот, SEO, ретаргетинг.",
    img: "https://images.unsplash.com/photo-1560087542-435cccba352e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  },
  {
    title: "EduScale Academy",
    category: "Education",
    result: "7 000+ студентов",
    period: "за 4 месяца",
    desc: "Scalable-воронка продаж с AI-персонализацией и автопрогревами.",
    img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  },
];

export function Cases() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="cases" ref={ref} style={{ padding: "140px 48px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Unified section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: 80 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#5E1A62", opacity: 0.7, marginBottom: 18 }}>
            КЕЙСЫ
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
              Результаты,
              <br />которые говорят
              <br />сами за себя.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 16 }}>
              <p style={{
                fontSize: 15,
                lineHeight: 1.75,
                color: "#111111",
                opacity: 0.45,
                letterSpacing: "-0.01em",
                maxWidth: 380,
                textAlign: "right",
                margin: 0,
              }}>
                Каждый кейс — это системная digital-трансформация, а не разовая рекламная кампания.
              </p>
              <a href="#" style={{
                fontSize: 13, fontWeight: 600, color: "rgba(17,17,17,0.35)",
                textDecoration: "none", letterSpacing: "-0.01em",
                borderBottom: "1px solid rgba(17,17,17,0.15)", paddingBottom: 2,
                transition: "all 0.2s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.color = "#5E1A62"; e.currentTarget.style.borderColor = "#5E1A62"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(17,17,17,0.35)"; e.currentTarget.style.borderColor = "rgba(17,17,17,0.15)"; }}
              >
                Все кейсы →
              </a>
            </div>
          </div>
        </motion.div>

        {/* Cards — horizontal elongated */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {CASES.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 56, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1.2, delay: 0.14 * i, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(94,26,98,0.1)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 2px 20px rgba(94,26,98,0.06), 0 12px 48px rgba(0,0,0,0.05)",
                cursor: "pointer",
                transition: "box-shadow 0.35s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 40px rgba(94,26,98,0.14), 0 24px 64px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 20px rgba(94,26,98,0.06), 0 12px 48px rgba(0,0,0,0.05)";
              }}
            >
              {/* Image with unified dark-purple overlay */}
              <div style={{ position: "relative", height: 300, overflow: "hidden" }}>
                <ImageWithFallback
                  src={c.img}
                  alt={c.title}
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "cover",
                    display: "block",
                    filter: "grayscale(15%) brightness(0.82)",
                    transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)",
                  }}
                />
                {/* Unified dark-purple overlay — same palette across all cards */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(160deg, rgba(20,8,28,0.45) 0%, rgba(94,26,98,0.55) 100%)",
                }} />
                {/* Bottom fade to content */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: 80,
                  background: "linear-gradient(to top, rgba(255,255,255,0.95), transparent)",
                }} />
                {/* Category badge */}
                <div style={{
                  position: "absolute", top: 18, left: 18,
                  padding: "4px 12px", borderRadius: 100,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backdropFilter: "blur(12px)",
                  fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.85)",
                  letterSpacing: "0.08em",
                }}>
                  {c.category}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "28px 28px 32px" }}>
                {/* Result — dominant */}
                <div style={{
                  fontSize: 32, fontWeight: 800, letterSpacing: "-0.05em",
                  color: "#5E1A62", lineHeight: 1, marginBottom: 6,
                }}>
                  {c.result}
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 600, color: "rgba(17,17,17,0.3)",
                  letterSpacing: "0.06em", marginBottom: 16,
                }}>
                  {c.period.toUpperCase()}
                </div>
                <h3 style={{
                  fontSize: 18, fontWeight: 700, letterSpacing: "-0.03em",
                  color: "#111111", marginBottom: 10, lineHeight: 1.2,
                }}>
                  {c.title}
                </h3>
                <p style={{
                  fontSize: 13.5, lineHeight: 1.7, color: "#111111", opacity: 0.4,
                  letterSpacing: "-0.01em", marginBottom: 22,
                }}>
                  {c.desc}
                </p>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontSize: 12, fontWeight: 600, color: "#5E1A62", opacity: 0.55,
                  letterSpacing: "-0.01em",
                }}>
                  Смотреть кейс <span style={{ opacity: 0.7 }}>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
