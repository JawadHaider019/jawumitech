"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function BlogTocSidebar({ sections = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!sections.length) return;

    const elements = sections
      .map((_, idx) => document.getElementById(`section-${idx}`))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          const idx = Number(id.replace("section-", ""));
          if (!Number.isNaN(idx)) setActiveIdx(idx);
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: [0.05, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleScrollTo = (e, idx) => {
    e.preventDefault();
    setActiveIdx(idx);
    const target = document.getElementById(`section-${idx}`);
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <aside className="lg:col-span-4">
      <div className="lg:sticky lg:top-28 space-y-6">
        <div className="border border-neutral-300 bg-[#F4F4F2] p-6">
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-neutral-600 border-b border-neutral-300 pb-3 mb-4">
            In This Guide
          </div>
          <ul className="space-y-2.5">
            {sections.map((sec, idx) => {
              const isActive = activeIdx === idx;
              return (
                <li key={idx}>
                  <a
                    href={`#section-${idx}`}
                    onClick={(e) => handleScrollTo(e, idx)}
                    className={`group flex items-start gap-2.5 py-1.5 pl-3 border-l-2 transition-all duration-200 text-sm ${
                      isActive
                        ? "border-[#050505] bg-[#050505]/5 text-[#050505] font-semibold"
                        : "border-transparent text-neutral-600 hover:text-[#050505] hover:border-neutral-400"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs pt-0.5 ${
                        isActive ? "text-[#050505]" : "text-neutral-400"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{sec.heading}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border border-[#050505] bg-[#050505] text-[#FDFDFD] p-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#bff747] mb-2">
            Ready To Build?
          </div>
          <h3 className="text-xl font-semibold tracking-tight mb-3">
            Scope your platform in 60 seconds.
          </h3>
          <p className="text-sm text-neutral-400 leading-relaxed mb-5">
            Share your interest, reference link, and target budget—our architect replies within 24 hours.
          </p>
          <Link
            href="/contact"
            className="w-full py-3 px-4 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 hover:bg-[#FDFDFD] transition-colors"
          >
            <span>Scope Your Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
