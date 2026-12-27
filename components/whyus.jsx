"use client";

import { DrawRule, RevealBlock } from "@/components/MotionPrimitives";

const STEPS = [
  {
    step: "01 / AUDIT",
    title: "Diagnose first.",
    description:
      "We map your revenue bottlenecks, architecture, and scope in a 2-week Strategy Audit—zero guesswork before writing code.",
  },
  {
    step: "02 / ARCHITECT",
    title: "Design the system.",
    description:
      "Clean UX flows, database schemas, and modular frontend/backend architecture built for speed, SEO, and long-term scale.",
  },
  {
    step: "03 / SHIP",
    title: "Weekly demos.",
    description:
      "Senior engineers ship tested features to staging every Friday with fixed milestones and 100% client repo ownership.",
  },
  {
    step: "04 / SCALE",
    title: "Pod continuity.",
    description:
      "Post-launch, transition seamlessly into a Dedicated Engineering Pod (< 24h SLA) to keep shipping features and lifting ROI.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="plane-paper py-20 sm:py-28 lg:py-[128px] border-b border-neutral-300 font-sans">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px]">
        {/* Header */}
        <RevealBlock className="pb-10 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 block mb-4">
            04 / How We Deliver
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[0.98] text-[#050505]">
            How a high-velocity build actually runs.
          </h2>
        </RevealBlock>
        <DrawRule colorClass="bg-[#050505]" className="mb-14" />

        {/* 4-Column Equal Swiss Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((item, idx) => (
            <RevealBlock
              key={item.step}
              delay={idx * 0.08}
              className="border border-neutral-300 bg-[#FDFDFD] p-7 flex flex-col justify-between min-h-[250px] hover:border-[#050505] transition-colors duration-200"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-600 block mb-4">
                  {item.step}
                </span>
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#050505] mb-3">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {item.description}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
