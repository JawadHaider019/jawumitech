"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * 100% Reference-Matched 4-Device Multi-System Hero Stage
 * (Campuna / United Mercy Image 1 composition in Jawumitech's #050505 + #bff747 studio glow)
 * - Center iMac: Desktop Storefront
 * - Left MacBook: POS Terminal
 * - Right iPad: Orders & Operations Dashboard
 * - Front-Right iPhone: Mobile PWA
 */
export default function CaseStudyShowcase({
  title,
  category,
  gallery = [],
  compact = false,
}) {
  const desktopShot = gallery[0];
  const laptopShot = gallery[4] || gallery[1] || gallery[0];
  const tabletShot = gallery[3] || gallery[5] || gallery[1] || gallery[0];
  const mobileShot = gallery[2] || gallery[0];

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none flex flex-col items-center justify-between pt-6 sm:pt-9 lg:pt-11 px-4 sm:px-8"
      style={{
        background:
          "radial-gradient(ellipse 68% 62% at 50% 58%, #1C2E08 0%, #0D1604 45%, #050505 100%)",
      }}
    >
      {/* Clean Centered Headline + Subtitle (No grid, no extra pills) */}
      {!compact && (
        <div className="relative z-30 text-center max-w-2xl mx-auto shrink-0">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[-0.02em] text-[#FDFDFD] leading-none">
            {title}
          </h2>
          <p className="text-xs sm:text-base text-neutral-300 mt-2 font-normal">
            Website Storefront · POS Terminal · Orders &amp; Admin · Mobile PWA
          </p>
        </div>
      )}

      {/* 4-Device Hardware Ensemble */}
      <div
        className={`relative w-full max-w-[940px] flex-1 flex items-end justify-center ${
          compact ? "mt-8 pb-3" : "mt-5 sm:mt-7 pb-4 sm:pb-6"
        }`}
      >
        {/* 1. Center iMac (Desktop Storefront) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative z-10 w-[62%] sm:w-[56%] h-[88%] flex flex-col items-center"
        >
          <div className="w-full flex-1 rounded-t-xl border-[6px] sm:border-[8px] border-[#111317] bg-[#050505] shadow-[0_32px_70px_rgba(0,0,0,0.85)] overflow-hidden relative">
            {desktopShot && (
              <Image
                src={desktopShot.src}
                alt={desktopShot.label || title}
                fill
                priority
                sizes="(max-width: 768px) 62vw, 50vw"
                className="object-cover object-top"
              />
            )}
          </div>
          {/* Clean Silver iMac Chin & Stand */}
          <div className="w-full h-4 sm:h-6 bg-gradient-to-b from-[#EAEAEA] to-[#CFCFCF] rounded-b-lg shrink-0" />
          <div className="w-[17%] h-5 sm:h-7 bg-gradient-to-b from-[#B8B8B8] to-[#D8D8D8] shrink-0" />
          <div className="w-[27%] h-1.5 bg-[#E0E0E0] rounded-full shadow-md shrink-0" />
        </motion.div>

        {/* 2. Left Overlapping MacBook (POS Terminal) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute left-1 sm:left-3 bottom-3 sm:bottom-5 z-20 w-[42%] sm:w-[39%] h-[58%] flex flex-col items-center"
        >
          <div className="w-[90%] flex-1 rounded-t-lg border-[4px] sm:border-[5px] border-[#16181D] bg-[#050505] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden relative">
            {laptopShot && (
              <Image
                src={laptopShot.src}
                alt={laptopShot.label || "POS Terminal"}
                fill
                sizes="(max-width: 768px) 42vw, 30vw"
                className="object-cover object-top"
              />
            )}
          </div>
          <div className="w-full h-2 sm:h-2.5 bg-gradient-to-b from-[#E5E5E5] to-[#A8A8A8] rounded-b-md shadow-lg shrink-0" />
        </motion.div>

        {/* 3. Right Overlapping iPad Tablet (Orders & Ops) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute right-6 sm:right-14 bottom-3 sm:bottom-5 z-20 w-[25%] sm:w-[23%] h-[68%] rounded-[14px] sm:rounded-[18px] border-[5px] sm:border-[6px] border-[#15171C] bg-[#050505] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden"
        >
          {tabletShot && (
            <Image
              src={tabletShot.src}
              alt={tabletShot.label || "Orders & Operations"}
              fill
              sizes="(max-width: 768px) 25vw, 18vw"
              className="object-cover object-top"
            />
          )}
        </motion.div>

        {/* 4. Front-Right iPhone (Mobile PWA) */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute right-1 sm:right-3 bottom-3 sm:bottom-5 z-30 w-[13%] min-w-[52px] sm:min-w-[82px] h-[54%] rounded-[14px] sm:rounded-[20px] border-[4px] border-[#181A20] bg-[#050505] shadow-[0_24px_55px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          {mobileShot && (
            <Image
              src={mobileShot.src}
              alt={mobileShot.label || "Mobile PWA"}
              fill
              sizes="12vw"
              className="object-cover object-top"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
