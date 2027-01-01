import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { fontBody, fontDisplay } from "./fonts";
import LoadingSpinner from "@/components/rebuild/ui/LoadingSpinner";
import WhatsAppButton from "@/components/rebuild/ui/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.toetripper.com"),
  title: {
    default: "Toe Tripper | Corporate Travel, MICE & Experiential Holidays",
    template: "%s | Toe Tripper",
  },
  description:
    "India's leading corporate travel management and MICE specialist, delivering curated experiential holidays, team retreats, and seamless business travel.",
  keywords: [
    "corporate travel",
    "MICE travel",
    "experiential holidays",
    "business travel India",
    "team retreats",
    "custom travel itineraries",
    "Toe Tripper",
    "incentive travel",
  ],
  // Vercel staging URL set to noindex as requested
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  icons: {
    icon: "/Brand Kit for Toe Tripper/Toe Tripper Logo Icon.png",
    apple: "/Brand Kit for Toe Tripper/Toe Tripper Logo Icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.toetripper.com",
    siteName: "Toe Tripper",
    title: "Toe Tripper | Corporate Travel, MICE & Experiential Holidays",
    description:
      "India's leading corporate travel management and MICE specialist, delivering curated experiential holidays and seamless corporate travel solutions.",
    images: [
      {
        url: "/images/og-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Toe Tripper Corporate Travel & Curated Holidays",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Toe Tripper | Corporate Travel, MICE & Experiential Holidays",
    description:
      "India's leading corporate travel management and MICE specialist, delivering curated experiential holidays and seamless corporate travel solutions.",
    images: ["/images/og-hero.jpg"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "Organization"],
      "@id": "https://www.toetripper.com/#organization",
      name: "Toe Tripper",
      legalName: "Toe Tripper Travel Agency",
      url: "https://www.toetripper.com",
      logo: "https://www.toetripper.com/Brand%20Kit%20for%20Toe%20Tripper/Toe%20Tripper%20Logo.png",
      image: "https://www.toetripper.com/images/og-hero.jpg",
      description:
        "India's leading corporate travel management and MICE specialist, delivering curated experiential holidays, team retreats, and seamless corporate travel solutions.",
      telephone: "+91-98866-89001",
      email: "nikita@toetripper.com",
      priceRange: "₹₹₹",
      currenciesAccepted: "INR, USD",
      paymentAccepted: "Bank Transfer, Credit Card, Corporate Billing",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1/3, Wellington Street, 1St Floor, R.No.6, Mehta House, Dhobitalao",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400002",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 18.9436,
        longitude: 72.8175,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "19:00",
        },
      ],
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "Global" },
      ],
      sameAs: [
        "https://www.instagram.com/toetripper",
        "https://www.linkedin.com/company/toetripper",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      data-redirect-timezone="1"
      dir="ltr"
      className={`${fontBody.variable} ${fontDisplay.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <LoadingSpinner />
        </Suspense>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
