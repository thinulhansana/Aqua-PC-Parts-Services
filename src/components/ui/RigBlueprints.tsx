"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { TiltSpotlightCard, CircularGauge, fadeUpVariants, fadeInVariants, scaleInVariants, EASE_PREMIUM, MagneticWrap } from "@/components/ui/MotionPrimitives";
import { AQUA_PC_PARTS_URL } from "@/lib/constants";
import { WHATSAPP_LINK, buildWhatsAppUrl } from "@/lib/shopData";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const RIG_BLUEPRINTS = [
  {
    id: "esports",
    label: "Esports Velocity",
    tag: "1080P COMPETITIVE",
    title: "High-FPS Competitive Gaming Architecture",
    summary:
      "Tuned for Valorant, CS2, Warzone, and Apex with ultra-low frametime variance, fast NVMe OS boot, and cool sustained boost clocks.",
    gauges: [
      { value: 86, label: "FPS Velocity", display: "240+" },
      { value: 84, label: "Thermal Margin", display: "56°C" },
      { value: 96, label: "Rail Stability", display: "96%" },
    ],
    specs: [
      { icon: "memory", label: "Processor", value: "AMD Ryzen 5 5600 / Intel i5-9400F" },
      { icon: "sports_esports", label: "Graphics", value: "AMD Radeon RX 6600 8GB" },
      { icon: "dns", label: "Memory", value: "16GB DDR4 Dual-Channel" },
      { icon: "storage", label: "Storage", value: "512GB High-Speed M.2 NVMe" },
    ],
    whatsappText:
      "Hi Aqua PC Solutions, I'd like a quotation for the Esports Velocity (1080p Competitive) custom PC build.",
  },
  {
    id: "creator",
    label: "Creator Pro",
    tag: "1440P WORKSTATION",
    title: "2K Gaming, Rendering & Streaming Powerhouse",
    summary:
      "Balanced multi-core compute and 12GB VRAM headroom built for DaVinci Resolve, Blender CUDA acceleration, and 1440p Ultra gaming.",
    gauges: [
      { value: 92, label: "Render Speed", display: "1440p" },
      { value: 89, label: "Thermal Margin", display: "54°C" },
      { value: 98, label: "Rail Stability", display: "98%" },
    ],
    specs: [
      { icon: "memory", label: "Processor", value: "AMD Ryzen 7 5700X (8C / 16T)" },
      { icon: "sports_esports", label: "Graphics", value: "NVIDIA RTX 3060 12GB GDDR6" },
      { icon: "dns", label: "Memory", value: "32GB DDR4 Memory Configuration" },
      { icon: "mode_fan", label: "Cooling", value: "High-Airflow Dual Tower Thermal" },
    ],
    whatsappText:
      "Hi Aqua PC Solutions, I'd like a quotation for the Creator Pro (Ryzen 7 + RTX 3060 12GB) custom PC build.",
  },
  {
    id: "hydro",
    label: "Hydro Flagship",
    tag: "4K LIQUID LAB",
    title: "Zero-Compromise Custom Loop Enthusiast Rig",
    summary:
      "Precision liquid & AIO cooling architecture, Kryonaut thermal tuning, clean cable management, and 24-hour stability burn-in validation.",
    gauges: [
      { value: 99, label: "Peak Class", display: "4K" },
      { value: 95, label: "Thermal Margin", display: "49°C" },
      { value: 99, label: "Clock Sustain", display: "99.8%" },
    ],
    specs: [
      { icon: "memory", label: "Processor", value: "AMD Ryzen 9 5900X / Custom Flagship" },
      { icon: "sports_esports", label: "Graphics", value: "NVIDIA RTX 4070 Ti 12GB / 40 Series" },
      { icon: "water_drop", label: "Cooling", value: "Custom Liquid / AIO Loop Tuning" },
      { icon: "verified_user", label: "Validation", value: "24h Burn-In + 06 Mo. Warranty" },
    ],
    whatsappText:
      "Hi Aqua PC Solutions, I'd like to discuss a Hydro Flagship custom liquid-cooled PC build.",
  },
] as const;

