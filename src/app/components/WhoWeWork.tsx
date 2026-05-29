import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";

const CATEGORIES = [
  {
    label: "Сервисы",
    en: "Services",
    desc: "Медицинские, юридические, финансовые компании. Строим воронки привлечения клиентов с AI-квалификацией и CRM-автоматизацией.",
    tags: ["Медицина", "Юридические", "Финансы", "Консалтинг"],
  },
  {
    label: "Бренды",
    en: "Brands",
    desc: "Потребительские бренды. Системный рост аудитории, знание марки и цифровое присутствие.",
    tags: ["D2C", "FMCG", "Fashion", "Lifestyle"],
  },
  {
    label: "Digital products",
    en: "Digital products",
    desc: "Мобильные приложения, SaaS-продукты, онлайн-платформы. Маркетинг, retention и growth-инфраструктура.",
    tags: ["Apps", "SaaS", "Platforms", "Marketplaces"],
  },
  {
    label: "Эксперты",
    en: "Experts",
    desc: "Коучи, спикеры и инфобизнесы. Персональный бренд, digital-воронка и масштабирование продаж знаний.",
    tags: ["Коучинг", "Курсы", "Консалтинг", "Speaking"],
  },
  {
    label: "E-commerce",
    en: "E-commerce",
    desc: "Интернет-магазины и маркетплейсы. Перформанс-маркетинг, контент и автоматизация для стабильного роста.",
    tags: ["Wildberries", "Ozon", "Shopify", "D2C"],
  },
  {
    label: "Клиники",
    en: "Clinics",
    desc: "Медицинские центры и частные клиники. Привлечение пациентов, управление репутацией и AI-квалификация.",
    tags: ["Стоматология", "Косметология", "Офтальмология", "Психология"],
  },
  {
    label: "Рестораны",
    en: "Restaurants",
    desc: "Рестораны, кафе и food-бизнесы. Локальный маркетинг, контент-стратегия и автоматизация бронирований.",
    tags: ["Fine dining", "Delivery", "Franchise", "Chains"],
  },
];

export function WhoWeWork() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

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
            КОМУ МЫ ПОМОГАЕМ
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
              AMS — для тех,
              <br />кто строит
              <br />всерьёз.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#111111", opacity: 0.45,
              letterSpacing: "-0.01em", maxWidth: 380, margin: 0,
            }}>
              Нажмите на категорию, чтобы узнать как именно мы выстраиваем систему для этого типа бизнеса.
            </p>
          </div>
        </motion.div>

        {/* Interactive category list — full width */}
        <div>
          {CATEGORIES.map((cat, i) => {
            const isOpen = activeIdx === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 32 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                style={{ borderBottom: "1px solid rgba(94,26,98,0.08)", overflow: "hidden" }}
              >
                <button
                  onClick={() => setActiveIdx(isOpen ? null : i)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center",
                    justifyContent: "space-between", gap: 24,
                    padding: "22px 0",
                    background: "none", border: "none", cursor: "pointer", textAlign: "left",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 18, flex: 1 }}>
                    <span style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
                      color: "rgba(94,26,98,0.35)", minWidth: 24, flexShrink: 0,
                    }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{
                      fontSize: "clamp(24px, 3vw, 42px)",
                      fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1,
                      color: isOpen ? "#5E1A62" : "#111111",
                      transition: "color 0.3s ease",
                    }}>
                      {cat.label}
                    </span>
                    <span style={{
                      fontSize: 12, fontWeight: 500, color: "rgba(17,17,17,0.22)",
                      letterSpacing: "-0.01em",
                    }}>
                      {cat.en}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
                      background: isOpen ? "#5E1A62" : "rgba(94,26,98,0.07)",
                      border: "1px solid rgba(94,26,98,0.12)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 22, color: isOpen ? "white" : "#5E1A62",
                      fontWeight: 300, lineHeight: 1,
                      transition: "background 0.3s ease, color 0.3s ease",
                    }}
                  >
                    +
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{
                        paddingLeft: 48, paddingBottom: 32,
                        display: "flex", alignItems: "flex-start", gap: 60,
                      }}>
                        <p style={{
                          flex: 1, fontSize: 14.5, lineHeight: 1.8,
                          color: "#111111", opacity: 0.48, letterSpacing: "-0.01em",
                          maxWidth: 520, margin: 0,
                        }}>
                          {cat.desc}
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, flexShrink: 0, paddingTop: 2 }}>
                          {cat.tags.map(tag => (
                            <div key={tag} style={{
                              padding: "5px 14px", borderRadius: 100,
                              background: "rgba(94,26,98,0.07)",
                              border: "1px solid rgba(94,26,98,0.15)",
                              fontSize: 11, fontWeight: 600, color: "#5E1A62",
                              letterSpacing: "-0.01em",
                            }}>
                              {tag}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
