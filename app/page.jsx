export const metadata = {
  title: "Productized Design, SaaS, CRM, ERP & E-Commerce | Jawumitech",
  description:
    "We design and engineer e-commerce, SaaS MVPs (4–8 wks), custom CRM/ERP systems (4–10 wks), brand UI/UX, and dedicated engineering pods for growth-stage companies worldwide.",
  alternates: {
    canonical: "https://Jawumitech.com",
  },
  openGraph: {
    title: "Productized Design, SaaS, CRM, ERP & E-Commerce | Jawumitech",
    description:
      "We design and engineer e-commerce ($1K–$50K), SaaS MVPs (4–8 wks), custom CRM/ERP systems (4–10 wks), and dedicated engineering pods.",
    url: "https://Jawumitech.com",
  },
};

import Hero from "@/components/Hero";
import CaseStudies from "@/components/casestudies";
import OfferLadder from "@/components/OfferLadder";
import ServicesSection from "@/components/servicessection";
import WhyChooseUs from "@/components/whyus";
import LimeBand from "@/components/LimeBand";
import Testimonials from "@/components/testimonial";
import FAQSection from "@/components/FAQ";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <Hero />
      <CaseStudies />
      <OfferLadder />
      <ServicesSection />
      <WhyChooseUs />
      <LimeBand />
      <Testimonials />
      <FAQSection />
      <ScrollToTop />
    </>
  );
}
