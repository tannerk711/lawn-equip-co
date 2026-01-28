import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyCallButton from "@/components/shared/StickyCallButton";
import { COMPANY } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lawnequipco.com"),
  title: {
    default: "Lawn Equipment Company | Boise's #1 Mower Dealer | Toro, Hustler, Walker & Echo",
    template: "%s | Lawn Equipment Company"
  },
  description: "Boise's trusted lawn equipment dealer since 2006. Shop zero turn mowers, walk behinds & handheld equipment from Toro, Hustler, Walker & Echo. Expert repair service. (208) 898-0539",
  keywords: ["lawn equipment", "boise", "mower dealer", "toro", "hustler", "walker", "echo", "lawn mower repair", "idaho"],
  authors: [{ name: "Lawn Equipment Company" }],
  creator: "Lawn Equipment Company",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Lawn Equipment Company",
    title: "Lawn Equipment Company | Boise's #1 Mower Dealer",
    description: "Boise's trusted lawn equipment dealer since 2006. Toro, Hustler, Walker & Echo. Expert repair service.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Lawn Equipment Company - Boise Idaho" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Lawn Equipment Company | Boise's #1 Mower Dealer",
    description: "Boise's trusted lawn equipment dealer since 2006. Toro, Hustler, Walker & Echo.",
    images: ["/images/og-image.jpg"]
  },
  robots: {
    index: true,
    follow: true
  },
  verification: {
    google: "OafGgVst6xABtWPwYdqYNnoxldmiLR7359GMsAIIYjc"
  }
};

// JSON-LD structured data for LocalBusiness
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.lawnequipco.com",
  name: COMPANY.name,
  description: "Boise's trusted lawn equipment dealer since 2006. Authorized dealer for Toro, Hustler, Walker & Echo. Sales, service, and parts.",
  url: "https://www.lawnequipco.com",
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.city,
    addressRegion: COMPANY.address.state,
    postalCode: COMPANY.address.zip,
    addressCountry: "US"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: COMPANY.coordinates.lat,
    longitude: COMPANY.coordinates.lng
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00"
    }
  ],
  sameAs: [
    COMPANY.social.facebook,
    COMPANY.social.instagram
  ],
  image: "https://www.lawnequipco.com/images/og-image.jpg",
  priceRange: "$$",
  areaServed: [
    { "@type": "City", name: "Boise", "@id": "https://www.wikidata.org/wiki/Q35776" },
    { "@type": "City", name: "Meridian" },
    { "@type": "City", name: "Nampa" },
    { "@type": "City", name: "Caldwell" },
    { "@type": "City", name: "Eagle" },
    { "@type": "City", name: "Kuna" },
    { "@type": "City", name: "Star" },
    { "@type": "City", name: "Garden City" }
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Lawn Equipment",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Zero Turn Mowers" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Walk Behind Mowers" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Handheld Equipment" } }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCallButton />
      </body>
    </html>
  );
}
