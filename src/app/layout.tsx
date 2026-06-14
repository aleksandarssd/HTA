import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1628",
};

export const metadata: Metadata = {
  title: "HTA Taxi Tunisia | Premium Airport Transfers & Private Driver in Sousse",
  description:
    "Book reliable airport transfers, private taxis & exclusive excursions in Tunisia. Professional chauffeur service from Sousse. Fixed prices, 24/7 availability. Serving Monastir, Tunis, Hammamet, Djerba & all Tunisia.",
  keywords:
    "taxi sousse, taxi tunisia, airport transfer tunisia, airport transfer sousse, tunisia private driver, taxi monastir airport, tunisia excursions, private transfer tunisia, tunisia chauffeur service, tunisia airport taxi, HTA taxi",
  authors: [{ name: "HTA Taxi Tunisia" }],
  creator: "HTA Taxi Tunisia",
  publisher: "HTA Taxi Tunisia",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hta-taxi-tunisia.com",
    siteName: "HTA Taxi Tunisia",
    title: "HTA Taxi Tunisia | Premium Airport Transfers & Private Driver",
    description:
      "Professional airport transfers, private chauffeur & excursions across Tunisia. 24/7 service, fixed prices, English/French/German/Arabic support.",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "HTA Taxi Tunisia - Premium Private Transfer Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HTA Taxi Tunisia | Premium Airport Transfers & Private Driver",
    description:
      "Professional airport transfers, private chauffeur & excursions across Tunisia. 24/7 service, fixed prices.",
    images: ["/hero-bg.jpg"],
  },
  alternates: {
    canonical: "https://hta-taxi-tunisia.com",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: "HTA Taxi Tunisia",
  description:
    "Premium airport transfers, private taxi service, and exclusive excursions across Tunisia. Professional drivers, fixed prices, 24/7 availability.",
  url: "https://hta-taxi-tunisia.com",
  telephone: "+21699400400",
  email: "contact@hta-taxi-tunisia.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sousse",
    addressLocality: "Sousse",
    addressCountry: "TN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.8256,
    longitude: 10.636,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "$$",
  currenciesAccepted: "TND, EUR, USD",
  paymentAccepted: "Cash, Credit Card",
  areaServed: [
    "Sousse",
    "Monastir",
    "Tunis",
    "Hammamet",
    "Djerba",
    "Kairouan",
    "Tunisia",
  ],
  availableLanguage: ["English", "French", "German", "Arabic"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Transfer & Excursion Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Airport Transfer Tunisia",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Private Taxi Tunisia",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tunisia Excursions",
        },
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "847",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I book a taxi in Tunisia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can book instantly via WhatsApp at +216 99 400 400, fill out our online booking form, or call us directly. We're available 24/7 and confirm bookings within minutes.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer airport transfers in Tunisia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we provide professional airport transfers from all major Tunisian airports including Monastir (MIR), Tunis-Carthage (TUN), Djerba (DJE), and Enfidha (NBE). We monitor your flight and wait if delayed.",
      },
    },
    {
      "@type": "Question",
      name: "Are your prices fixed with no hidden fees?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. All our prices are fixed and agreed upfront. No hidden charges, no meter running, no surprises. What you see is what you pay.",
      },
    },
    {
      "@type": "Question",
      name: "Can I book a taxi in Tunisia in advance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we strongly recommend advance booking. You can book days, weeks, or months ahead. Your driver will be confirmed immediately upon booking.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide excursions and day trips in Tunisia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! We offer guided excursions to the Sahara Desert, El Jem Amphitheater, Sidi Bou Said, Kairouan, Djerba, Tozeur, and all of Tunisia's most beautiful destinations.",
      },
    },
    {
      "@type": "Question",
      name: "What languages do your drivers speak?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our professional drivers speak English, French, German, and Arabic, ensuring comfortable communication for international travelers.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
