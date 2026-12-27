"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealBlock } from "@/components/MotionPrimitives";

export default function LimeBand() {
  const bandRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });

  const crossY = useTransform(scrollYProgress, [0, 1], [48, -48]);

  return (
    <section
      ref={bandRef}
      className="plane-lime py-20 sm:py-28 lg:py-[118px] border-b border-[#6e8320] relative overflow-hidden font-sans"
    >
      {/* Subtle Oversized Geometric Cross (Scroll-Driven Drift-Up) */}
      <motion.div
        aria-hidden="true"
        style={{ y: crossY }}
        className="pointer-events-none absolute top-12 -right-12 w-64 h-64 opacity-[0.07] bg-[#050505]"
      >
        <div
          className="w-full h-full bg-[#050505]"
          style={{
            clipPath:
              "polygon(38% 0%, 62% 0%, 62% 38%, 100% 38%, 100% 62%, 62% 62%, 62% 100%, 38% 100%, 38% 62%, 0% 62%, 0% 38%, 38% 38%)",
          }}
        />
      </motion.div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
        <RevealBlock className="max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2a3310] block mb-5">
            05 / Start A Conversation
          </span>
          <h2 className="text-5xl sm:text-7xl lg:text-[108px] font-semibold uppercase tracking-[-0.06em] leading-[0.88] text-[#050505]">
            Ship In Weeks,
            <br />
            Not Quarters.
          </h2>
        </RevealBlock>

        <RevealBlock delay={0.1} className="lg:max-w-md">
          <p className="text-base sm:text-lg text-[#050505]/85 leading-relaxed mb-7">
            Whether you need a conversion-ready marketplace, a 4–8 week SaaS MVP, a custom CRM/ERP, or a dedicated senior engineering pod—start with a Scope &amp; Strategy Audit.
          </p>
          <Link
            href="/contact?tier=audit"
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#050505] text-[#bff747] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#FDFDFD] hover:text-[#050505] transition-all duration-200 hover:-translate-y-0.5 group"
          >
            <span>Book Strategy Audit</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </RevealBlock>
      </div>
    </section>
  );
}
