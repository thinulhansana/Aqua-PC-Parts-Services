"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TiltSpotlightCard, fadeUpVariants, scaleInVariants, EASE_PREMIUM } from "@/components/ui/MotionPrimitives";
import { getAquaPcPartsUrl, AQUA_PC_PARTS_URL } from "@/lib/constants";
import { SECTION_ITEM_COUNTS, TOTAL_SHOP_ITEMS } from "@/lib/shopData";

const CATEGORIES = [
  {
    id: "processors",
    name: "Processors",
    desc: "Intel Core i3/i5/i7 & AMD Ryzen 3/5/7/9",
    count: `${SECTION_ITEM_COUNTS.processors} Models`,
    icon: "memory",
    gradient: "from-[var(--color-cyan)]/20 to-[var(--color-emerald)]/10",
    border: "border-[var(--color-cyan)]/30",
    iconColor: "text-[var(--color-cyan)]",
  },
  {
    id: "vga-cards",
    name: "Graphics Cards",
    desc: "NVIDIA RTX 20/30/40, GTX Series & AMD Radeon RX",
    count: `${SECTION_ITEM_COUNTS["vga-cards"]} Models`,
    icon: "sports_esports",
    gradient: "from-[var(--color-emerald)]/20 to-[var(--color-teal)]/10",
    border: "border-[var(--color-emerald)]/30",
    iconColor: "text-[var(--color-emerald)]",
  },
  {
    id: "motherboards",
    name: "Motherboards",
    desc: "Intel G41–Z790 & AMD A320/B450/B550/B650/B850",
    count: `${SECTION_ITEM_COUNTS.motherboards} Boards`,
    icon: "developer_board",
    gradient: "from-[var(--color-amber)]/20 to-[var(--color-coral)]/10",
    border: "border-[var(--color-amber)]/30",
    iconColor: "text-[var(--color-amber)]",
  },
  {
    id: "storage",
    name: "SSD & HDD Storage",
    desc: "High-speed M.2 NVMe, SATA SSDs & Desktop/Laptop HDDs",
    count: `${SECTION_ITEM_COUNTS.storage} Drives`,
    icon: "storage",
    gradient: "from-[var(--color-cyan)]/20 to-[var(--color-emerald)]/10",
    border: "border-[var(--color-cyan)]/30",
    iconColor: "text-[var(--color-cyan)]",
  },
  {
    id: "monitors",
    name: "Monitors & Displays",
    desc: "Frameless FHD IPS, LED & LCD Grade-A Panels",
    count: `${SECTION_ITEM_COUNTS.monitors} Screens`,
    icon: "monitor",
    gradient: "from-[var(--color-emerald)]/20 to-[var(--color-teal)]/10",
    border: "border-[var(--color-emerald)]/30",
    iconColor: "text-[var(--color-emerald)]",
  },
  {
    id: "cables",
    name: "Cables & Accessories",
    desc: "VGA/SATA/Power Cables, LCD Adapters & DVD Writers",
    count: `${SECTION_ITEM_COUNTS.cables} Items`,
    icon: "cable",
    gradient: "from-[var(--color-amber)]/20 to-[var(--color-coral)]/10",
    border: "border-[var(--color-amber)]/30",
    iconColor: "text-[var(--color-amber)]",
  },
  {
    id: "ram",
    name: "RAM Memory",
    desc: "DDR2, DDR3 & DDR4 Desktop & Laptop Modules",
    count: `${SECTION_ITEM_COUNTS.ram} Options`,
    icon: "dns",
    gradient: "from-[var(--color-coral)]/20 to-[var(--color-amber)]/10",
    border: "border-[var(--color-coral)]/30",
    iconColor: "text-[var(--color-coral)]",
  },
  {
    id: "power-supply",
    name: "Power Supplies",
    desc: "450W to 850W Branded Continuous Power Units",
    count: `${SECTION_ITEM_COUNTS["power-supply"]} Units`,
    icon: "bolt",
    gradient: "from-[var(--color-amber)]/20 to-[var(--color-coral)]/10",
    border: "border-[var(--color-amber)]/30",
    iconColor: "text-[var(--color-amber)]",
  },
  {
    id: "peripherals",
    name: "Peripherals & Audio",
    desc: "Brand New Mice, Keyboards, Combos, Webcams, Mics & Sound Cards",
    count: `${SECTION_ITEM_COUNTS.peripherals} Items`,
    icon: "devices",
    gradient: "from-[var(--color-emerald)]/20 to-[var(--color-teal)]/10",
    border: "border-[var(--color-emerald)]/30",
    iconColor: "text-[var(--color-emerald)]",
  },
  {
    id: "cooling",
    name: "CPU Cooling Fans",
    desc: "Intel Socket & AMD AM4 Copper & Stock Coolers",
    count: `${SECTION_ITEM_COUNTS.cooling} Models`,
    icon: "mode_fan",
    gradient: "from-[var(--color-cyan)]/20 to-[var(--color-emerald)]/10",
    border: "border-[var(--color-cyan)]/30",
    iconColor: "text-[var(--color-cyan)]",
  },
];

