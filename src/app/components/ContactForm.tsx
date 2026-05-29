import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

export function ContactForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", telegram: "", project: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        position: "relative",
        padding: "140px 48px",
        background: "#0a080f",
        overflow: "hidden",
      }}
    >
      {/* Glows */}
      <div style={{
        position: "absolute", top: "45%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 700, height: 500,
        background: "radial-gradient(ellipse, rgba(94,26,98,0.32) 0%, transparent 65%)",
        filter: "blur(80px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(94,26,98,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(94,26,98,0.05) 1px, transparent 1px)`,
        backgroundSize: "60px 60px", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", gap: 100, alignItems: "flex-start", justifyContent: "space-between" }}>

          {/* Left: Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{ flexShrink: 0, maxWidth: 420 }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "rgba(154,42,160,0.8)", marginBottom: 18 }}>
              КОНТАКТ
            </div>
            <h2 style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05,
              color: "white", marginBottom: 28,
            }}>
              Начнём
              <br />разговор.
            </h2>
            <p style={{
              fontSize: 15, lineHeight: 1.75,
              color: "rgba(255,255,255,0.38)", letterSpacing: "-0.01em",
              marginBottom: 40,
            }}>
              Расскажите о проекте — мы свяжемся и подготовим индивидуальный план роста.
            </p>

            {/* Response time badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "12px 20px", borderRadius: 16,
              background: "rgba(94,26,98,0.12)",
              border: "1px solid rgba(94,26,98,0.25)",
              backdropFilter: "blur(8px)",
            }}>
              <div style={{
                width: 7, height: 7, borderRadius: "50%",
                background: "#9B2AA0",
                boxShadow: "0 0 8px rgba(154,42,160,0.8)",
                animation: "pulse 2s infinite",
                flexShrink: 0,
              }} />
              <span style={{
                fontSize: 13, fontWeight: 600,
                color: "rgba(200,120,210,0.9)", letterSpacing: "-0.01em",
              }}>
                Свяжемся с вами в течение 30 минут
              </span>
            </div>

            {/* Contact links */}
            <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Telegram", val: "@august_ms", href: "https://t.me/august_ms" },
                { label: "Email", val: "hello@august-ms.ru", href: "mailto:hello@august-ms.ru" },
              ].map(c => (
                <a key={c.label} href={c.href} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  textDecoration: "none", transition: "opacity 0.2s ease", opacity: 0.6,
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "0.6")}
                >
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "rgba(255,255,255,0.35)", width: 56 }}>
                    {c.label}
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: "rgba(200,120,210,0.85)", letterSpacing: "-0.01em" }}>
                    {c.val}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{
              flex: 1, maxWidth: 540,
              padding: "48px 48px",
              borderRadius: 28,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center", padding: "40px 0" }}
              >
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: "rgba(94,26,98,0.2)", border: "1px solid rgba(94,26,98,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, color: "rgba(200,120,210,0.9)", margin: "0 auto 20px",
                }}>✓</div>
                <h3 style={{ fontSize: 22, fontWeight: 700, color: "white", letterSpacing: "-0.03em", marginBottom: 10 }}>
                  Отличный старт.
                </h3>
                <p style={{ color: "rgba(255,255,255,0.38)", fontSize: 14, lineHeight: 1.7 }}>
                  Мы свяжемся с вами в течение 30 минут.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  { key: "name", label: "Имя", placeholder: "Как вас зовут?" },
                  { key: "telegram", label: "Telegram", placeholder: "@username" },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{
                      display: "block", fontSize: 10, fontWeight: 700,
                      letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", marginBottom: 9,
                    }}>
                      {field.label}
                    </label>
                    <input
                      type="text"
                      placeholder={field.placeholder}
                      value={form[field.key as keyof typeof form]}
                      onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                      required
                      style={{
                        width: "100%", padding: "15px 18px", borderRadius: 14,
                        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                        color: "white", fontSize: 14.5,
                        fontFamily: "Manrope, Inter, sans-serif", fontWeight: 400,
                        letterSpacing: "-0.01em", outline: "none",
                        transition: "all 0.2s ease", boxSizing: "border-box",
                      }}
                      onFocus={e => {
                        e.target.style.borderColor = "rgba(94,26,98,0.5)";
                        e.target.style.background = "rgba(255,255,255,0.07)";
                        e.target.style.boxShadow = "0 0 0 3px rgba(94,26,98,0.12)";
                      }}
                      onBlur={e => {
                        e.target.style.borderColor = "rgba(255,255,255,0.1)";
                        e.target.style.background = "rgba(255,255,255,0.05)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>
                ))}

                <div>
                  <label style={{
                    display: "block", fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", marginBottom: 9,
                  }}>
                    Описание проекта
                  </label>
                  <textarea
                    placeholder="Кратко о бизнесе и задаче..."
                    value={form.project}
                    onChange={e => setForm(f => ({ ...f, project: e.target.value }))}
                    required
                    rows={4}
                    style={{
                      width: "100%", padding: "15px 18px", borderRadius: 14,
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      color: "white", fontSize: 14.5,
                      fontFamily: "Manrope, Inter, sans-serif", fontWeight: 400,
                      letterSpacing: "-0.01em", outline: "none",
                      resize: "none", transition: "all 0.2s ease",
                      boxSizing: "border-box", lineHeight: 1.65,
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = "rgba(94,26,98,0.5)";
                      e.target.style.background = "rgba(255,255,255,0.07)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(94,26,98,0.12)";
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = "rgba(255,255,255,0.1)";
                      e.target.style.background = "rgba(255,255,255,0.05)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%", padding: "17px",
                    borderRadius: 14,
                    background: "linear-gradient(135deg, #5E1A62 0%, #9B2AA0 100%)",
                    border: "none", color: "white",
                    fontSize: 14.5, fontWeight: 700,
                    fontFamily: "Manrope, Inter, sans-serif",
                    letterSpacing: "-0.02em",
                    cursor: "pointer",
                    boxShadow: "0 4px 24px rgba(94,26,98,0.4)",
                    transition: "all 0.3s ease", marginTop: 4,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 40px rgba(94,26,98,0.55)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 24px rgba(94,26,98,0.4)";
                  }}
                >
                  Отправить заявку
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.4); }
        }
      `}</style>
    </section>
  );
}
