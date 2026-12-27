"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/app/data/project";
import { DrawRule, RevealBlock } from "@/components/MotionPrimitives";
import CaseStudyMockup from "@/components/CaseStudyMockup";

export default function CaseStudies() {
  const displayProjects = projects.slice(0, 4);

  return (
    <section className="plane-ink py-20 sm:py-28 lg:py-[128px] border-b border-neutral-800 font-sans">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <RevealBlock>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
              01 / Selected Work
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[0.95] text-[#FDFDFD]">
              Four builds, zero templates.
            </h2>
          </RevealBlock>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#FDFDFD] hover:text-[#bff747] border-b border-[#bff747] pb-1.5 w-fit transition-colors group"
          >
            <span>View All Work</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <DrawRule className="mb-14" />

        {/* Equal 2-Column Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 items-stretch">
          {displayProjects.map((project, idx) => {
            return (
              <RevealBlock
                key={project.slug}
                delay={idx * 0.08}
                className="flex flex-col"
              >
                <Link
                  href={`/case-studies/${project.slug}`}
                  data-cursor="view"
                  className="group block"
                >
                  <div className="relative border border-neutral-800 bg-[#050505] overflow-hidden aspect-[16/10] group-hover:border-[#bff747]/70 transition-colors duration-200">
                    {project.isFlatStudio ? (
                      <Image
                        src={project.image}
                        alt={project.title.trim()}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <CaseStudyMockup
                        src={project.image}
                        alt={project.title}
                        urlLabel={`${project.title.trim()} · ${project.category}`}
                        isMobile={project.category?.toLowerCase().includes("mobile")}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                    )}
                    {/* Top Single Tag + Arrow (hidden on flat studio PNGs to avoid overlapping baked headline) */}
                    {!project.isFlatStudio && (
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                        <span className="bg-[#050505]/90 border border-neutral-800 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#bff747]">
                          0{idx + 1} / {project.category}
                        </span>
                        <span className="w-10 h-10 bg-[#050505]/90 border border-neutral-800 flex items-center justify-center text-[#FDFDFD] group-hover:bg-[#bff747] group-hover:text-[#050505] group-hover:border-[#bff747] transition-colors duration-200">
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Meta Row Below Image */}
                  <div className="flex items-baseline justify-between gap-4 border-b border-neutral-800 py-4 mt-2">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FDFDFD] group-hover:text-[#bff747] transition-colors">
                      {project.title.trim()}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-400">
                      {project.year} · {project.technologies?.slice(0, 3).join(" / ")}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-400 leading-relaxed mt-3 max-w-xl">
                    {project.description}
                  </p>
                </Link>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
