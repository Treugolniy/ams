import { useEffect } from "react";
import Lenis from "lenis";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { WhyAMS } from "./components/WhyAMS";
import { Specialization } from "./components/Specialization";
import { Cases } from "./components/Cases";
import { CTA1 } from "./components/CTA1";
import { AISection } from "./components/AISection";
import { Process } from "./components/Process";
import { WhoWeWork } from "./components/WhoWeWork";
import { CTA2 } from "./components/CTA2";
import { FAQ } from "./components/FAQ";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";

// Continuously drifting ambient glow — the heart of the visual system
function AmbientGlow() {
  return (
    <div aria-hidden style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden",
    }}>
      {/* Primary blob — drifts slowly across the full page height */}
      <div style={{
        position: "absolute", top: "-10%", left: "25%",
        width: "75vw", height: "75vw",
        maxWidth: 1000, maxHeight: 1000,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(94,26,98,0.16) 0%, rgba(94,26,98,0.05) 45%, transparent 70%)",
        filter: "blur(50px)",
        animation: "driftA 20s ease-in-out infinite",
        willChange: "transform",
      }} />
      {/* Secondary blob */}
      <div style={{
        position: "absolute", top: "35%", right: "-8%",
        width: "55vw", height: "55vw",
        maxWidth: 750, maxHeight: 750,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(94,26,98,0.12) 0%, transparent 68%)",
        filter: "blur(60px)",
        animation: "driftB 24s ease-in-out infinite",
        willChange: "transform",
      }} />
      {/* Accent blob */}
      <div style={{
        position: "absolute", bottom: "10%", left: "-5%",
        width: "45vw", height: "45vw",
        maxWidth: 650, maxHeight: 650,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(94,26,98,0.09) 0%, transparent 68%)",
        filter: "blur(60px)",
        animation: "driftC 28s ease-in-out infinite",
        willChange: "transform",
      }} />

      <style>{`
        @keyframes driftA {
          0%,100% { transform: translate(0,0) scale(1); }
          33%  { transform: translate(-70px, 100px) scale(1.08); }
          66%  { transform: translate(90px, 40px) scale(0.94); }
        }
        @keyframes driftB {
          0%,100% { transform: translate(0,0) scale(1); }
          40%  { transform: translate(-90px,-70px) scale(1.1); }
          70%  { transform: translate(50px, 90px) scale(0.93); }
        }
        @keyframes driftC {
          0%,100% { transform: translate(0,0) scale(1); }
          30%  { transform: translate(80px,-50px) scale(1.12); }
          65%  { transform: translate(-40px, 70px) scale(0.95); }
        }
      `}</style>
    </div>
  );
}

// Global noise + subtle grid texture overlay
function TextureOverlay() {
  return (
    <div aria-hidden style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
    }}>
      {/* Subtle grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(94,26,98,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(94,26,98,0.025) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }} />
      {/* Noise */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E\")",
        backgroundSize: "128px 128px",
        opacity: 0.5,
      }} />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.body.style.cursor = "none";

    // Cinematic smooth scroll
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      document.body.style.cursor = "";
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div style={{
      fontFamily: "'Manrope', 'Inter', -apple-system, sans-serif",
      background: "#F8F9FA",
      color: "#111111",
      cursor: "none",
      overflowX: "hidden",
    }}>
      <style>{`
        * { cursor: none !important; box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(94,26,98,0.16); color: #111111; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(94,26,98,0.22); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(94,26,98,0.42); }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.18) !important; }
        a, button { font-family: 'Manrope', 'Inter', -apple-system, sans-serif; }
        h1, h2, h3, h4 { font-weight: 800; }
      `}</style>

      {/* Fixed atmospheric layers — flow through ALL light sections */}
      <AmbientGlow />
      <TextureOverlay />

      <CustomCursor />
      <Navbar />

      <main style={{ position: "relative", zIndex: 1 }}>

        {/* ─── LIGHT SECTIONS — transparent, ambient glow flows through ─── */}
        <Hero />
        <WhyAMS />
        <Specialization />
        <Cases />

        {/* ─── DARK SECTION — sharp transition, no gradient ─── */}
        <div id="cta1">
          <CTA1 />
        </div>

        {/* ─── LIGHT SECTIONS continue ─── */}
        <AISection />
        <Process />
        <WhoWeWork />
        <FAQ />

        {/* ─── DARK SECTIONS — sharp transition ─── */}
        <div id="cta2">
          <CTA2 />
        </div>
        <div id="contact">
          <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
