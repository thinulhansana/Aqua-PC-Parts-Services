"use client";

import React from "react";
import { motion } from "framer-motion";
import { TOTAL_SHOP_ITEMS, SECTION_ITEM_COUNTS } from "@/lib/shopData";

const TICKER_ITEMS = [
  { icon: "inventory_2", text: `${TOTAL_SHOP_ITEMS} Grade-A Components`, color: "text-[var(--color-cyan)]" },
  { icon: "sports_esports", text: "NVIDIA RTX 30/40 Series", color: "text-[var(--color-emerald)]" },
  { icon: "memory", text: "Intel & AMD Processors", color: "text-[var(--color-amber)]" },
  { icon: "storage", text: "High-Speed NVMe SSDs", color: "text-[var(--color-cyan)]" },
  { icon: "monitor", text: "Frameless FHD IPS Displays", color: "text-[var(--color-emerald)]" },
  { icon: "water_drop", text: "Custom Cooling & Tuning", color: "text-[var(--color-amber)]" },
  { icon: "verified_user", text: "06-Month Testing Warranty", color: "text-[var(--color-cyan)]" },
  { icon: "local_shipping", text: "Island-wide Safe Delivery", color: "text-[var(--color-emerald)]" },
];

export function ScrollTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="w-full overflow-hidden bg-[var(--color-deep)] border-y border-[var(--color-border)]/20 py-[var(--space-3)] relative group">
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-[var(--color-deep)] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-[var(--color-deep)] to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex gap-[var(--space-8)] pr-[var(--space-8)] animate-ticker group-hover:[animation-play-state:paused] whitespace-nowrap w-max"
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 font-mono text-[var(--text-xs)] text-[var(--color-text-muted)] tracking-wider shrink-0"
          >
            <span className={`material-symbols-outlined text-[16px] ${item.color}`}>
              {item.icon}
            </span>
            <span>{item.text}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}