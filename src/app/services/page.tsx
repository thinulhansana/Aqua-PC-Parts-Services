import ServicesPage from "@/components/pages/ServicesPage";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services & Diagnostics | Aqua PC Solutions",
  description:
    "Board-level PC diagnostics, custom gaming & workstation builds, liquid & thermal cooling optimization, BIOS tuning, and courier intake in Embilipitiya, Sri Lanka.",
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
