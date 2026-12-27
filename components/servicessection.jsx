"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES_DATA } from "@/app/data/services";
import { DrawRule, RevealBlock, SWISS_EASE } from "@/components/MotionPrimitives";

export default function Services({ isLight = false }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const planeClass = isLight
    ? "plane-paper border-b border-neutral-300"
    : "plane-ink border-b border-neutral-800";
  const borderClass = isLight ? "border-neutral-300" : "border-neutral-800";
  const mutedClass = isLight ? "text-neutral-600" : "text-neutral-400";
  const accentClass = isLight ? "text-[#050505]" : "text-[#bff747]";

  return (
    <section className={`${planeClass} py-20 sm:py-28 lg:py-[128px] font-sans`}>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
        {/* Header */}
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div>
            <span className={`font-mono text-xs uppercase tracking-[0.12em] ${accentClass} block mb-4`}>
              03 / Five Core Pillars
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[0.95]">
              Five systems we design &amp; build.
            </h2>
          </div>
          <p className={`text-sm sm:text-base max-w-md ${mutedClass}`}>
            No generic agency bloat. Every engagement maps to one of five specialized design and engineering pillars with its own dedicated delivery playbook.
          </p>
        </RevealBlock>
        <DrawRule colorClass={isLight ? "bg-[#050505]" : "bg-[#bff747]"} className="mb-4" />

        {/* Interactive Full-Width Numbered Rows */}
        <div onMouseLeave={() => setHoveredIdx(null)}>
          {SERVICES_DATA.map((service, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <RevealBlock key={service.slug} delay={idx * 0.06}>
                <Link
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className={`relative grid grid-cols-12 gap-4 sm:gap-6 items-center py-7 sm:py-9 border-b ${borderClass} group transition-colors duration-200 hover:border-[#bff747]`}
                >
                  {/* Sliding Active Left Bar */}
                  {isHovered && (
                    <motion.span
                      layoutId="pillarActiveIndicator"
                      transition={{ duration: 0.28, ease: SWISS_EASE }}
                      className="hidden lg:block absolute left-0 top-3 bottom-3 w-[3px] bg-[#bff747]"
                    />
                  )}

                  {/* Number */}
                  <div className={`col-span-2 lg:col-span-1 font-mono text-xs uppercase tracking-[0.1em] ${accentClass} lg:pl-3`}>
                    {service.number}
                  </div>

                  {/* Title */}
                  <div className="col-span-8 lg:col-span-5 transition-transform duration-200 group-hover:translate-x-2">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] leading-[1.1] group-hover:text-[#bff747] transition-colors">
                      {service.shortTitle}
                    </h3>
                    <div className={`font-mono text-[11px] uppercase tracking-[0.08em] mt-2 ${mutedClass}`}>
                      {service.badge} · {service.timeline}
                    </div>
                  </div>

                  {/* Description + Stack Pills */}
                  <div className={`col-span-12 lg:col-span-5 order-3 lg:order-none text-sm sm:text-[15px] leading-relaxed ${mutedClass}`}>
                    <p>{service.tagline}</p>
                    <div className="hidden sm:flex flex-wrap gap-1.5 mt-3 opacity-60 group-hover:opacity-100 transition-opacity duration-200">
                      {service.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 border border-current/20 font-mono text-[10px] uppercase tracking-[0.06em]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="col-span-2 lg:col-span-1 flex justify-end">
                    <span className="w-10 h-10 border border-current/20 flex items-center justify-center group-hover:bg-[#bff747] group-hover:text-[#050505] group-hover:border-[#bff747] transition-colors duration-200">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
