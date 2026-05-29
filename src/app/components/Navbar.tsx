import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { AmsLogo } from "./AmsLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const DARK_SECTIONS = ["#cta1", "#cta2", "#contact"];

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);

      let inDark = false;
      // Check dark section IDs + footer element
      const selectors = [...DARK_SECTIONS, "footer"];
      for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom >= 80) {
            inDark = true;
            break;
          }
        }
      }
      setDark(inDark);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColor = dark ? "rgba(255,255,255,0.85)" : "#111111";
  const textMuted = dark ? "rgba(255,255,255,0.45)" : "rgba(17,17,17,0.45)";
  const bg = scrolled
    ? dark
      ? "rgba(12,8,16,0.85)"
      : "rgba(248,249,250,0.85)"
    : "transparent";
  const border = scrolled
    ? dark
      ? "1px solid rgba(255,255,255,0.06)"
      : "1px solid rgba(94,26,98,0.08)"
    : "none";

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? "12px 48px" : "22px 48px",
        background: bg,
        backdropFilter: scrolled ? "blur(24px) saturate(1.5)" : "none",
        borderBottom: border,
        transition: "all 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <AmsLogo
          size={28}
          color={dark ? "rgba(255,255,255,0.82)" : "#5E1A62"}
          style={{ flexShrink: 0, transition: "all 0.4s ease", filter: dark ? "none" : "none" }}
        />
        <span style={{
          fontWeight: 800,
          fontSize: 17,
          letterSpacing: "-0.04em",
          color: textColor,
          transition: "color 0.4s ease",
        }}>
          AMS
        </span>
      </div>

      {/* Nav links */}
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {[
          { label: "О студии", href: "#" },
          { label: "Услуги", href: "#services" },
          { label: "Кейсы", href: "#cases" },
          { label: "AI", href: "#ai" },
          { label: "Контакт", href: "#contact" },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            style={{
              fontSize: 13.5,
              fontWeight: 500,
              color: textMuted,
              textDecoration: "none",
              letterSpacing: "-0.01em",
              transition: "color 0.25s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = textColor)}
            onMouseLeave={e => (e.currentTarget.style.color = textMuted)}
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#contact"
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: dark ? "rgba(200,120,210,0.95)" : "#5E1A62",
          textDecoration: "none",
          letterSpacing: "-0.02em",
          padding: "9px 22px",
          borderRadius: 100,
          background: dark ? "rgba(94,26,98,0.15)" : "rgba(94,26,98,0.07)",
          border: dark ? "1px solid rgba(94,26,98,0.35)" : "1px solid rgba(94,26,98,0.18)",
          backdropFilter: "blur(8px)",
          transition: "all 0.3s ease",
          whiteSpace: "nowrap",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = dark ? "rgba(94,26,98,0.3)" : "rgba(94,26,98,0.13)";
          e.currentTarget.style.boxShadow = "0 0 20px rgba(94,26,98,0.25)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = dark ? "rgba(94,26,98,0.15)" : "rgba(94,26,98,0.07)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        Обсудить проект
      </a>
    </motion.nav>
  );
}
