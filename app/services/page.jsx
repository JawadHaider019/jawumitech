export const metadata = {
  title: "5 Design & Engineering Pillars — Web, SaaS, CRM/ERP, Branding & Pods | Jawumitech",
  description:
    "Explore Jawumitech's five specialized pillars: Web Platforms & Marketplaces, SaaS MVPs & Mobile Apps, Custom CRM & ERP Systems, Dedicated Engineering Pods, and Brand & UI/UX Design.",
  alternates: {
    canonical: "https://Jawumitech.com/services",
  },
  openGraph: {
    title: "5 Design & Engineering Pillars — Web, SaaS, CRM/ERP, Branding & Pods | Jawumitech",
    description:
      "Explore Jawumitech's five specialized pillars: Web Platforms & E-Commerce ($1K–$50K), SaaS MVPs (4–8 wks), Custom CRM/ERP (4–10 wks), Pods, and Brand & UI/UX.",
    url: "https://Jawumitech.com/services",
  },
};

import { SERVICES_DATA } from "@/app/data/services";

import ServicesSection from "@/components/servicessection";
import OfferLadder from "@/components/OfferLadder";
import WhyChooseUs from "@/components/whyus";
import LimeBand from "@/components/LimeBand";
import FAQSection from "@/components/FAQ";

export default function Services() {
  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Jawumitech Design & Engineering Pillars",
    itemListElement: SERVICES_DATA.map((service, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `https://Jawumitech.com/services/${service.slug}`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />
      <section className="plane-ink pt-16 sm:pt-24 pb-14 border-b border-neutral-800 font-sans">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
            Capabilities &amp; Retainers
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-semibold uppercase tracking-[-0.05em] leading-[0.92] text-[#FDFDFD] max-w-5xl">
            Five Pillars. Built For Scale.
          </h1>
          <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl mt-6 leading-relaxed">
            Every engagement maps to a proven architecture playbook—designed for companies worldwide that measure engineering by revenue and speed.
          </p>
        </div>
      </section>

      <ServicesSection />
      <OfferLadder />
      <WhyChooseUs />
      <LimeBand />
      <FAQSection />
    </>
  );
}
