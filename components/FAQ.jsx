"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DrawRule, RevealBlock, SWISS_EASE } from "@/components/MotionPrimitives";

const FAQS = [
  {
    question: "How does a 2-Week Strategy & Architecture Audit work?",
    answer:
      "Instead of guessing on a generic quote, we spend 2 weeks auditing your current product, workflows, and conversion bottlenecks—delivering a full technical architecture, sprint roadmap, and fixed-scope build quote. 100% of the audit fee ($3,500–$7,500) is credited if you proceed to a Core Build.",
  },
  {
    question: "How fast can you ship an MVP, Marketplace, or Custom CRM/ERP?",
    answer:
      "Web platforms and e-commerce engines typically ship in 2–8 weeks. Production SaaS MVPs and mobile apps ship in 4–8 weeks, and custom CRM/ERP systems ship in 4–10 week fixed-scope sprints with live staging demos every Friday.",
  },
  {
    question: "What is a Dedicated Engineering Pod and when should we use it?",
    answer:
      "A Dedicated Engineering Pod ($8,000–$20,000/month) gives you a plug-and-play senior architect and full-stack/mobile engineers on monthly retainer. It is ideal after launch or when you need continuous feature velocity without a 4-month hiring cycle.",
  },
  {
    question: "Do we own 100% of the source code and intellectual property?",
    answer:
      "Yes. All code is committed directly to your repositories with clean documentation. You get 100% IP ownership and zero vendor lock-in.",
  },
  {
    question: "Which timezones and regions do you work with?",
    answer:
      "We work with clients worldwide across overlapping daily hours for live architecture reviews, Slack/WhatsApp communication, and weekly Friday demos.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="plane-ink py-20 sm:py-28 lg:py-[128px] border-b border-neutral-800 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Header */}
        <RevealBlock className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#bff747] block mb-4">
            06 / Answers
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[0.98] text-[#FDFDFD] mb-5">
            Direct answers before we scope.
          </h2>
          <DrawRule className="my-6 max-w-xs" />
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-md">
            Clear terms on timelines, IP ownership, retainers, and how our engineering pods operate worldwide.
          </p>
        </RevealBlock>

        {/* Right Accordion */}
        <RevealBlock delay={0.1} className="lg:col-span-7 border-t border-neutral-800">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question} className="border-b border-neutral-800">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="text-lg sm:text-xl font-medium tracking-tight text-[#FDFDFD] group-hover:text-[#bff747] transition-colors">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 border border-neutral-700 flex items-center justify-center shrink-0 text-[#bff747] transition-colors group-hover:border-[#bff747]">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: SWISS_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-10 text-sm sm:text-base text-neutral-300 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </RevealBlock>
      </div>
    </section>
  );
}
