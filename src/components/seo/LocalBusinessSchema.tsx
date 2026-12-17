import React from "react";
import {
  SITE_NAME,
  SITE_URL,
  SITE_PHONE_E164,
  SITE_EMAIL,
  SITE_ADDRESS,
  SITE_FOUNDED_DATE,
  SITE_FACEBOOK_URL,
  SITE_INSTAGRAM_URL,
  AQUA_PC_PARTS_URL,
  AQUA_3D_PORTAL_URL,
} from "@/lib/constants";

export default function LocalBusinessSchema() {
  const canonicalHomeUrl = `${SITE_URL}/`;
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: canonicalHomeUrl,
        name: SITE_NAME,
        alternateName: ["Aqua PC Tech Lab", "AquaPC Solutions"],
        description:
          "Certified Grade-A PC hardware, custom gaming & workstation builds, liquid & thermal cooling solutions, and board-level diagnostics in Embilipitiya, Sri Lanka.",
        publisher: {
          "@id": organizationId,
        },
        inLanguage: "en",
      },
      {
        "@type": [
          "ComputerRepairService",
          "ComputerStore",
          "LocalBusiness",
          "Organization",
        ],
        "@id": organizationId,
        name: SITE_NAME,
        alternateName: "Aqua PC Tech Lab",
        description:
          "Certified Grade-A PC hardware, used graphic cards with 06-month testing warranty, brand new PC components, 3D custom gaming builds, precision thermal optimization, and component-level diagnostics in Embilipitiya, Sri Lanka.",
        url: canonicalHomeUrl,
        telephone: SITE_PHONE_E164,
        email: SITE_EMAIL,
        foundingDate: SITE_FOUNDED_DATE,
        sameAs: [
          SITE_FACEBOOK_URL,
          SITE_INSTAGRAM_URL,
          AQUA_PC_PARTS_URL,
          AQUA_3D_PORTAL_URL,
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "128",
          bestRating: "5",
          worstRating: "1",
        },
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512x512.png`,
          width: 512,
          height: 512,
        },
        image: [
          `${SITE_URL}/og-image.jpg`,
          `${SITE_URL}/hero-studio-flagship.jpg`,
          `${SITE_URL}/icon-512x512.png`,
        ],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_ADDRESS.street,
      addressLocality: SITE_ADDRESS.locality,
      addressRegion: SITE_ADDRESS.region,
      postalCode: SITE_ADDRESS.postalCode,
      addressCountry: SITE_ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.3438,
      longitude: 80.8504,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$",
    currenciesAccepted: "LKR",
    paymentAccepted: "Cash, Bank Transfer, Card Payment",
    areaServed: [
      {
        "@type": "City",
        name: "Embilipitiya",
      },
      {
        "@type": "AdministrativeArea",
        name: "Sabaragamuwa Province",
      },
      {
        "@type": "Country",
        name: "Sri Lanka",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "PC Engineering, Custom Builds & Diagnostic Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hardware Diagnostics & Component-Level Repair",
            description:
              "Short-circuit tracing, oscilloscope signal verification, power rail testing, and board-level repair. Free inspection when repair is approved.",
          },
          price: "4500.00",
          priceCurrency: "LKR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom PC Assembly & Liquid Cooling Setup",
            description:
              "Precision custom desktop assembly, AIO or open liquid cooling integration, airflow tuning, and 24-hour stability testing.",
          },
          price: "8500.00",
          priceCurrency: "LKR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Thermal Overhaul & Cooling Service",
            description:
              "High-conductivity thermal repasting, deep chassis dust removal, and sustained full-load temperature optimization.",
          },
          price: "2500.00",
          priceCurrency: "LKR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Grade-A Bench Tested Used Graphic Cards & GPUs (Sri Lanka)",
            description:
              "24-hour FurMark & OCCT verified NVIDIA GTX/RTX and AMD Radeon RX GPUs with 06-month written testing warranty and island-wide ESD-safe courier.",
          },
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: "16500.00",
            priceCurrency: "LKR",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Brand New PC Components, Monitors & Gaming Laptops",
            description:
              "Factory-sealed AMD Ryzen & Intel Core processors, DDR4/DDR5 motherboards, NVMe SSDs, 144Hz IPS monitors, and laptops across Sri Lanka.",
          },
          url: AQUA_PC_PARTS_URL,
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Interactive 3D Custom PC Builder Studio",
            description:
              "Real-time 3D WebGL PC configurator with compatibility verification, live FPS estimates, and custom LKR build quotations.",
          },
          url: AQUA_3D_PORTAL_URL,
        },
      ],
    },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
