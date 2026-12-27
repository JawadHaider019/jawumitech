import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { FaStar } from "react-icons/fa";
import {
  getProjectBySlug,
  getAllProjectSlugs,
  getRelatedProjects,
} from "@/app/data/project";
import LimeBand from "@/components/LimeBand";
import CaseStudyMockup from "@/components/CaseStudyMockup";

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${project.title.trim()} — ${project.category} Case Study`,
    description: project.description,
    alternates: {
      canonical: `https://Jawumitech.com/case-studies/${project.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(slug, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title.trim(),
    applicationCategory: project.category,
    operatingSystem: "Web, iOS, Android",
    description: project.description,
    url: `https://Jawumitech.com/case-studies/${project.slug}`,
    creator: {
      "@type": "Organization",
      name: "Jawumitech",
      url: "https://jawumitech.com",
    },
    author: {
      "@type": "Organization",
      name: "Jawumitech",
      url: "https://jawumitech.com",
    },
    keywords: (project.technologies || []).join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero (Ink) */}
      <section className="plane-ink pt-14 sm:pt-20 pb-16 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 hover:text-[#bff747] mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Case Studies</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs uppercase tracking-[0.12em]">
                <span className="text-[#bff747]">{project.category}</span>
                <span className="text-neutral-500">· {project.year}</span>
                <span className="text-neutral-400">· Developed by Jawumitech</span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase tracking-[-0.04em] leading-[0.95] text-[#FDFDFD]">
                {project.title.trim()}
              </h1>
              <p className="text-lg sm:text-xl text-neutral-300 mt-5 max-w-3xl leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/contact?tier=audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#FDFDFD] transition-colors"
              >
                <span>Build Similar</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Main Project Frame */}
          <div className="relative border border-neutral-800 bg-[#050505] aspect-[16/10] overflow-hidden group">
            {project.isFlatStudio ? (
              <Image
                src={project.image}
                alt={project.title.trim()}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            ) : (
              <CaseStudyMockup
                src={project.image}
                alt={project.title.trim()}
                urlLabel={`${project.title.trim()} · ${project.category}`}
                isMobile={project.category?.toLowerCase().includes("mobile")}
                priority
                sizes="100vw"
              />
            )}
          </div>

          {/* Stack Bar */}
          {project.technologies?.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-neutral-800 pt-8 mt-8">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mr-3">
                Architecture Stack:
              </span>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 border border-neutral-800 bg-[#0E1015] font-mono text-xs uppercase tracking-[0.08em] text-[#FDFDFD]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Challenge & Solution (Paper) */}
      <section className="plane-paper py-20 sm:py-24 border-b border-neutral-300 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="border border-neutral-300 bg-[#F4F4F2] p-8">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-3">
              01 / The Bottleneck
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#050505] mb-6">
              Challenge
            </h2>
            <ul className="space-y-4">
              {project.challenge.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-800 leading-relaxed">
                  <span className="font-mono text-xs text-neutral-500 pt-1">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-neutral-300 bg-[#FDFDFD] p-8">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-3">
              02 / What We Engineered
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#050505] mb-6">
              Solution
            </h2>
            <ul className="space-y-4">
              {project.solution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-800 leading-relaxed">
                  <Check className="w-5 h-5 text-[#050505] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Results & Features (Ink) */}
      <section className="plane-ink py-20 sm:py-24 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
              03 / Business Impact
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FDFDFD] mb-8">
              Delivered Outcomes
            </h2>
            <div className="border-t border-neutral-800">
              {project.results.map((res, idx) => (
                <div
                  key={idx}
                  className="py-5 border-b border-neutral-800 flex items-start gap-4 text-neutral-200"
                >
                  <span className="font-mono text-xs text-[#bff747] pt-1">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed">{res}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
              04 / Shipped Modules
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FDFDFD] mb-8">
              Key Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="border border-neutral-800 bg-[#0E1015] p-4 text-sm text-neutral-300 leading-relaxed"
                >
                  {feat}
                </div>
              ))}
            </div>
          </div>

          {project.gallery?.length > 0 && (
            <div className="lg:col-span-12 border-t border-neutral-800 pt-16 mt-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-3">
                    05 / System Screens &amp; Angles
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FDFDFD]">
                    Full Ecosystem Walkthrough
                  </h2>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-400">
                  {project.gallery.length} Verified Surfaces · Web, Mobile PWA &amp; POS
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((shot, idx) => (
                  <div
                    key={shot.src + idx}
                    className="border border-neutral-800 bg-[#0E1015] flex flex-col overflow-hidden group hover:border-[#bff747]/60 transition-colors duration-200"
                  >
                    <div className="relative aspect-[16/10] bg-[#050505] border-b border-neutral-800 overflow-hidden">
                      <Image
                        src={shot.src}
                        alt={shot.label}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#bff747] block mb-1">
                          {shot.angle}
                        </span>
                        <h3 className="text-base font-medium text-[#FDFDFD]">
                          {shot.label}
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-neutral-500 shrink-0 tabular-nums">
                        0{idx + 1}/0{project.gallery.length}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Client Testimonial (Paper) */}
      {project.testimonial && (
        <section className="plane-paper py-16 sm:py-20 border-b border-neutral-300 font-sans">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] max-w-4xl">
            <div className="flex items-center gap-1 text-[#050505] mb-5">
              {Array.from({ length: Math.round(project.testimonial.rating || 5) }).map((_, i) => (
                <FaStar key={i} className="w-4 h-4" />
              ))}
            </div>
            <blockquote className="text-2xl sm:text-4xl font-semibold tracking-tight leading-snug text-[#050505] mb-6">
              &ldquo;{project.testimonial.quote}&rdquo;
            </blockquote>
            <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-600">
              {project.testimonial.author} — {project.testimonial.position}
            </div>
          </div>
        </section>
      )}

      {/* Related Case Studies (Ink) */}
      {related.length > 0 && (
        <section className="plane-ink py-16 border-b border-neutral-800 font-sans">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
            <div className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-400 mb-6">
              More Selected Work
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="border border-neutral-800 p-6 flex items-center justify-between gap-4 hover:border-[#bff747] transition-colors group"
                >
                  <div>
                    <div className="font-mono text-xs uppercase text-[#bff747] mb-1">
                      {item.category}
                    </div>
                    <div className="text-xl font-semibold text-[#FDFDFD] group-hover:text-[#bff747] transition-colors">
                      {item.title.trim()}
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-[#bff747]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <LimeBand />
    </>
  );
}
