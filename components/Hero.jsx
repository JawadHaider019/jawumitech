"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MagneticButton, SWISS_EASE } from "@/components/MotionPrimitives";

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const ringY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  // Cinematic cursor-tracking spotlight
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlightBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(650px circle at ${x}% ${y}%, rgba(191, 247, 71, 0.11), transparent 65%)`
  );

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="plane-ink relative overflow-hidden border-b border-neutral-800 font-sans"
    >
      {/* Interactive Cursor-Tracking Lime Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
      />

      {/* Architectural 1px Geometric Ring (Scroll-Driven) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <motion.div
          style={{ y: ringY }}
          className="absolute -top-[26vmax] -right-[38vmax] w-[62vmax] h-[62vmax] rounded-full border border-neutral-800/80"
        />
      </div>

      {/* Main Hero Container */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] pt-12 sm:pt-16 lg:pt-20 pb-12 relative z-10 min-h-[calc(100svh-140px)] flex flex-col justify-between">
        {/* Top Eyebrow Row */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: SWISS_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 sm:pb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747]">
            Productized Design &amp; Engineering Partner
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-400">
            Worldwide Delivery · &lt; 24h SLA
          </span>
        </motion.div>

        {/* Stacked Swiss-Editorial Display Headline with Cinematic Curtain Reveal */}
        <div className="relative my-auto py-4 sm:py-8">
          <h1 className="text-[clamp(2.85rem,10.5vw,9.25rem)] font-semibold uppercase leading-[0.88] tracking-[-0.06em] text-[#FDFDFD]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.62, delay: 0.05, ease: SWISS_EASE }}
                className="block"
              >
                Built To
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%", x: -32 }}
                animate={{ y: "0%", x: 0 }}
                transition={{ duration: 0.72, delay: 0.16, ease: SWISS_EASE }}
                className="block pl-[clamp(1.5rem,14vw,14rem)] text-[#bff747]"
              >
                Scale
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.62, delay: 0.28, ease: SWISS_EASE }}
                className="block"
              >
                Revenue
              </motion.span>
            </span>
          </h1>

          {/* Interactive Tilted Architectural Tag */}
          <motion.div
            initial={{ opacity: 0, rotate: 2, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 7, scale: 1 }}
            whileHover={{ rotate: 0, scale: 1.06 }}
            transition={{ duration: 0.45, delay: 0.4, ease: SWISS_EASE }}
            className="mt-6 md:mt-0 md:absolute md:top-[16%] md:right-[4%] inline-block bg-[#bff747] text-[#050505] px-4 py-2.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] cursor-default select-none shadow-[0_12px_30px_-8px_rgba(191,247,71,0.35)]"
          >
            Not A Template.
          </motion.div>
        </div>

        {/* Bottom 2-Column Tail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: SWISS_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-10 sm:pt-14"
        >
          {/* Left: 5 Locked Pillars */}
          <div className="lg:col-span-5 font-mono text-xs uppercase tracking-[0.12em] text-neutral-400 space-y-2">
            <div>01 / Web, Marketplaces &amp; E-Commerce</div>
            <div>02 / SaaS MVPs &amp; Mobile Apps</div>
            <div>03 / Custom CRM &amp; ERP Systems</div>
            <div>04 / Dedicated Engineering Pods</div>
            <div>05 / Brand Identity &amp; UI/UX Systems</div>
          </div>

          {/* Right: Lede + Dual Sharp Magnetic CTAs */}
          <div className="lg:col-span-7 lg:max-w-[560px] lg:ml-auto">
            <p className="text-lg sm:text-xl md:text-2xl text-neutral-200 leading-[1.35] tracking-[-0.02em] mb-7">
              We design and engineer revenue-critical platforms, mobile products, and custom CRM/ERP systems—built for speed, scale, and 100% client IP ownership.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton>
                <Link
                  href="/contact?tier=audit"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#FDFDFD] transition-all duration-200 group"
                >
                  <span>Scope Your Build</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-neutral-600 text-[#FDFDFD] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#FDFDFD] hover:text-[#050505] hover:border-[#FDFDFD] transition-all duration-200 group"
                >
                  <span>See Selected Work</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Running Telemetry Proof Cards */}
      <div className="border-t border-neutral-800 relative z-10 bg-[#050505]/80">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { num: "01", value: "100+", label: "Systems Shipped" },
            { num: "02", value: "4–8 Wks", label: "MVP Sprint Delivery" },
            { num: "03", value: "100%", label: "Client IP Ownership" },
            { num: "04", value: "< 24 Hrs", label: "Pod Response SLA" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 + idx * 0.08, ease: SWISS_EASE }}
              className="relative overflow-hidden border border-neutral-800 bg-[#0E1015] px-4 py-3.5 flex items-center justify-between gap-3 hover:border-[#bff747]/60 transition-all duration-200 hover:-translate-y-0.5 group"
            >
              {/* Running Top Accent Line */}
              <motion.span
                aria-hidden="true"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatDelay: 2.4,
                  delay: idx * 0.55,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-0 left-0 w-1/2 h-[1.5px] bg-gradient-to-r from-transparent via-[#bff747] to-transparent"
              />

              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#FDFDFD] tabular-nums tracking-tight group-hover:text-[#bff747] transition-colors">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.09em] text-neutral-400 mt-0.5">
                  {stat.label}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bff747] animate-pulse" />
                <span className="font-mono text-[10px] text-neutral-500">
                  {stat.num}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
