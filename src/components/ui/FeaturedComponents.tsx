"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SpotlightCard, fadeUpVariants, fadeInVariants, EASE_PREMIUM } from "@/components/ui/MotionPrimitives";
import { AQUA_PC_PARTS_URL } from "@/lib/constants";
import { WHATSAPP_LINK, buildWhatsAppUrl, TOTAL_SHOP_ITEMS } from "@/lib/shopData";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const FEATURED_HIGHLIGHTS = [
  {
    id: "amd-r7-5700x",
    name: "AMD Ryzen 7 5700X",
    category: "Processor",
    platform: "Socket AM4 · 8 Cores / 16 Threads",
    badge: "Enthusiast Pick",
    badgeType: "hot",
    specs: [
      { label: "Base/Boost", value: "3.4 / 4.6 GHz" },
      { label: "Cores/Threads", value: "8C / 16T" },
      { label: "L3 Cache", value: "32MB" },
      { label: "TDP Rating", value: "65W Efficient" },
    ],
    inquiryText:
      "Hi Aqua PC Solutions, I am interested in the AMD Ryzen 7 5700X processor. Could you please share the current price and availability?",
  },
  {
    id: "rtx-3060-12g",
    name: "NVIDIA GeForce RTX 3060 12GB",
    category: "Graphics Card",
    platform: "12GB GDDR6 · Ray Tracing & DLSS",
    badge: "Best Seller",
    badgeType: "popular",
    specs: [
      { label: "vRAM", value: "12GB GDDR6" },
      { label: "Memory Bus", value: "192-bit" },
      { label: "Output", value: "HDMI 2.1 + 3x DP" },
      { label: "Gaming Tier", value: "1080p / 1440p Ultra" },
    ],
    inquiryText:
      "Hi Aqua PC Solutions, I am interested in the NVIDIA RTX 3060 12GB graphics card. Please provide the price and warranty details.",
  },
  {
    id: "asus-b550-gaming",
    name: "AMD B550 Gaming Motherboard",
    category: "Motherboard",
    platform: "AM4 Socket · PCIe 4.0 Ready · Dual M.2",
    badge: "Grade-A Tested",
    badgeType: "certified",
    specs: [
      { label: "Chipset", value: "AMD B550" },
      { label: "Memory Support", value: "4x DDR4 Up to 4400MHz" },
      { label: "Storage", value: "PCIe 4.0 M.2 + SATA3" },
      { label: "Form Factor", value: "ATX / Micro-ATX" },
    ],
    inquiryText:
      "Hi Aqua PC Solutions, I would like to inquire about the AMD B550 Gaming Motherboard. Is it in stock and what is the price?",
  },
  {
    id: "nvme-m2-512gb",
    name: "512GB High-Speed M.2 NVMe SSD",
    category: "Storage",
    platform: "PCIe Gen3/Gen4 x4 · 3D NAND Flash",
    badge: "Speed Upgrade",
    badgeType: "speed",
    specs: [
      { label: "Capacity", value: "512 GB" },
      { label: "Form Factor", value: "M.2 2280" },
      { label: "Interface", value: "NVMe PCIe" },
      { label: "Health Check", value: "100% SMART Verified" },
    ],
    inquiryText:
      "Hi Aqua PC Solutions, could you let me know the price and brands available for the 512GB M.2 NVMe SSD?",
  },
  {
    id: "intel-i7-9700",
    name: "Intel Core i7-9700",
    category: "Processor",
    platform: "LGA1151 · 8 Cores / 8 Threads · Up to 4.70 GHz",
    badge: "Intel Power Pick",
    badgeType: "popular",
    specs: [
      { label: "Base/Boost", value: "3.00 / 4.70 GHz" },
      { label: "Cores/Threads", value: "8C / 8T" },
      { label: "Cache", value: "12MB Intel Smart" },
      { label: "Socket", value: "LGA1151 (9th Gen)" },
    ],
    inquiryText:
      "Hi Aqua PC Solutions, I want to inquire about the Intel Core i7-9700 (9th Gen) processor. What is the current price?",
  },
  {
    id: "rx-6600-8gb",
    name: "AMD Radeon RX 6600 8GB",
    category: "Graphics Card",
    platform: "8GB GDDR6 · RDNA 2 Architecture",
    badge: "High FPS Value",
    badgeType: "hot",
    specs: [
      { label: "vRAM", value: "8GB GDDR6" },
      { label: "Resolution", value: "1080p High FPS" },
      { label: "Features", value: "FSR 3.0 & Direct X12" },
      { label: "Efficiency", value: "Low Power 132W" },
    ],
    inquiryText:
      "Hi Aqua PC Solutions, please share details and price for the AMD Radeon RX 6600 8GB graphic card.",
  },
];

