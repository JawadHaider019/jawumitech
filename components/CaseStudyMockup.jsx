"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function CaseStudyMockup({
  src,
  alt,
  urlLabel = "jawumitech.com",
  isMobile = false,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 55vw",
}) {
  const containerRef = useRef(null);
  const cleanUrl = urlLabel.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const spotX = useTransform(smoothX, [-0.5, 0.5], ["25%", "75%"]);
  const spotY = useTransform(smoothY, [-0.5, 0.5], ["25%", "75%"]);
  const spotBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(ellipse at ${x} ${y}, rgba(191,247,71,0.16), transparent 68%)`
  );

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
      className="relative w-full h-full bg-[#090B0E] overflow-hidden flex items-center justify-center p-6 sm:p-10 lg:p-12"
    >
      {/* Interactive Studio Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotBg }}
        className="pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.02] via-transparent to-[#050505]/70"
      />

      {isMobile ? (
        /* Centered Mobile App Studio Frame */
        <motion.div
          style={{ rotateX, rotateY }}
          className="relative z-10 h-[92%] aspect-[9/19] max-w-[260px] border-[3px] border-neutral-700 rounded-[28px] bg-[#050505] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] p-1.5 flex flex-col overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
        >
          <div className="w-12 h-1 bg-neutral-700 rounded-full mx-auto my-1.5 shrink-0" />
          <div className="relative flex-1 w-full rounded-[20px] overflow-hidden bg-[#050505]">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      ) : (
        /* Interactive Straight-On Studio Window (Gentle Mouse Parallax) */
        <motion.div
          style={{ rotateX, rotateY }}
          className="relative z-10 w-full h-full border border-white/10 bg-[#0E1015] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.02]"
        >
          {/* Minimal Window Header */}
          <div className="h-7 px-3.5 border-b border-white/10 bg-[#12151C] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
              <span className="w-2 h-2 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.06em] text-neutral-400 truncate max-w-[65%]">
              {cleanUrl}
            </span>
            <span className="w-8" />
          </div>

          {/* Crisp Client UI */}
          <div className="relative flex-1 w-full bg-[#050505] overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
