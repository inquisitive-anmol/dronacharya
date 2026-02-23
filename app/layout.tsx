import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Best Gym in Noida Sector 66 | Dronacharya The Gym",
  description: "Join Dronacharya Gym in Noida for fat loss, muscle gain & personal training programs. Book your free trial today.",
  keywords: ["Best gym in Noida", "Gym near me", "Personal trainer Noida", "Weight loss program Noida", "Fitness center Sector 66"],
  authors: [{ name: "Dronacharya The Gym" }],
  openGraph: {
    title: "Best Gym in Noida Sector 66 | Dronacharya The Gym",
    description: "Join Dronacharya Gym in Noida for fat loss, muscle gain & personal training programs. Book your free trial today.",
    type: "website",
    locale: "en_IN",
    siteName: "Dronacharya The Gym"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "name": "Dronacharya The Gym",
  "image": "https://dronacharyathegym.com/logo.png",
  "@id": "https://dronacharyathegym.com",
  "url": "https://dronacharyathegym.com",
  "telephone": "+919876543210",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sector 66",
    "addressLocality": "Noida",
    "postalCode": "201301",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 28.6139,
    "longitude": 77.2090
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "72"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "06:00",
    "closes": "22:00"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${manrope.variable} font-sans antialiased`}
      >
        {children}
        {/* Local SEO JSON-LD injection */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