export default function RigBlueprints() {
  const [blueprintId, setBlueprintId] = useState<(typeof RIG_BLUEPRINTS)[number]["id"]>("creator");
  const activeBlueprint = RIG_BLUEPRINTS.find((b) => b.id === blueprintId) ?? RIG_BLUEPRINTS[1];

  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-[var(--color-abyss)] border-t border-[var(--color-border)]">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-[var(--space-10)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[var(--space-4)]">
          <motion.div variants={fadeUpVariants} custom={0}>
            <span className="font-mono text-[var(--text-xs)] text-[var(--color-cyan)] uppercase tracking-widest block mb-1">
              // INTERACTIVE BUILD ARCHITECT
            </span>
            <h2 className="font-syne text-[clamp(1.75rem,3.1vw,2.55rem)] text-[var(--color-text)] font-bold tracking-[-0.025em] leading-[1.12]">
              Custom Rig Tier Blueprints
            </h2>
            <p className="text-[var(--text-lg)] text-[var(--color-text-muted)] max-w-xl mt-1">
              Preview balanced gaming and creator builds tuned in our Embilipitiya lab—complete with thermal headroom, benchmark validation, and instant WhatsApp quotation.
            </p>
          </motion.div>

          {/* Tier Switcher Pills */}
          <motion.div
            variants={fadeInVariants}
            custom={1}
            className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--color-deep)] border border-[var(--color-border)]/20 w-fit"
          >
            {RIG_BLUEPRINTS.map((tier) => {
              const isSelected = blueprintId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setBlueprintId(tier.id)}
                  className={`relative z-10 px-4 py-2 rounded-lg font-syne text-[var(--text-sm)] font-semibold transition-colors ${
                    isSelected
                      ? "text-[var(--color-abyss)]"
                      : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="rig-blueprint-tab"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[var(--color-cyan)] to-[var(--color-emerald)] shadow-sm -z-10"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  {tier.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div variants={scaleInVariants} custom={1}>
          <TiltSpotlightCard
            conicBorder
            maxTilt={1.5}
            className="rounded-3xl shadow-[var(--shadow-xl)]"
            innerClassName="bg-[var(--color-deep)] p-[var(--space-6)] md:p-[var(--space-10)] relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBlueprint.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--container-gutter)] items-center relative z-10"
              >
                {/* Left: Overview & 4 Hardware Specs */}
                <div className="lg:col-span-7 flex flex-col gap-[var(--space-4)]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[var(--color-cyan)]/15 text-[var(--color-cyan)] font-mono text-[11px] font-bold border border-[var(--color-cyan)]/25">
                      {activeBlueprint.tag}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[var(--color-emerald)]/10 text-[var(--color-emerald)] font-mono text-[11px] font-semibold border border-[var(--color-emerald)]/20">
                      24H BURN-IN CERTIFIED
                    </span>
                  </div>

                  <div>
                    <h3 className="font-syne text-[clamp(1.5rem,2.5vw,2rem)] text-[var(--color-text)] font-bold">
                      {activeBlueprint.title}
                    </h3>
                    <p className="text-[var(--text-lg)] text-[var(--color-text-muted)] mt-1 leading-relaxed">
                      {activeBlueprint.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeBlueprint.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]/15 flex items-center gap-3 hover:border-[var(--color-cyan)]/35 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[var(--color-cyan)]/10 text-[var(--color-cyan)] flex items-center justify-center shrink-0 border border-[var(--color-cyan)]/20">
                          <span className="material-symbols-outlined text-[20px]">
                            {spec.icon}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase text-[var(--color-text-dim)]">
                            {spec.label}
                          </span>
                          <span className="block font-syne text-[var(--text-sm)] font-semibold text-[var(--color-text)] truncate">
                            {spec.value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <MagneticWrap>
                      <a
                        href={`${WHATSAPP_LINK}?text=${encodeURIComponent(activeBlueprint.whatsappText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sheen-hover inline-flex items-center gap-2 px-[var(--space-6)] py-3 rounded-xl bg-[var(--color-wa)] hover:bg-[var(--color-wa-hover)] text-white font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_16px_36px_rgba(37,211,102,0.45)] hover:-translate-y-0.5 transition-all"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Request {activeBlueprint.label} Quote</span>
                      </a>
                    </MagneticWrap>
                    <a
                      href={AQUA_PC_PARTS_URL}
                      className="inline-flex items-center gap-1.5 px-[var(--space-6)] py-3 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text)] font-syne text-[var(--text-lg)] font-semibold border border-[var(--color-border)]/30 hover:border-[var(--color-cyan)]/40 transition-all"
                    >
                      <span>Customize Parts</span>
                      <span className="material-symbols-outlined text-[18px]">tune</span>
                    </a>
                  </div>
                </div>

                {/* Right: Animated Circular SVG Gauges */}
                <div className="lg:col-span-5 flex flex-col gap-[var(--space-4)] p-[var(--space-6)] rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]/20">
                  <div className="flex items-center justify-between pb-2 border-b border-[var(--color-border)]/15">
                    <span className="font-mono text-[var(--text-xs)] text-[var(--color-cyan)] uppercase font-bold">
                      LAB BENCHMARK TELEMETRY
                    </span>
                    <span className="font-mono text-[11px] text-[var(--color-emerald)]">VERIFIED PROFILE</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 py-2">
                    <CircularGauge
                      value={activeBlueprint.gauges[0].value}
                      label={activeBlueprint.gauges[0].label}
                      displayText={activeBlueprint.gauges[0].display}
                      accent="primary"
                    />
                    <CircularGauge
                      value={activeBlueprint.gauges[1].value}
                      label={activeBlueprint.gauges[1].label}
                      displayText={activeBlueprint.gauges[1].display}
                      accent="secondary"
                    />
                    <CircularGauge
                      value={activeBlueprint.gauges[2].value}
                      label={activeBlueprint.gauges[2].label}
                      displayText={activeBlueprint.gauges[2].display}
                      accent="tertiary"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-[var(--color-deep)] border border-[var(--color-border)]/15 flex items-center justify-between text-[var(--text-sm)]">
                    <span className="text-[var(--color-text-muted)] font-mono text-[11px]">
                      Cable Management &amp; BIOS Tuning
                    </span>
                    <span className="font-mono text-[11px] text-[var(--color-cyan)] font-bold">INCLUDED</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </TiltSpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}