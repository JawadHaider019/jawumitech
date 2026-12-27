"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function GlowingCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState("default"); // "default" | "link" | "view"
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Precision inner dot (fast)
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.2 });

  // Trailing architectural reticle (smooth lag)
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.45 });

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || prefersReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) {
        setCursorMode("default");
        return;
      }

      if (target.closest('[data-cursor="view"]')) {
        setCursorMode("view");
      } else if (target.closest("a, button, input, select, textarea, [role='button']")) {
        setCursorMode("link");
      } else {
        setCursorMode("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const isView = cursorMode === "view";
  const isLink = cursorMode === "link";

  return (
    <>
      {/* Outer Kinetic Frame */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isView ? 82 : isLink ? 48 : 32,
            height: isView ? 32 : isLink ? 48 : 32,
            rotate: isLink && !isView ? 45 : 0,
            scale: pressed ? 0.82 : 1,
            backgroundColor: isView ? "#bff747" : "rgba(191, 247, 71, 0)",
            borderColor: isView ? "#bff747" : isLink ? "#bff747" : "rgba(191, 247, 71, 0.65)",
          }}
          transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="border flex items-center justify-center mix-blend-difference"
        >
          <AnimatePresence>
            {isView && (
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#050505]"
              >
                VIEW ↗
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Inner Precision Dot */}
      {!isView && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block w-1.5 h-1.5 bg-[#bff747] mix-blend-difference"
          style={{
            x: dotX,
            y: dotY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            scale: pressed ? 1.8 : isLink ? 0.5 : 1,
          }}
          transition={{ duration: 0.15 }}
        />
      )}
    </>
  );
}
