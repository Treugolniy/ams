import { motion } from "motion/react";
import { AmsLogo } from "./AmsLogo";

const NAV_COLS = [
  {
    title: "Услуги",
    links: ["Growth-стратегия", "Перформанс-маркетинг", "Контент-производство", "Разработка", "AI & Автоматизация", "Аналитика"],
  },
  {
    title: "О студии",
    links: ["О нас", "Команда", "Кейсы", "Процесс", "Карьера"],
  },
  {
    title: "Контакт",
    links: [],
    contacts: [
      { label: "Telegram", val: "@august_ms", href: "https://t.me/august_ms" },
      { label: "Email", val: "hello@august-ms.ru", href: "mailto:hello@august-ms.ru" },
      { label: "Сайт", val: "august-ms.ru", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{
      position: "relative",
      background: "#07050d",
      borderTop: "1px solid rgba(255,255,255,0.04)",
      overflow: "hidden",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 600,
        height: 300,
        background: "radial-gradient(ellipse, rgba(94,26,98,0.22) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 400,
        height: 200,
        background: "radial-gradient(ellipse, rgba(94,26,98,0.12) 0%, transparent 70%)",
        filter: "blur(40px)",
        pointerEvents: "none",
      }} />

      {/* Main footer content */}
      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "80px 48px 0",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Top row: logo + tagline */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 72,
          paddingBottom: 72,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>
          {/* Logo & tagline */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <AmsLogo
                size={30}
                color="rgba(255,255,255,0.75)"
                style={{ flexShrink: 0 }}
              />
              <span style={{
                fontWeight: 800,
                fontSize: 20,
                letterSpacing: "-0.05em",
                color: "white",
              }}>
                AMS
              </span>
            </div>
            <p style={{
              fontSize: 14,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.3)",
              maxWidth: 280,
              letterSpacing: "-0.01em",
            }}>
              Digital ecosystem studio.
              <br />
              Строим системы роста для амбициозных бизнесов.
            </p>
          </div>

          {/* CTA */}
          <div style={{ textAlign: "right" }}>
            <p style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.3)",
              marginBottom: 16,
              letterSpacing: "-0.01em",
            }}>
              Готовы начать?
            </p>
            <a
              href="#contact"
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "rgba(200,120,210,0.9)",
                textDecoration: "none",
                letterSpacing: "-0.02em",
                padding: "12px 28px",
                borderRadius: 100,
                background: "rgba(94,26,98,0.15)",
                border: "1px solid rgba(94,26,98,0.35)",
                backdropFilter: "blur(8px)",
                display: "inline-block",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(94,26,98,0.3)";
                e.currentTarget.style.boxShadow = "0 0 24px rgba(94,26,98,0.3)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(94,26,98,0.15)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Обсудить проект →
            </a>
          </div>
        </div>

        {/* Navigation columns */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.5fr 1.5fr",
          gap: 60,
          marginBottom: 72,
          paddingBottom: 60,
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}>
          {/* Large AMS decorative text in first column */}
          <div>
            <div style={{
              fontSize: "clamp(60px, 8vw, 110px)",
              fontWeight: 800,
              letterSpacing: "-0.06em",
              lineHeight: 0.9,
              background: "linear-gradient(135deg, rgba(94,26,98,0.5) 0%, rgba(154,42,160,0.25) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              userSelect: "none",
              marginBottom: 24,
            }}>
              August
              <br />
              Marketing
              <br />
              Studio
            </div>
            <p style={{
              fontSize: 11,
              fontWeight: 600,
              color: "rgba(255,255,255,0.15)",
              letterSpacing: "0.08em",
            }}>
              DIGITAL ECOSYSTEM STUDIO · RUSSIA
            </p>
          </div>

          {NAV_COLS.slice(0, 2).map((col) => (
            <div key={col.title}>
              <div style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.3)",
                marginBottom: 20,
              }}>
                {col.title.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.35)",
                      textDecoration: "none",
                      letterSpacing: "-0.01em",
                      fontWeight: 500,
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact column separate */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 3fr",
          gap: 60,
          marginBottom: 60,
        }}>
          <div>
            <div style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.3)",
              marginBottom: 20,
            }}>
              КОНТАКТ
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {NAV_COLS[2].contacts?.map((c) => (
                <div key={c.label}>
                  <div style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.2)",
                    letterSpacing: "0.06em",
                    marginBottom: 3,
                  }}>
                    {c.label}
                  </div>
                  <a
                    href={c.href}
                    style={{
                      fontSize: 13.5,
                      color: "rgba(200,120,210,0.75)",
                      textDecoration: "none",
                      letterSpacing: "-0.01em",
                      fontWeight: 600,
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = "rgba(200,120,210,1)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,120,210,0.75)")}
                  >
                    {c.val}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Social / tagline */}
          <div style={{
            display: "flex",
            alignItems: "flex-end",
            paddingBottom: 0,
          }}>
            <p style={{
              fontSize: 13,
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.18)",
              letterSpacing: "-0.01em",
              fontStyle: "italic",
            }}>
              «Серьёзные digital-экосистемы
              <br />
              для компаний, которые строят всерьёз.»
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "20px 48px 28px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        position: "relative",
        zIndex: 1,
      }}>
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.18)", letterSpacing: "-0.01em" }}>
          © 2024 August Marketing Studio · august-ms.ru
        </span>
        <div style={{ display: "flex", gap: 24 }}>
          {["Политика конфиденциальности", "Договор оферты"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.18)",
                textDecoration: "none",
                letterSpacing: "-0.01em",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.18)")}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
