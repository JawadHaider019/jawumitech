import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects } from "@/app/data/project";
import OfferLadder from "@/components/OfferLadder";
import LimeBand from "@/components/LimeBand";
import CaseStudyMockup from "@/components/CaseStudyMockup";

export default function CaseStudiesPage() {
  const projects = getAllProjects();

  return (
    <>
      {/* Hero Header (Ink) */}
      <section className="plane-ink pt-16 sm:pt-24 pb-14 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
            Selected Work
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-semibold uppercase tracking-[-0.05em] leading-[0.92] text-[#FDFDFD] max-w-5xl">
            Built For Revenue. Zero Templates.
          </h1>
          <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl mt-6 leading-relaxed">
            Production web platforms, e-commerce engines, marketplaces, and custom operations systems shipped for real businesses.
          </p>
        </div>
      </section>

      {/* Full Equal-Card Work Grid (Ink) */}
      <section className="plane-ink py-20 sm:py-24 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 items-stretch">
            {projects.map((project, idx) => {
              return (
                <Link
                  key={project.slug}
                  href={`/case-studies/${project.slug}`}
                  className="group flex flex-col"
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
                        alt={project.title.trim()}
                        urlLabel={`${project.title.trim()} · ${project.category}`}
                        isMobile={project.category?.toLowerCase().includes("mobile")}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                    )}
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

                  <div className="flex items-baseline justify-between gap-4 border-b border-neutral-800 py-4 mt-2">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FDFDFD] group-hover:text-[#bff747] transition-colors">
                      {project.title.trim()}
                    </h2>
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-400">
                      {project.year} · {project.technologies?.slice(0, 3).join(" / ")}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-400 leading-relaxed mt-3">
                    {project.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <OfferLadder />
      <LimeBand />
    </>
  );
}
