import type { Metadata } from "next";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";

const DEFAULT_DESCRIPTION =
  "Certified Grade-A PC components, custom gaming & workstation builds, liquid & thermal cooling solutions, and board-level diagnostics in Embilipitiya, Sri Lanka.";

export const BASE_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1376,
  height: 768,
  alt: `${SITE_NAME} - High Performance Custom PCs & Lab`,
  type: "image/jpeg",
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  robots?: Metadata["robots"];
}

/**
 * Builds complete Next.js page metadata without dropping parent OpenGraph/Twitter fields.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  robots,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [BASE_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: "@aquapcsolutions",
      creator: "@aquapcsolutions",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

export const DEFAULT_SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const DEFAULT_SITE_DESCRIPTION = DEFAULT_DESCRIPTION;

