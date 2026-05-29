import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Main dot — instant, no lag
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Glow trail — very mild follow for atmospheric soft feel only
  const glowX = useSpring(x, { stiffness: 90, damping: 18 });
  const glowY = useSpring(y, { stiffness: 90, damping: 18 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [data-hover]")) setIsHovering(true);
    };
    const out = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [data-hover]")) setIsHovering(false);
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, [x, y, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Atmospheric glow — soft, lags gently behind */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
          position: "fixed",
          top: 0, left: 0,
          pointerEvents: "none",
          zIndex: 9996,
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(94,26,98,0.11) 0%, transparent 70%)",
          filter: "blur(12px)",
        }}
      />

      {/* Hover ring — appears at cursor, no lag */}
      <AnimatePresence>
        {isHovering && (
          <motion.div
            key="ring"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              x,
              y,
              translateX: "-50%",
              translateY: "-50%",
              position: "fixed",
              top: 0, left: 0,
              pointerEvents: "none",
              zIndex: 9998,
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "1px solid rgba(94,26,98,0.25)",
              background: "rgba(94,26,98,0.04)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Main dot — perfectly instant */}
      <motion.div
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          position: "fixed",
          top: 0, left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          width: isHovering ? 5 : 7,
          height: isHovering ? 5 : 7,
          borderRadius: "50%",
          background: isHovering ? "#5E1A62" : "rgba(94,26,98,0.7)",
          boxShadow: isHovering
            ? "0 0 10px rgba(94,26,98,0.55)"
            : "0 0 5px rgba(94,26,98,0.2)",
          transition: "width 0.15s ease, height 0.15s ease, background 0.15s ease, box-shadow 0.15s ease",
        }}
      />
    </>
  );
}
