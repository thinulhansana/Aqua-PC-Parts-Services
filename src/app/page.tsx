import HomePage from "@/components/pages/HomePage";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aqua PC Solutions | Custom Gaming Rigs, PC Parts & Repairs in Sri Lanka",
  description:
    "Explore certified Grade-A PC hardware, custom liquid-cooled gaming rigs, and micro-precision diagnostic & repair services in Sri Lanka by Aqua PC Solutions.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
