import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

import LayoutChrome from "@/components/LayoutChrome";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata = {
  metadataBase: new URL("https://Jawumitech.com"),
  title: {
    default: "Productized Engineering, SaaS, CRM & ERP Systems | Jawumitech",
    template: "%s | Jawumitech",
  },
  description:
    "We engineer revenue-critical web platforms, marketplaces, SaaS MVPs, mobile apps, custom CRMs, ERPs, and dedicated engineering pods for growth-stage companies worldwide.",
  keywords: [
    "custom CRM development",
    "custom ERP development",
    "SaaS MVP engineering",
    "e-commerce web development",
    "marketplace development agency",
    "dedicated engineering pods",
    "mobile app development",
    "brand identity and UI UX design",
  ],
  authors: [{ name: "Jawumitech" }],
  creator: "Jawumitech",
  publisher: "Jawumitech",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://Jawumitech.com",
    siteName: "Jawumitech",
    title: "Productized Design, SaaS, CRM, ERP & E-Commerce | Jawumitech",
    description:
      "We design and engineer revenue-critical web platforms, marketplaces, SaaS MVPs (4–8 wks), custom CRMs/ERPs (4–10 wks), and dedicated engineering pods.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Jawumitech - Productized Design & Engineering Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Productized Design, SaaS, CRM, ERP & E-Commerce | Jawumitech",
    description:
      "High-velocity web platforms, e-commerce ($1K–$50K), SaaS MVPs (4–8 wks), custom CRM/ERP (4–10 wks), and dedicated engineering pods.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://Jawumitech.com",
  },
  category: "technology",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="c0876b0e7a2b01c2" />

        {/* Preload Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="48x48"
          href="/favicon-48x48.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href="/android-chrome-192x192.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="512x512"
          href="/android-chrome-512x512.png"
        />

        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />

        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#bff747" />
        <meta name="msapplication-TileColor" content="#bff747" />

        {/* Structured Data for Jawumitech */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "ProfessionalService"],
              name: "Jawumitech",
              description:
                "Productized engineering partner building high-converting web platforms, marketplaces, SaaS MVPs, mobile apps, custom CRMs, ERPs, and dedicated engineering pods.",
              url: "https://Jawumitech.com",
              logo: "https://Jawumitech.com/logo.png",
              founder: {
                "@type": "Person",
                name: "Jawad Haider",
                jobTitle: "Founder & CEO",
                url: "https://Jawumitech.com/about",
              },
              email: "jawumitech@gmail.com",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+92-329-1927168",
                email: "jawumitech@gmail.com",
                contactType: "sales",
                areaServed: ["AE", "US", "GB", "Worldwide"],
                availableLanguage: ["en", "ur"],
              },
              knowsAbout: [
                "Web Platforms & Marketplaces",
                "SaaS MVP Engineering",
                "Mobile App Development",
                "Custom CRM & ERP Systems",
                "Dedicated Engineering Pods",
                "Brand Identity & UI/UX Design Systems",
              ],
              serviceType: [
                "Web Platforms, Marketplaces & E-Commerce",
                "SaaS MVPs & Mobile Applications",
                "Custom CRM, ERP & Operations Systems",
                "Dedicated Engineering Pods",
                "Brand Identity & UI/UX Design Systems",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${ibmPlexMono.variable} font-sans antialiased bg-[#050505] text-[#FDFDFD] selection:bg-[#bff747] selection:text-[#050505]`}
        suppressHydrationWarning
      >
        <LayoutChrome>{children}</LayoutChrome>
      </body>
    </html>
  );
}
