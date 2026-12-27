"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const STYLES = [
  "multi-device",
  "editorial-split",
  "angled-brand",
  "isometric-bento",
  "dual-perspective",
  "cascade-stage",
];

/**
 * 100% Reference-Matched Studio Presentation Cards (Campuna + United Mercy styles)
 * Pure smooth radial-gradient studio backdrop, zero grid lines, zero HUD overlays.
 */
export default function CaseStudyStudioCard({
  shot,
  allShots = [],
  projectTitle,
  index = 0,
}) {
  const styleKey = shot.style || STYLES[index % STYLES.length];
  const secondary = allShots[(index + 1) % allShots.length] || shot;
  const tertiary = allShots[(index + 2) % allShots.length] || shot;

  return (
    <div
      className="relative w-full aspect-[4/3] sm:aspect-[1/1] lg:aspect-[16/12] overflow-hidden select-none group"
      style={{
        background:
          "radial-gradient(ellipse 72% 68% at 52% 52%, #1C2E08 0%, #0D1604 48%, #050505 100%)",
      }}
    >
      {styleKey === "multi-device" && (
        <MultiDeviceStage
          title={projectTitle}
          subtitle="Website Storefront · POS Terminal · Orders · Mobile PWA"
          desktopSrc={allShots[0]?.src || shot.src}
          laptopSrc={allShots[4]?.src || secondary.src}
          tabletSrc={allShots[3]?.src || tertiary.src}
          mobileSrc={allShots[2]?.src || tertiary.src}
        />
      )}

      {styleKey === "editorial-split" && (
        <EditorialSplitStage
          badge="Website Design"
          headline={shot.label}
          topRightSrc={allShots[1]?.src || shot.src}
          bottomRightSrc="/Projects/naturabliss-reviews.png"
          topLeftSrc={allShots[2]?.src || secondary.src}
          bottomLeftSrc="/Projects/naturabliss-collections.png"
        />
      )}

      {styleKey === "angled-brand" && (
        <AngledBrandStage
          title={projectTitle}
          subtitle="Web Development and design"
          col1Top={allShots[0]?.src || shot.src}
          col1Bottom="/Projects/naturabliss-collections.png"
          col2Top="/Projects/naturabliss-catalog.png"
          col2Bottom={allShots[1]?.src || secondary.src}
        />
      )}

      {styleKey === "isometric-bento" && (
        <IsometricBentoStage
          shots={[
            allShots[0]?.src || shot.src,
            "/Projects/naturabliss-collections.png",
            "/Projects/naturabliss-catalog.png",
            allShots[1]?.src || secondary.src,
            "/Projects/naturabliss-reviews.png",
            allShots[4]?.src || tertiary.src,
            allShots[5]?.src || shot.src,
          ]}
        />
      )}

      {styleKey === "dual-perspective" && (
        <DualPerspectiveStage
          title="POS & Inventory"
          subtitle="Counter billing & real-time SKU stock sync"
          primarySrc={allShots[4]?.src || shot.src}
          secondarySrc={allShots[5]?.src || secondary.src}
        />
      )}

      {styleKey === "cascade-stage" && (
        <CascadeStage
          leftSrc="/Projects/naturabliss-catalog.png"
          centerSrc={allShots[5]?.src || shot.src}
          rightSrc={allShots[2]?.src || tertiary.src}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Multi-Device Hero Stage (Campuna #1 / United Mercy #1)                  */
/* -------------------------------------------------------------------------- */
function MultiDeviceStage({ title, subtitle, desktopSrc, laptopSrc, tabletSrc, mobileSrc }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between pt-6 sm:pt-7 px-4 overflow-hidden">
      <div className="relative z-20 text-center max-w-md">
        <div className="text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#FDFDFD] leading-none">
          {title}
        </div>
        <div className="text-[11px] sm:text-xs text-neutral-300 mt-1.5">
          {subtitle}
        </div>
      </div>

      <div className="relative w-full flex-1 flex items-end justify-center mt-3 pb-3">
        {/* Center iMac */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative z-10 w-[60%] h-[84%] flex flex-col items-center"
        >
          <div className="w-full flex-1 rounded-t-lg border-[5px] border-[#111317] bg-[#050505] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden relative">
            <Image src={desktopSrc} alt={title} fill sizes="40vw" className="object-cover object-top" />
          </div>
          <div className="w-full h-3 bg-gradient-to-b from-[#EAEAEA] to-[#CFCFCF] rounded-b-md shrink-0" />
          <div className="w-[17%] h-3.5 bg-gradient-to-b from-[#B8B8B8] to-[#D8D8D8] shrink-0" />
          <div className="w-[27%] h-1 bg-[#E0E0E0] rounded-full shrink-0" />
        </motion.div>

        {/* Left MacBook */}
        <div className="absolute left-2 sm:left-3 bottom-3 z-20 w-[42%] h-[56%] flex flex-col items-center">
          <div className="w-[90%] flex-1 rounded-t-md border-[4px] border-[#16181D] bg-[#050505] shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden relative">
            <Image src={laptopSrc} alt="POS" fill sizes="25vw" className="object-cover object-top" />
          </div>
          <div className="w-full h-1.5 bg-gradient-to-b from-[#E5E5E5] to-[#A8A8A8] rounded-b-sm shrink-0" />
        </div>

        {/* Right iPad */}
        <div className="absolute right-7 sm:right-11 bottom-3 z-20 w-[24%] h-[64%] rounded-[12px] border-[4px] border-[#15171C] bg-[#050505] shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden">
          <Image src={tabletSrc} alt="Orders" fill sizes="16vw" className="object-cover object-top" />
        </div>

        {/* Front-Right iPhone */}
        <div className="absolute right-2 sm:right-3 bottom-3 z-30 w-[13%] min-w-[48px] h-[52%] rounded-[12px] border-[3px] border-[#181A20] bg-[#050505] shadow-[0_20px_50px_rgba(0,0,0,0.95)] overflow-hidden">
          <Image src={mobileSrc} alt="Mobile PWA" fill sizes="12vw" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Editorial Mobile + Desktop Split (Campuna #2 / United Mercy #2)         */
/* -------------------------------------------------------------------------- */
function EditorialSplitStage({ badge, headline, topRightSrc, bottomRightSrc, topLeftSrc, bottomLeftSrc }) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between pt-6 sm:pt-7 px-6 overflow-hidden">
      <div className="relative z-20 max-w-md">
        <div className="text-lg sm:text-2xl font-bold tracking-tight text-[#FDFDFD] leading-snug">
          {headline}
        </div>
        <p className="text-xs sm:text-sm text-neutral-300 mt-1.5">
          Dynamic pack variants, COD checkout &amp; direct WhatsApp ordering.
        </p>
      </div>

      {/* Overlapping Tall iPad (Right) + Tall iPhone (Left) + Circular Badge */}
      <div className="relative flex-1 w-full mt-4">
        {/* Tall Right Tablet/Page */}
        <div className="absolute right-0 -bottom-8 w-[72%] h-[108%] rounded-t-[20px] border-[6px] border-[#F4F4F2] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col">
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={topRightSrc} alt={headline} fill sizes="40vw" className="object-cover object-top" />
          </div>
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={bottomRightSrc} alt="Page detail" fill sizes="40vw" className="object-cover object-top" />
          </div>
        </div>

        {/* Tall Left iPhone */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute left-3 sm:left-5 -bottom-6 z-20 w-[30%] min-w-[96px] h-[94%] rounded-t-[22px] border-[5px] border-[#F4F4F2] bg-white shadow-[0_24px_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
        >
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={topLeftSrc} alt="Mobile top" fill sizes="18vw" className="object-cover object-top" />
          </div>
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={bottomLeftSrc} alt="Mobile bottom" fill sizes="18vw" className="object-cover object-top" />
          </div>
        </motion.div>

        {/* Circular Studio Badge */}
        <div className="absolute left-[14%] top-3 z-30 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#bff747] text-[#050505] flex items-center justify-center text-center p-2 shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
          <span className="text-[11px] sm:text-xs font-semibold leading-tight">
            {badge}
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Angled Brand & Capability View (Campuna #3 / United Mercy #3)           */
/* -------------------------------------------------------------------------- */
function AngledBrandStage({ title, subtitle, col1Top, col1Bottom, col2Top, col2Bottom }) {
  return (
    <div className="relative w-full h-full flex items-start justify-between p-6 sm:p-8 overflow-hidden">
      {/* Left Anchor */}
      <div className="relative z-20 w-[40%] pt-2">
        <div className="text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#FDFDFD] leading-[0.95]">
          {title}
        </div>
        <div className="text-xs sm:text-sm italic text-neutral-300 mt-4">
          {subtitle}
        </div>
      </div>

      {/* Right Tilted Tall Tablets */}
      <div className="absolute right-[-10%] top-[-6%] w-[72%] h-[120%] flex gap-4 transform -rotate-[22deg]">
        {/* Tall Page 1 */}
        <div className="w-1/2 h-full rounded-[18px] border-[6px] border-[#111317] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col mt-14">
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={col1Top} alt={title} fill sizes="30vw" className="object-cover object-top" />
          </div>
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={col1Bottom} alt="Storefront section" fill sizes="30vw" className="object-cover object-top" />
          </div>
        </div>

        {/* Tall Page 2 */}
        <div className="w-1/2 h-full rounded-[18px] border-[6px] border-[#111317] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col -mt-6">
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={col2Top} alt="Catalog" fill sizes="30vw" className="object-cover object-top" />
          </div>
          <div className="relative w-full h-1/2 shrink-0">
            <Image src={col2Bottom} alt="Product view" fill sizes="30vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Full-Bleed Isometric Bento Grid (Campuna #4 / United Mercy #4)          */
/* -------------------------------------------------------------------------- */
function IsometricBentoStage({ shots }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-[132%] h-[145%] transform -rotate-[24deg]">
        {/* Col 1 */}
        <div className="flex flex-col gap-3 -mt-12">
          <TallPage srcTop={shots[0]} srcBottom={shots[1]} />
          <TallPage srcTop={shots[4]} srcBottom={shots[2]} />
        </div>
        {/* Col 2 */}
        <div className="flex flex-col gap-3 mt-8">
          <TallPage srcTop={shots[2]} srcBottom={shots[3]} />
          <TallPage srcTop={shots[5]} srcBottom={shots[6]} />
        </div>
        {/* Col 3 */}
        <div className="flex flex-col gap-3 -mt-6">
          <TallPage srcTop={shots[1]} srcBottom={shots[4]} />
          <TallPage srcTop={shots[3]} srcBottom={shots[0]} />
        </div>
      </div>
    </div>
  );
}

function TallPage({ srcTop, srcBottom }) {
  return (
    <div className="w-full aspect-[3/4] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col">
      <div className="relative w-full h-1/2 shrink-0">
        <Image src={srcTop} alt="Page section" fill sizes="25vw" className="object-cover object-top" />
      </div>
      <div className="relative w-full h-1/2 shrink-0">
        <Image src={srcBottom} alt="Page section" fill sizes="25vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Invented Style: Dual Perspective POS & Inventory Stage                  */
/* -------------------------------------------------------------------------- */
function DualPerspectiveStage({ title, subtitle, primarySrc, secondarySrc }) {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 sm:p-7 overflow-hidden">
      <div className="relative z-20 max-w-md">
        <div className="text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#FDFDFD] leading-none">
          {title}
        </div>
        <div className="text-xs sm:text-sm text-neutral-300 mt-1.5">
          {subtitle}
        </div>
      </div>

      <div className="relative flex-1 w-full mt-4">
        {/* Back Laptop */}
        <div className="absolute right-0 top-2 w-[72%] h-[78%] rounded-lg border-[4px] border-[#16181D] bg-[#050505] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden">
          <Image src={secondarySrc} alt="Inventory" fill sizes="35vw" className="object-cover object-top" />
        </div>

        {/* Front Overlapping Laptop */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute left-0 bottom-0 z-20 w-[76%] h-[80%] rounded-lg border-[5px] border-[#111317] bg-[#050505] shadow-[0_28px_70px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          <Image src={primarySrc} alt={title} fill sizes="38vw" className="object-cover object-top" />
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Invented Style: Stepped 3-Surface Cascade Stage                         */
/* -------------------------------------------------------------------------- */
function CascadeStage({ leftSrc, centerSrc, rightSrc }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-5 overflow-hidden">
      {/* Left Card */}
      <div className="absolute left-3 sm:left-5 top-8 w-[46%] h-[72%] rounded-xl border-[5px] border-[#15171C] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden">
        <Image src={leftSrc} alt="Catalog" fill sizes="25vw" className="object-cover object-top" />
      </div>

      {/* Center Elevated Card */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative z-20 w-[56%] h-[82%] rounded-xl border-[6px] border-[#111317] bg-white shadow-[0_30px_70px_rgba(0,0,0,0.95)] overflow-hidden"
      >
        <Image src={centerSrc} alt="Inventory control" fill sizes="32vw" className="object-cover object-top" />
      </motion.div>

      {/* Right Mobile Card */}
      <div className="absolute right-3 sm:right-5 bottom-6 z-30 w-[24%] min-w-[78px] h-[68%] rounded-[18px] border-[4px] border-[#181A20] bg-white shadow-[0_24px_55px_rgba(0,0,0,0.95)] overflow-hidden">
        <Image src={rightSrc} alt="Mobile view" fill sizes="16vw" className="object-cover object-top" />
      </div>
    </div>
  );
}
