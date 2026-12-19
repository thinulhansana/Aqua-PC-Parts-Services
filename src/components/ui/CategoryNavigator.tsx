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
    gradient: "from-aqua-cyan/20 to-aqua-emerald/10",
    border: "border-aqua-cyan/30",
    iconColor: "text-aqua-cyan",
  },
  {
    id: "vga-cards",
    name: "Graphics Cards",
    desc: "NVIDIA RTX 20/30/40, GTX Series & AMD Radeon RX",
    count: `${SECTION_ITEM_COUNTS["vga-cards"]} Models`,
    icon: "sports_esports",
    gradient: "from-aqua-emerald/20 to-aqua-emerald/10",
    border: "border-aqua-emerald/30",
    iconColor: "text-aqua-emerald",
  },
  {
    id: "motherboards",
    name: "Motherboards",
    desc: "Intel G41–Z790 & AMD A320/B450/B550/B650/B850",
    count: `${SECTION_ITEM_COUNTS.motherboards} Boards`,
    icon: "developer_board",
    gradient: "from-aqua-amber/20 to-aqua-coral/10",
    border: "border-aqua-amber/30",
    iconColor: "text-aqua-amber",
  },
  {
    id: "storage",
    name: "SSD & HDD Storage",
    desc: "High-speed M.2 NVMe, SATA SSDs & Desktop/Laptop HDDs",
    count: `${SECTION_ITEM_COUNTS.storage} Drives`,
    icon: "storage",
    gradient: "from-aqua-cyan/20 to-aqua-emerald/10",
    border: "border-aqua-cyan/30",
    iconColor: "text-aqua-cyan",
  },
  {
    id: "monitors",
    name: "Monitors & Displays",
    desc: "Frameless FHD IPS, LED & LCD Grade-A Panels",
    count: `${SECTION_ITEM_COUNTS.monitors} Screens`,
    icon: "monitor",
    gradient: "from-aqua-emerald/20 to-aqua-emerald/10",
    border: "border-aqua-emerald/30",
    iconColor: "text-aqua-emerald",
  },
  {
    id: "cables",
    name: "Cables & Accessories",
    desc: "VGA/SATA/Power Cables, LCD Adapters & DVD Writers",
    count: `${SECTION_ITEM_COUNTS.cables} Items`,
    icon: "cable",
    gradient: "from-aqua-amber/20 to-aqua-coral/10",
    border: "border-aqua-amber/30",
    iconColor: "text-aqua-amber",
  },
  {
    id: "ram",
    name: "RAM Memory",
    desc: "DDR2, DDR3 & DDR4 Desktop & Laptop Modules",
    count: `${SECTION_ITEM_COUNTS.ram} Options`,
    icon: "dns",
    gradient: "from-aqua-coral/20 to-aqua-amber/10",
    border: "border-aqua-coral/30",
    iconColor: "text-aqua-coral",
  },
  {
    id: "power-supply",
    name: "Power Supplies",
    desc: "450W to 850W Branded Continuous Power Units",
    count: `${SECTION_ITEM_COUNTS["power-supply"]} Units`,
    icon: "bolt",
    gradient: "from-aqua-amber/20 to-aqua-coral/10",
    border: "border-aqua-amber/30",
    iconColor: "text-aqua-amber",
  },
  {
    id: "peripherals",
    name: "Peripherals & Audio",
    desc: "Brand New Mice, Keyboards, Combos, Webcams, Mics & Sound Cards",
    count: `${SECTION_ITEM_COUNTS.peripherals} Items`,
    icon: "devices",
    gradient: "from-aqua-emerald/20 to-aqua-emerald/10",
    border: "border-aqua-emerald/30",
    iconColor: "text-aqua-emerald",
  },
  {
    id: "cooling",
    name: "CPU Cooling Fans",
    desc: "Intel Socket & AMD AM4 Copper & Stock Coolers",
    count: `${SECTION_ITEM_COUNTS.cooling} Models`,
    icon: "mode_fan",
    gradient: "from-aqua-cyan/20 to-aqua-emerald/10",
    border: "border-aqua-cyan/30",
    iconColor: "text-aqua-cyan",
  },
];

export default function CategoryNavigator() {
  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-aqua-abyss border-t border-aqua-border">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[var(--space-10)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[var(--space-4)]">
          <motion.div variants={fadeUpVariants} custom={0}>
            <span className="font-mono text-[var(--text-xs)] text-aqua-amber uppercase tracking-widest block mb-1">
              // HARDWARE INVENTORY
            </span>
            <h2 className="font-syne text-[clamp(1.75rem,3.1vw,2.55rem)] text-aqua-text font-bold tracking-[-0.025em] leading-[1.12]">
              Explore Components by Category
            </h2>
          </motion.div>
          <motion.div variants={fadeUpVariants} custom={1}>
            <a
              href={AQUA_PC_PARTS_URL}
              className="inline-flex items-center gap-[var(--space-2)] text-aqua-cyan hover:text-aqua-cyan-strong font-syne text-[var(--text-lg)] transition-colors group"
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
                className="rounded-2xl bg-aqua-surface hover:bg-aqua-surface-hover border border-aqua-border hover:border-aqua-cyan/40 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 ease-[var(--ease-premium)] card-glow h-full"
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
                        <span className="font-mono text-[10px] text-aqua-text-dim/70">
                          0{i + 1}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-aqua-deep text-aqua-text-muted font-mono text-[11px] border border-aqua-border">
                          {cat.count}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-syne text-[var(--text-lg)] text-aqua-text group-hover:text-aqua-cyan transition-colors duration-300">
                        {cat.name}
                      </h3>
                      <p className="text-[var(--text-sm)] text-aqua-text-muted mt-1">{cat.desc}</p>
                    </div>
                  </div>
                  <div className="pt-[var(--space-4)] mt-[var(--space-4)] border-t border-aqua-border/10 flex items-center justify-between text-[var(--text-sm)] font-syne font-semibold text-aqua-cyan">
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