const BADGE_STYLES = {
  hot: "bg-[var(--color-coral)]/15 text-[var(--color-coral)]",
  popular: "bg-[var(--color-emerald)]/15 text-[var(--color-emerald)]",
  certified: "bg-[var(--color-cyan)]/15 text-[var(--color-cyan)]",
  speed: "bg-[var(--color-amber)]/15 text-[var(--color-amber)]",
};

export default function FeaturedComponents() {
  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-[var(--color-deep)] border-t border-[var(--color-border)]">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[var(--space-10)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[var(--space-4)]">
          <motion.div variants={fadeUpVariants} custom={0}>
            <span className="font-mono text-[var(--text-xs)] text-[var(--color-cyan)] uppercase tracking-widest block mb-1">
              // POPULAR SILICON &amp; HARDWARE
            </span>
            <h2 className="font-syne text-[clamp(1.75rem,3.1vw,2.55rem)] text-[var(--color-text)] font-bold tracking-[-0.025em] leading-[1.12]">
              Featured In-Demand Components
            </h2>
            <p className="text-[var(--text-lg)] text-[var(--color-text-muted)] max-w-xl mt-1">
              All components are Grade-A verified with clean contacts, stable voltage margins, and instant WhatsApp inquiry.
            </p>
          </motion.div>
          <motion.div variants={fadeInVariants} custom={1}>
            <a
              href={AQUA_PC_PARTS_URL}
              className="px-[var(--space-5)] py-[var(--space-3)] rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text)] font-syne text-[var(--text-lg)] font-semibold border border-[var(--color-border)]/30 transition-all flex items-center gap-2 self-start md:self-auto hover:border-[var(--color-cyan)]/40 hover:-translate-y-0.5"
            >
              <span>View All {TOTAL_SHOP_ITEMS} Products</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </motion.div>
        </div>

        {/* Product Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--space-4)]">
          {FEATURED_HIGHLIGHTS.map((item, i) => (
            <motion.div key={item.id} variants={fadeUpVariants} custom={i}>
              <SpotlightCard
                glowColor={`rgba(${item.badgeType === "hot" ? "255, 107, 74" : item.badgeType === "popular" ? "0, 230, 118" : item.badgeType === "certified" ? "0, 212, 255" : "255, 179, 0"}, 0.14)`}
                className="sheen-hover rounded-2xl bg-[var(--color-surface)] p-[var(--space-6)] flex flex-col justify-between border border-[var(--color-border)]/15 hover:border-[var(--color-cyan)]/40 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-xl)] transition-all duration-300 ease-[var(--ease-premium)] card-glow hover:-translate-y-1.5 h-full"
              >
                {/* Top shimmer line on hover */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-cyan)]/0 to-transparent group-hover:via-[var(--color-cyan)]/60 transition-all duration-500" />

                <div className="flex flex-col gap-[var(--space-3)] relative z-10">
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-[var(--color-cyan)]/10 text-[var(--color-cyan)] font-mono text-[11px] uppercase font-semibold border border-[var(--color-cyan)]/20">
                      {item.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold ${BADGE_STYLES[item.badgeType as keyof typeof BADGE_STYLES]}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-syne text-[var(--text-xl)] text-[var(--color-text)] group-hover:text-[var(--color-cyan)] transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-mono text-[var(--text-xs)] text-[var(--color-text-dim)] mt-0.5">
                      {item.platform}
                    </p>
                  </div>

                  {/* Specs List */}
                  <div className="grid grid-cols-2 gap-2 mt-[var(--space-2)]">
                    {item.specs.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-2 rounded-lg bg-[var(--color-deep)]/80 border border-[var(--color-border)]/10 flex flex-col hover:border-[var(--color-cyan)]/25 transition-colors"
                      >
                        <span className="text-[10px] font-mono text-[var(--color-text-dim)] uppercase">
                          {spec.label}
                        </span>
                        <span className="text-[var(--text-sm)] font-mono text-[var(--color-text)] font-semibold truncate">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom WhatsApp Inquiry Flow */}
                <div className="mt-[var(--space-6)] pt-[var(--space-4)] border-t border-[var(--color-border)]/15 flex flex-col sm:flex-row items-center gap-2 relative z-10">
                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent(item.inquiryText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 py-2.5 px-[var(--space-4)] rounded-xl bg-[var(--color-wa)] hover:bg-[var(--color-wa-hover)] text-white font-syne text-[var(--text-sm)] font-bold flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Check Price on WhatsApp</span>
                  </a>
                  <a
                    href={AQUA_PC_PARTS_URL}
                    className="w-full sm:w-auto p-2.5 rounded-xl bg-[var(--color-deep)] hover:bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] flex items-center justify-center border border-[var(--color-border)]/20 transition-colors hover:border-[var(--color-cyan)]/30"
                    title="View in Aqua PC Parts"
                  >
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}