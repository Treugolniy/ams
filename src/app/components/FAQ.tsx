import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

const FAQS = [
  {
    q: "Сколько стоят ваши услуги?",
    a: "Стоимость зависит от масштаба задачи и состава экосистемы. Мы не работаем по шаблонным тарифам — формируем индивидуальное предложение после диагностики бизнеса. Средний чек системного сопровождения от 150 000 ₽/мес.",
  },
  {
    q: "Как быстро начнёте работу?",
    a: "После первой встречи и подписания договора — в течение 5 рабочих дней запускаем работу. Первые результаты и отчёты — через 30 дней.",
  },
  {
    q: "Работаете ли вы только с крупным бизнесом?",
    a: "Нет. Мы работаем с компаниями на этапе от 1 млн выручки/мес и выше. Главный критерий — амбиция и готовность к системному подходу.",
  },
  {
    q: "Что значит 'digital-экосистема'?",
    a: "Это когда маркетинг, продажи, контент, аналитика и автоматизация работают как единая система, а не как отдельные подрядчики. Каждый элемент усиливает другой.",
  },
  {
    q: "Есть ли у вас гарантии результата?",
    a: "Мы не обещаем магических цифр. Но мы прозрачно показываем прогнозы на основе данных и несём ответственность за выполнение KPI в договоре.",
  },
  {
    q: "Как устроено взаимодействие с командой?",
    a: "У вас будет выделенный проджект-менеджер, еженедельные созвоны и доступ к живому дашборду с метриками в реальном времени.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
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
            FAQ
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
            <h2 style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05,
              color: "#111111", margin: 0,
            }}>
              Часто задаваемые
              <br />вопросы.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75, color: "#111111", opacity: 0.45,
              letterSpacing: "-0.01em", maxWidth: 380, margin: 0,
            }}>
              Не нашли ответа? Напишите нам — отвечаем в течение 30 минут.
            </p>
          </div>
        </motion.div>

        {/* Full-width accordion */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.05 * i }}
              style={{
                borderRadius: open === i ? 22 : 16,
                background: open === i ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.5)",
                border: open === i ? "1px solid rgba(94,26,98,0.18)" : "1px solid rgba(94,26,98,0.07)",
                backdropFilter: "blur(16px)",
                overflow: "hidden",
                transition: "all 0.3s ease",
                boxShadow: open === i ? "0 8px 40px rgba(94,26,98,0.1)" : "none",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%", display: "flex", alignItems: "center",
                  justifyContent: "space-between", gap: 24,
                  padding: "26px 32px",
                  background: "none", border: "none", cursor: "pointer", textAlign: "left",
                }}
              >
                <span style={{
                  fontSize: 17, fontWeight: 700, letterSpacing: "-0.02em",
                  color: "#111111", lineHeight: 1.3,
                }}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    flexShrink: 0, width: 30, height: 30, borderRadius: "50%",
                    background: open === i ? "#5E1A62" : "rgba(94,26,98,0.08)",
                    border: "1px solid rgba(94,26,98,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, color: open === i ? "white" : "#5E1A62",
                    fontWeight: 300, lineHeight: 1,
                    transition: "background 0.25s ease, color 0.25s ease",
                  }}
                >
                  +
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      padding: "0 32px 28px",
                      fontSize: 14.5, lineHeight: 1.8,
                      color: "#111111", opacity: 0.5,
                      letterSpacing: "-0.01em",
                    }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
