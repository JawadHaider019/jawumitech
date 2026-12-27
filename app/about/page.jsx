import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import WhyChooseUs from "@/components/whyus";
import OfferLadder from "@/components/OfferLadder";
import LimeBand from "@/components/LimeBand";

export const metadata = {
  title: "About Jawumitech — Leadership & Engineering Philosophy",
  description:
    "Meet the senior engineering leadership behind Jawumitech. Built for founders worldwide who demand speed, 100% IP ownership, and < 24h SLA.",
  alternates: {
    canonical: "https://Jawumitech.com/about",
  },
  openGraph: {
    title: "About Jawumitech — Leadership & Engineering Philosophy",
    description:
      "Meet the senior engineering leadership behind Jawumitech. Built for founders worldwide who demand speed, 100% IP ownership, and < 24h SLA.",
    url: "https://Jawumitech.com/about",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Jawumitech",
    url: "https://Jawumitech.com/about",
    mainEntity: {
      "@type": "Person",
      name: "Jawad Haider",
      jobTitle: "Founder & Chief Systems Architect",
      worksFor: { "@type": "Organization", name: "Jawumitech" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      {/* Hero (Ink) */}
      <section className="plane-ink pt-16 sm:pt-24 pb-16 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
            About Jawumitech
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-semibold uppercase tracking-[-0.05em] leading-[0.92] text-[#FDFDFD] max-w-5xl">
            Engineered For Scale, Not Headcount.
          </h1>
          <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl mt-6 leading-relaxed">
            We partner with growth-stage founders and operations leaders worldwide to ship revenue-critical platforms, SaaS MVPs, mobile apps, and custom CRM/ERP systems.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-neutral-800 pt-10 mt-14">
            {[
              { value: "100+", label: "Systems Shipped" },
              { value: "5+ Yrs", label: "Production Track Record" },
              { value: "100%", label: "Client IP Ownership" },
              { value: "< 24h", label: "Pod Response SLA" },
            ].map((stat) => (
              <div key={stat.label} className="border-l border-neutral-800 pl-5">
                <div className="text-3xl sm:text-4xl font-bold text-[#FDFDFD] tabular-nums">
                  {stat.value}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thesis Statement (Paper) */}
      <section className="plane-paper py-20 sm:py-28 border-b border-neutral-300 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-3">
              01 / Our Thesis
            </span>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-500">
              Why Traditional Agencies Fail
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[0.98] text-[#050505] mb-6">
              A beautiful interface that doesn&rsquo;t move revenue or cut ops hours is wasted budget.
            </h2>
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl">
              Traditional dev shops drag projects out to bill more hours and hand your codebase to junior staff after the sales call. Jawumitech runs lean senior engineering pods with fixed-scope sprints, weekly Friday staging demos, and direct architect access from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership / Founder (Ink) */}
      <section className="plane-ink py-20 sm:py-28 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-square border border-neutral-800 bg-[#0E1015] overflow-hidden">
              <Image
                src="/founder.webp"
                alt="Jawad Haider — Founder & CEO of Jawumitech"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
              02 / Leadership
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#FDFDFD] mb-2">
              Jawad Haider
            </h2>
            <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 mb-6">
              Founder &amp; Chief Systems Architect
            </div>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-6 max-w-2xl">
              Over 5+ years of full-stack product engineering, Jawad has led 100+ web, marketplace, mobile, and internal operations builds—helping founders replace chaotic manual processes with scalable software they own 100%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-800 pt-6 mb-8">
              <div className="border border-neutral-800 p-4">
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-[#bff747] mb-1">
                  Direct Oversight
                </div>
                <div className="text-sm text-neutral-300">
                  Every Strategy Audit and architecture blueprint is reviewed directly at the founder level.
                </div>
              </div>
              <div className="border border-neutral-800 p-4">
                <div className="font-mono text-xs uppercase tracking-[0.08em] text-[#bff747] mb-1">
                  Global Alignment
                </div>
                <div className="text-sm text-neutral-300">
                  Structured daily overlap for global leadership teams.
                </div>
              </div>
            </div>
            <Link
              href="/contact?tier=audit"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#FDFDFD] transition-colors"
            >
              <span>Book Strategy Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <OfferLadder />
      <LimeBand />
    </>
  );
}
