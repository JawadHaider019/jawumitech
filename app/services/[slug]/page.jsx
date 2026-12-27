import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, Check } from "lucide-react";
import {
  SERVICES_DATA,
  getAllServiceSlugs,
  getServiceBySlug,
} from "@/app/data/services";
import { getProjectBySlug } from "@/app/data/project";
import OfferLadder from "@/components/OfferLadder";
import LimeBand from "@/components/LimeBand";

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found | Jawumitech" };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `https://Jawumitech.com/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Jawumitech`,
      description: service.description,
      url: `https://Jawumitech.com/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedProject = service.relatedCaseStudySlug
    ? getProjectBySlug(service.relatedCaseStudySlug)
    : null;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "Jawumitech",
      url: "https://Jawumitech.com",
    },
    areaServed: ["AE", "US", "GB", "Worldwide"],
    serviceType: service.shortTitle,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://Jawumitech.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://Jawumitech.com/services" },
      { "@type": "ListItem", position: 3, name: service.shortTitle, item: `https://Jawumitech.com/services/${service.slug}` },
    ],
  };

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header (Ink) */}
      <section className="plane-ink py-16 sm:py-24 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 hover:text-[#bff747] mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All 5 Pillars</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747]">
                  Pillar {service.number} / {service.badge}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-500">
                  · {service.timeline}
                </span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[0.95] text-[#FDFDFD]">
                {service.title}
              </h1>
              <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed mt-6 max-w-3xl">
                {service.description}
              </p>
            </div>

            <div className="lg:col-span-4 border border-neutral-800 bg-[#0E1015] p-6 sm:p-8">
              <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-2">
                Delivery Window
              </div>
              <div className="text-3xl font-bold text-[#bff747] tabular-nums mb-1">
                {service.timeline}
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-400 mb-6">
                Fixed Milestones · 100% Client IP
              </div>
              <Link
                href={`/contact?pillar=${service.slug}`}
                className="w-full py-3.5 px-5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 hover:bg-[#FDFDFD] transition-colors"
              >
                <span>Scope This Pillar</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 3-Metric Outcome Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-neutral-800 pt-10 mt-14">
            {service.outcomes.map((outcome) => (
              <div key={outcome.label} className="border-l border-neutral-800 pl-5">
                <div className="text-3xl sm:text-4xl font-bold text-[#FDFDFD] tabular-nums">
                  {outcome.value}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mt-1.5">
                  {outcome.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For + Deliverables (Paper) */}
      <section className="plane-paper py-20 sm:py-24 border-b border-neutral-300 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-4">
              01 / Ideal For
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#050505] mb-6">
              Built for teams solving urgent bottlenecks.
            </h2>
            <ul className="space-y-4">
              {service.idealFor.map((item) => (
                <li
                  key={item}
                  className="border border-neutral-300 bg-[#F4F4F2] p-5 text-sm sm:text-base text-neutral-800 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-4">
              02 / Core Deliverables &amp; Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#050505] mb-6">
              What your engineering sprint ships.
            </h2>
            <div className="border-t border-neutral-300 mb-8">
              {service.deliverables.map((item, idx) => (
                <div
                  key={item}
                  className="py-5 border-b border-neutral-300 flex items-start gap-4"
                >
                  <span className="font-mono text-xs text-neutral-500 pt-1">
                    0{idx + 1}
                  </span>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#050505] shrink-0 mt-0.5" />
                    <span className="text-base text-neutral-800">{item}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-2 border border-neutral-300 bg-[#FDFDFD] font-mono text-xs uppercase tracking-[0.08em] text-[#050505]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Proof (Ink) */}
      {relatedProject && (
        <section className="plane-ink py-16 sm:py-20 border-b border-neutral-800 font-sans">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-3">
                Verified Proof
              </span>
              <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#FDFDFD] mb-3">
                {relatedProject.title.trim()} — {relatedProject.category}
              </h3>
              <p className="text-neutral-400 max-w-2xl text-sm sm:text-base">
                {relatedProject.description}
              </p>
            </div>
            <Link
              href={`/case-studies/${relatedProject.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-neutral-600 text-[#FDFDFD] font-mono text-xs uppercase tracking-[0.08em] hover:bg-[#bff747] hover:text-[#050505] hover:border-[#bff747] transition-colors shrink-0 w-fit"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Other Pillars Navigation (Ink) */}
      <section className="plane-ink py-16 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-400 mb-6">
            Explore Other Pillars
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="border border-neutral-800 p-6 hover:border-[#bff747] transition-colors group"
              >
                <span className="font-mono text-xs text-[#bff747] block mb-2">
                  {other.number}
                </span>
                <div className="text-lg font-semibold text-[#FDFDFD] group-hover:text-[#bff747] transition-colors mb-2">
                  {other.shortTitle}
                </div>
                <div className="font-mono text-xs text-neutral-400">
                  {other.timeline}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <OfferLadder />
      <LimeBand />
    </>
  );
}
