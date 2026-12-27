"use client";

import React from "react";
import { FaStar } from "react-icons/fa";
import { getAllProjects } from "@/app/data/project";
import { DrawRule, RevealBlock } from "@/components/MotionPrimitives";

export default function Testimonials() {
  const testimonials = React.useMemo(() => {
    const projects = getAllProjects();
    return projects
      .filter((project) => project.testimonial)
      .map((project, idx) => ({
        id: project.id,
        indexLabel: `0${idx + 1}`,
        projectTitle: project.title.trim(),
        category: project.category,
        author: project.testimonial.author,
        position: project.testimonial.position,
        quote: project.testimonial.quote,
        rating: project.testimonial.rating || 5,
      }));
  }, []);

  return (
    <section className="plane-ink py-20 sm:py-28 lg:py-[128px] border-b border-neutral-800 font-sans">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
        {/* Section Header */}
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
              05.5 / Client Proof
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[0.95] text-[#FDFDFD]">
              Trusted by operators.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            Verified feedback from founders and operations teams running Jawumitech systems in production.
          </p>
        </RevealBlock>
        <DrawRule className="mb-14" />

        {/* Sharp 1px-Bordered Swiss Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <RevealBlock
              key={item.id}
              delay={idx * 0.06}
              className="border border-neutral-800 bg-[#0E1015] p-7 sm:p-8 flex flex-col justify-between hover:border-[#bff747]/70 transition-colors duration-200"
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-3 border-b border-neutral-800 pb-4 mb-6">
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#bff747]">
                    {item.indexLabel} / {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-[#bff747]">
                    {Array.from({ length: Math.round(item.rating) }).map((_, i) => (
                      <FaStar key={i} className="w-3 h-3" />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-base sm:text-lg text-neutral-200 leading-relaxed mb-8">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Footer */}
              <div className="border-t border-neutral-800 pt-5 flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-sm font-bold text-[#FDFDFD]">
                    {item.author}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-400 mt-0.5">
                    {item.position}
                  </div>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500">
                  {item.projectTitle}
                </span>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
