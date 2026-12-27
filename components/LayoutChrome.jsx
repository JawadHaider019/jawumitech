"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import GlowingCursor from "@/components/GlowingCursor";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

export default function LayoutChrome({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return (
      <>
        {children}
        <GlowingCursor />
      </>
    );
  }

  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      {children}
      <GlowingCursor />
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}
