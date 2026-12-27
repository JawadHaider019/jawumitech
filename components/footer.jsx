"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { SERVICES_DATA } from "@/app/data/services";
import { RevealBlock } from "@/components/MotionPrimitives";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="plane-ink border-t border-neutral-800 font-sans relative overflow-hidden">
      {/* Main 4fr : 8fr Footer Grid */}
      <RevealBlock className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
        {/* Left: Brand Sign-Off */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <Image
                  src="/iconjt.png"
                  alt="Jawumitech Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-bold tracking-tight uppercase text-[#FDFDFD]">
                Jawumitech
              </span>
            </Link>
            <p className="text-lg text-neutral-300 leading-relaxed max-w-sm">
              Four engineering pillars. Fixed-scope sprints. Senior pods built for founders who measure software by revenue and speed.
            </p>
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.1em] text-neutral-400 space-y-2">
            <div>
              Email:{" "}
              <a
                href="mailto:jawumitech@gmail.com"
                className="text-[#FDFDFD] hover:text-[#bff747] transition-colors"
              >
                jawumitech@gmail.com
              </a>
            </div>
            <div>
              WhatsApp:{" "}
              <a
                href="https://wa.me/923291927168"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FDFDFD] hover:text-[#bff747] transition-colors"
              >
                +92 329 1927168
              </a>
            </div>
          </div>
        </div>

        {/* Right: 4-Column Navigation */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {/* Col 1: Pillars */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.11em] text-[#bff747] border-b border-neutral-800 pb-3 mb-4">
              01 / Pillars
            </div>
            <ul className="space-y-3 text-sm text-neutral-300">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#bff747] transition-colors inline-block py-1"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Work */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.11em] text-[#bff747] border-b border-neutral-800 pb-3 mb-4">
              02 / Work
            </div>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <Link href="/case-studies" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  All Case Studies
                </Link>
              </li>
              <li>
                <Link href="/case-studies/pureclay" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  Pure Clay Commerce
                </Link>
              </li>
              <li>
                <Link href="/case-studies/timexperts" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  TimeXperts B2B
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.11em] text-[#bff747] border-b border-neutral-800 pb-3 mb-4">
              03 / Studio
            </div>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <Link href="/about" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  About &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  Engagement Models
                </Link>
              </li>
              <li>
                <Link href="/contact?tier=audit" className="hover:text-[#bff747] transition-colors inline-block py-1">
                  Strategy Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Start */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.11em] text-[#bff747] border-b border-neutral-800 pb-3 mb-4">
              04 / Start
            </div>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <Link
                  href="/contact?tier=audit"
                  className="hover:text-[#bff747] transition-colors inline-flex items-center gap-1 py-1"
                >
                  <span>Book Audit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?tier=build"
                  className="hover:text-[#bff747] transition-colors inline-flex items-center gap-1 py-1"
                >
                  <span>Scope a Build</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?tier=pod"
                  className="hover:text-[#bff747] transition-colors inline-flex items-center gap-1 py-1"
                >
                  <span>Reserve a Pod</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </RevealBlock>

      {/* Bottom Base */}
      <div className="border-t border-neutral-800">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] py-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.08em] text-neutral-500">
          <span>© {new Date().getFullYear()} Jawumitech. All Rights Reserved.</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-neutral-300 hover:text-[#bff747] transition-colors cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