export default function CategoryNavigator() {
  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-[var(--color-abyss)] border-t border-[var(--color-border)]">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[var(--space-10)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[var(--space-4)]">
          <motion.div variants={fadeUpVariants} custom={0}>
            <span className="font-mono text-[var(--text-xs)] text-[var(--color-amber)] uppercase tracking-widest block mb-1">
              // HARDWARE INVENTORY
            </span>
            <h2 className="font-syne text-[clamp(1.75rem,3.1vw,2.55rem)] text-[var(--color-text)] font-bold tracking-[-0.025em] leading-[1.12]">
              Explore Components by Category
            </h2>
          </motion.div>
          <motion.div variants={fadeUpVariants} custom={1}>
            <a
              href={AQUA_PC_PARTS_URL}
              className="inline-flex items-center gap-[var(--space-2)] text-[var(--color-cyan)] hover:text-[var(--color-cyan-strong)] font-syne text-[var(--text-lg)] transition-colors group"
            >
              <span>View Full {TOTAL_SHOP_ITEMS}-Item Aqua PC Parts Catalog</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
          </motion.div>
        </div>

        {/* 10-Card Category Grid covering all shop sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[var(--space-4)]">
          {CATEGORIES.map((cat, i) => (
            <motion.div key={cat.id} variants={scaleInVariants} custom={i}>
              <TiltSpotlightCard
                sheen
                maxTilt={5}
                className="rounded-2xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-border)] hover:border-[var(--color-cyan)]/40 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 ease-[var(--ease-premium)] card-glow h-full"
              >
                <a
                  href={getAquaPcPartsUrl(cat.id)}
                  className="p-[var(--space-6)] flex flex-col justify-between h-full relative z-10"
                >
                  <div className="flex flex-col gap-[var(--space-3)]">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center ${cat.iconColor} border ${cat.border} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                      >
                        <span className="material-symbols-outlined text-[24px]">
                          {cat.icon}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-[var(--color-text-dim)]/70">
                          0{i + 1}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[var(--color-deep)] text-[var(--color-text-muted)] font-mono text-[11px] border border-[var(--color-border)]">
                          {cat.count}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-syne text-[var(--text-lg)] text-[var(--color-text)] group-hover:text-[var(--color-cyan)] transition-colors duration-300">
                        {cat.name}
                      </h3>
                      <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mt-1">{cat.desc}</p>
                    </div>
                  </div>
                  <div className="pt-[var(--space-4)] mt-[var(--space-4)] border-t border-[var(--color-border)]/10 flex items-center justify-between text-[var(--text-sm)] font-syne font-semibold text-[var(--color-cyan)]">
                    <span>Explore Items</span>
                    <span className="material-symbols-outlined text-[16px] group-hover:translate-x-2 transition-transform duration-300">
                      arrow_forward
                    </span>
                  </div>
                </a>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}