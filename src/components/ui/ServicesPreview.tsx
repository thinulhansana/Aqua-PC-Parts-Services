"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SpotlightCard, fadeUpVariants, EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

const SERVICES_PREVIEW = [
  {
    title: "Custom PC Builds",
    desc: "Bespoke desktop computers crafted for esports gaming, 4K video rendering, and engineering CAD workstations with balanced airflow.",
    icon: "desktop_windows",
    tag: "GAMING & WORKSTATIONS",
    link: "/services#srv-02",
    accent: "cyan",
  },
  {
    title: "Diagnostics & Repairs",
    desc: "Rapid triage for no-power, no-display, blue-screens, and overheating. Board-level diagnostics and component rework to rescue valuable parts.",
    icon: "build_circle",
    tag: "BOARD-LEVEL REPAIR",
    link: "/services#srv-01",
    accent: "emerald",
  },
  {
    title: "Thermal & Cooling Upgrades",
    desc: "AIO & liquid loop servicing, deep dust cleaning, Kryonaut-class thermal repasting, and hardware component upgrades.",
    icon: "water_drop",
    tag: "THERMAL OPTIMIZATION",
    link: "/services#srv-03",
    accent: "amber",
  },
];

const ACCENT_COLORS = {
  cyan: { bg: "rgba(0, 212, 255, 0.1)", border: "rgba(0, 212, 255, 0.2)", text: "var(--color-cyan)", hover: "rgba(0, 212, 255, 0.35)" },
  emerald: { bg: "rgba(0, 230, 118, 0.1)", border: "rgba(0, 230, 118, 0.2)", text: "var(--color-emerald)", hover: "rgba(0, 230, 118, 0.35)" },
  amber: { bg: "rgba(255, 179, 0, 0.1)", border: "rgba(255, 179, 0, 0.2)", text: "var(--color-amber)", hover: "rgba(255, 179, 0, 0.35)" },
};

export default function ServicesPreview() {
  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-[var(--color-abyss)] border-t border-[var(--color-border)]">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[var(--space-10)]">
        <motion.div
          variants={fadeUpVariants}
          custom={0}
          className="text-center max-w-2xl mx-auto flex flex-col gap-[var(--space-3)]"
        >
          <span className="font-mono text-[var(--text-xs)] text-[var(--color-emerald)] uppercase tracking-widest">
            // EXPERT LAB CAPABILITIES
          </span>
          <h2 className="font-syne text-[clamp(1.75rem,3.1vw,2.55rem)] text-[var(--color-text)] font-bold tracking-[-0.025em] leading-[1.12]">
            More than Parts. Complete Engineering Solutions.
          </h2>
          <p className="text-[var(--text-lg)] text-[var(--color-text-muted)]">
            From assembling showpiece rigs to performing micro-soldering on damaged traces, we handle every hardware challenge with laboratory care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-4)]">
          {SERVICES_PREVIEW.map((srv, i) => {
            const colors = ACCENT_COLORS[srv.accent as keyof typeof ACCENT_COLORS];
            return (
              <motion.div key={srv.title} variants={fadeUpVariants} custom={i}>
                <SpotlightCard
                  glowColor={colors.hover}
                  className="p-[var(--space-6)] rounded-2xl bg-[var(--color-surface)] flex flex-col justify-between border border-[var(--color-border)]/15 hover:border-[var(--color-cyan)]/40 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-xl)] hover:-translate-y-2 transition-all duration-300 ease-[var(--ease-premium)] card-glow h-full"
                >
                  <div className="flex flex-col gap-[var(--space-4)] relative z-10">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center ${colors.text} border ${colors.border} group-hover:scale-110 group-hover:bg-[${colors.hover}] transition-all duration-300`}
                      >
                        <span className="material-symbols-outlined text-[24px]">{srv.icon}</span>
                      </div>
                      <span className="font-mono text-[10px] text-[var(--color-cyan)] uppercase font-bold tracking-wider">
                        {srv.tag}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-syne text-[var(--text-xl)] text-[var(--color-text)] mb-2 group-hover:text-[var(--color-cyan)] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-[var(--text-lg)] text-[var(--color-text-muted)] leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-[var(--space-6)] mt-[var(--space-4)] border-t border-[var(--color-border)]/10 relative z-10">
                    <Link
                      href={srv.link}
                      className="inline-flex items-center gap-1.5 text-[var(--color-cyan)] hover:text-[var(--color-cyan-strong)] font-syne text-[var(--text-lg)] font-semibold transition-colors group/link"
                    >
                      <span>Learn More</span>
                      <span className="material-symbols-outlined text-[16px] group-hover/link:translate-x-2 transition-transform duration-300">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}