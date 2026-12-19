"use client";

import React from "react";
import Hero from "@/components/ui/Hero";
import CategoryNavigator from "@/components/ui/CategoryNavigator";
import FeaturedComponents from "@/components/ui/FeaturedComponents";
import RigBlueprints from "@/components/ui/RigBlueprints";
import ServicesPreview from "@/components/ui/ServicesPreview";
import FounderSpotlight from "@/components/ui/FounderSpotlight";
import CTABanner from "@/components/ui/CTABanner";
import { ScrollTicker } from "@/components/ui/ScrollTicker";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── Scroll Ticker ── */}
      <ScrollTicker />

      {/* ── 2. Quick Shop Categories Navigator ── */}
      <CategoryNavigator />

      {/* ── 3. Featured Hardware Spotlight ── */}
      <FeaturedComponents />

      {/* ── 4. Interactive Rig Blueprints Configurator ── */}
      <RigBlueprints />

      {/* ── 5. Services & Repair Triage ── */}
      <ServicesPreview />

      {/* ── 6. Meet the Founder & Authenticity Spotlight ── */}
      <FounderSpotlight />

      {/* ── 7. Bottom Call to Action Banner ── */}
      <CTABanner />
    </div>
  );
}