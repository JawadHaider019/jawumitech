"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY.current && !isOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/case-studies", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-[#050505]/95 backdrop-blur-md border-b border-neutral-800 transition-transform duration-[320ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[72px] h-[72px] sm:h-[84px] flex items-center justify-between gap-6">
          {/* Brand — Compact Mark by Default, Morphs to Full Wordmark on Hover */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            aria-label="Jawumitech Home"
            className="flex items-center group shrink-0 focus-visible:outline-none"
          >
            <div className="relative w-10 h-10 shrink-0 transition-transform duration-[660ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105">
              <Image
                src="/iconjt.png"
                alt="Jawumitech Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="overflow-hidden max-w-0 opacity-0 group-hover:max-w-[180px] group-hover:opacity-100 group-focus-visible:max-w-[180px] group-focus-visible:opacity-100 transition-all duration-[660ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]">
              <span className="pl-3 inline-block whitespace-nowrap font-mono text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#FDFDFD] -translate-x-3 group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-transform duration-[660ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]">
                Jawumitech
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-11 ml-auto">
            {navLinks.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-mono text-xs uppercase tracking-[0.08em] py-2 transition-colors duration-200 underline-offset-8 ${
                    active
                      ? "text-[#bff747] underline decoration-[#bff747]"
                      : "text-neutral-300 hover:text-[#FDFDFD] hover:underline hover:decoration-[#bff747]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact?tier=audit"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-3 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.06em] hover:bg-[#FDFDFD] transition-all duration-200 hover:-translate-y-0.5 group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-12 h-12 flex items-center justify-center border border-neutral-700 text-[#FDFDFD] hover:border-[#bff747] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Slide-In Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex justify-end"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#050505] text-[#FDFDFD] border-l border-neutral-800 h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-neutral-800 pb-5">
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="font-mono text-xs uppercase tracking-[0.14em] text-[#bff747]"
                  >
                    00 / Home
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="w-12 h-12 flex items-center justify-center border border-neutral-700 text-[#FDFDFD] hover:border-[#bff747] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 py-10 border-b border-neutral-800">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.08 + idx * 0.04,
                        ease: [0.2, 0.8, 0.2, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-4xl font-semibold tracking-tight uppercase text-[#FDFDFD] hover:text-[#bff747] transition-colors flex items-baseline gap-4"
                      >
                        <span className="font-mono text-xs text-[#bff747]">
                          0{idx + 1}
                        </span>
                        <span>{link.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="pt-8">
                  <Link
                    href="/contact?tier=audit"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-4 px-6 bg-[#bff747] text-[#050505] font-mono text-xs font-semibold uppercase tracking-[0.08em] flex items-center justify-center gap-2 hover:bg-[#FDFDFD] transition-colors"
                  >
                    <span>Book Strategy Audit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="pt-8 flex items-center justify-between font-mono text-xs uppercase tracking-[0.1em] text-neutral-400">
                <span>Worldwide</span>
                <a
                  href="mailto:jawumitech@gmail.com"
                  className="text-[#FDFDFD] hover:text-[#bff747]"
                >
                  jawumitech@gmail.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
