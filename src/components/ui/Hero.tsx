"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  RevealSection,
  SpotlightCard,
  TiltSpotlightCard,
  MagneticWrap,
  MaskedReveal,
  CircularGauge,
  CircuitFlowBackdrop,
  LiveOscilloscope,
  AnimatedNumber,
  fadeUpVariants,
  fadeInVariants,
  scaleInVariants,
  EASE_PREMIUM,
} from "@/components/ui/MotionPrimitives";

import {
  WHATSAPP_LINK,
  TOTAL_SHOP_ITEMS,
  SECTION_ITEM_COUNTS,
  buildWhatsAppUrl,
} from "@/lib/shopData";
import {
  SITE_NAME,
  SITE_FOUNDED_DATE,
  SITE_FOUNDER,
  SITE_LOCATION,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  AQUA_PC_PARTS_URL,
  getAquaPcPartsUrl,
} from "@/lib/constants";

const WHATSAPP_BASE = WHATSAPP_LINK;

// ── Floating Orbs (decorative background) ────────────────────────────────────
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[var(--color-cyan)]/15 rounded-full blur-[130px] animate-orb-drift" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-[var(--color-emerald)]/15 rounded-full blur-[140px] animate-orb-drift-delay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--color-amber)]/10 rounded-full blur-[100px] animate-float-slow" />
    </div>
  );
}

// ── Precision Tech Grid Pattern ──────────────────────────────────────────────
function TechGrid() {
  return (
    <div
      className="absolute inset-0 opacity-[0.035] pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(var(--color-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-cyan) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />
  );
}

// ── WhatsApp SVG ──────────────────────────────────────────────────────────────
const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ── Trust Metrics ─────────────────────────────────────────────────────────────
const TRUST_METRICS = [
  {
    value: `${TOTAL_SHOP_ITEMS}`,
    title: "Cataloged Parts",
    sub: "Processors, GPUs, boards, SSDs & more",
    icon: "inventory_2",
    accent: "cyan",
  },
  {
    value: "06 Mo.",
    title: "Testing Warranty",
    sub: "Peace-of-mind coverage on selected parts",
    icon: "verified_user",
    accent: "emerald",
  },
  {
    value: "100%",
    title: "Silicon Tested",
    sub: "Cold boot & benchmark verified",
    icon: "check_circle",
    accent: "amber",
  },
  {
    value: "Island-wide",
    title: "Safe Delivery",
    sub: "Secure courier across Sri Lanka",
    icon: "local_shipping",
    accent: "coral",
  },
];

// ── Hero Component ───────────────────────────────────────────────────────────
export default function Hero() {
  const [activeTab, setActiveTab] = useState<"specs" | "cooling">("specs");

  const RIG_TELEMETRY = {
    specs: {
      overlayIcon: "speed",
      overlayLabel: "Zero Throttle Profile",
      overlayMetric: "< 65°C Full Load",
      barLabel: "Silicon Clock Stability",
      barValue: "99.8%",
      barWidth: "96%",
      signalLabel: "Voltage Rail Verification",
      signalValue: "STABLE LOAD",
      stats: [
        { label: "Burn-In", value: "24h Pass", sub: "Prime95 / 3DMark", color: "text-[var(--color-cyan)]" },
        { label: "Grade", value: "Class-A", sub: "Verified Silicon", color: "text-[var(--color-emerald)]" },
        { label: "Support", value: "WhatsApp", sub: "Direct Chat", color: "text-[var(--color-wa)]" },
      ],
    },
    cooling: {
      overlayIcon: "water_drop",
      overlayLabel: "AIO & Liquid Cooling Lab",
      overlayMetric: "Leak Verified",
      barLabel: "Thermal Dissipation Headroom",
      barValue: "88.4%",
      barWidth: "88%",
      signalLabel: "Sustained Load Curve",
      signalValue: "BALANCED",
      stats: [
        { label: "Warranty", value: "06 Mo.", sub: "Testing Coverage", color: "text-[var(--color-emerald)]" },
        { label: "Delta-T", value: "-10 to -18°C", sub: "Kryonaut Repaste", color: "text-[var(--color-cyan)]" },
        { label: "Fan Tune", value: "Custom", sub: "Low-Noise Curve", color: "text-[var(--color-amber)]" },
      ],
    },
  } as const;

  const activeTelemetry = RIG_TELEMETRY[activeTab];

  return (
    <section className="relative w-full bg-[var(--color-abyss)] -mt-20 pt-28 pb-[var(--space-24)] px-[var(--container-gutter)] overflow-hidden">
      <FloatingOrbs />
      <TechGrid />
      <CircuitFlowBackdrop className="absolute inset-0 w-full h-full opacity-80" />

      <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col gap-[var(--space-24)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--container-gutter)] items-center pt-[var(--space-4)]">
          {/* Left Column: Heading & Value Prop */}
          <div className="lg:col-span-7 flex flex-col gap-[var(--space-6)]">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-4)] py-1.5 rounded-full bg-[var(--color-surface)]/90 backdrop-blur-md w-fit border border-[var(--color-cyan)]/25 shadow-[var(--shadow-sm)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--color-emerald)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-emerald)] shadow-[0_0_10px_rgba(0,230,118,0.9)]" />
              </span>
              <span className="font-mono text-[var(--text-xs)] text-[var(--color-emerald)] tracking-wider uppercase font-semibold">
                AQUA PC SOLUTIONS
              </span>
              <span className="text-[var(--color-text-dim)] font-mono text-[11px] hidden sm:inline">
                • EMBILIPITIYA, SRI LANKA
              </span>
            </motion.div>

            <div className="flex flex-col gap-[var(--space-3)]">
              <h1 className="font-syne text-[clamp(3rem,6vw,4.5rem)] text-[var(--color-text)] tracking-[-0.03em] leading-[1.05]">
                <MaskedReveal delay={0.05}>Build Your Dream Setup.</MaskedReveal>{" "}
                <MaskedReveal delay={0.16}>
                  <span className="bg-gradient-to-r from-[var(--color-cyan)] to-[var(--color-emerald)] bg-clip-text text-transparent">
                    Certified PC Hardware
                  </span>
                </MaskedReveal>{" "}
                <MaskedReveal delay={0.26}>&amp; Expert Craftsmanship.</MaskedReveal>
              </h1>
              <motion.p
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={2}
                className="text-[var(--text-lg)] text-[var(--color-text-muted)] max-w-2xl leading-relaxed"
              >
                Welcome to <strong className="text-[var(--color-text)]">{SITE_NAME}</strong>. Your trusted destination for verified Grade-A components, custom gaming rigs, thermal optimization, and micro-precision repair diagnostics in Sri Lanka.
              </motion.p>
            </div>

            {/* Action Buttons with Magnetic Spring Pull */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap items-center gap-[var(--space-4)] pt-[var(--space-2)]"
            >
              <MagneticWrap>
                <a
                  href={AQUA_PC_PARTS_URL}
                  className="relative sheen-hover inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-gradient-to-r from-[var(--color-cyan)] to-[var(--color-emerald)] text-[var(--color-abyss)] font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(0,212,255,0.24)] hover:shadow-[0_16px_36px_rgba(0,212,255,0.35)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 ease-[var(--ease-premium)] group"
                >
                  <span className="material-symbols-outlined text-[20px] relative z-10 group-hover:rotate-12 transition-transform duration-300">
                    grid_view
                  </span>
                  <span className="relative z-10">Browse {TOTAL_SHOP_ITEMS} Parts</span>
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sheen-hover inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-[var(--color-wa)] hover:bg-[var(--color-wa-hover)] text-white font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_16px_36px_rgba(37,211,102,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 ease-[var(--ease-premium)]"
                >
                  <WhatsAppIcon />
                  <span>WhatsApp Inquiry</span>
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] text-[var(--color-text)] font-syne text-[var(--text-lg)] border border-[var(--color-border)] transition-all duration-300 ease-[var(--ease-premium)] hover:border-[var(--color-cyan)]/40 hover:-translate-y-0.5"
                >
                  <span className="material-symbols-outlined text-[20px] text-[var(--color-cyan)]">
                    build_circle
                  </span>
                  <span>Book Repair</span>
                </Link>
              </MagneticWrap>
            </motion.div>

            {/* Trust Badges Bar */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex flex-wrap items-center gap-x-[var(--space-6)] gap-y-[var(--space-2)] pt-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-text-muted)]"
            >
              {[
                { icon: "check_circle", label: "Grade-A Bench Tested", color: "text-[var(--color-cyan)]" },
                { icon: "security", label: "06 Months Warranty", color: "text-[var(--color-emerald)]" },
                { icon: "local_shipping", label: "Safe Island-wide Delivery", color: "text-[var(--color-amber)]" },
              ].map((badge, i) => (
                <motion.div
                  key={badge.label}
                  variants={fadeInVariants}
                  custom={i}
                  className="flex items-center gap-1.5 group cursor-default"
                >
                  <span
                    className={`material-symbols-outlined ${badge.color} text-[18px] group-hover:scale-125 transition-transform duration-200`}
                  >
                    {badge.icon}
                  </span>
                  <span className="group-hover:text-[var(--color-text)] transition-colors">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Hero Visual Rig Showcase with Conic Light Border & 3D Tilt */}
          <motion.div
            variants={scaleInVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            className="lg:col-span-5 relative"
          >
            <TiltSpotlightCard
              conicBorder
              sheen
              maxTilt={3.5}
              className="rounded-2xl shadow-[var(--shadow-xl)] card-glow h-full"
              innerClassName="bg-[var(--color-surface)]/95 backdrop-blur-xl p-[var(--space-4)] sm:p-[var(--space-6)]"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between pb-[var(--space-3)] border-b border-[var(--color-border)]">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--color-wa)] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-wa)]" />
                    </span>
                    <span className="font-mono text-[var(--text-xs)] text-[var(--color-text)] uppercase font-bold">
                      AQUA TECH LAB RIG
                    </span>
                  </div>
                  <span className="px-[var(--space-3)] py-0.5 rounded-full bg-[var(--color-emerald)]/15 text-[var(--color-emerald)] font-mono text-[11px] font-semibold border border-[var(--color-emerald)]/20">
                    BENCHMARK ACTIVE
                  </span>
                </div>

                {/* Interactive Toggle Pill */}
                <div className="flex gap-2 my-[var(--space-4)] p-1 rounded-xl bg-[var(--color-deep)] border border-[var(--color-border)]">
                  {(["specs", "cooling"] as const).map((tab) => {
                    const isSelected = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-1.5 px-3 rounded-lg font-syne text-[var(--text-sm)] transition-colors text-center relative z-10 ${
                          isSelected
                            ? "text-[var(--color-abyss)] font-bold"
                            : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-rig-tab"
                            className={`absolute inset-0 rounded-lg -z-10 shadow-sm ${
                              tab === "specs" ? "bg-[var(--color-cyan)]" : "bg-[var(--color-emerald)]"
                            }`}
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                        <span>
                          {tab === "specs" ? "Hardware Stability" : "Thermal Profile"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Hardware Image */}
                <div className="relative w-full h-60 sm:h-72 rounded-xl overflow-hidden bg-[var(--color-abyss)] scan-overlay">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzAgT1ycU31D0XXng7zUxriWh_-AJeqiSxHggoL5n3OUn4967qRAk-8lipNJE3yhEI7S-rW0Vsvwu_WISzGD-15X3dYeF9K8GgkFpO0o95G7tY4kRuq23kMPeGXuxcIWu_DjNPW1oqvT0x2nL2DyfK_lPLNU9uUWFRgb9EIlVpHynrASnW-tXBGyJPMH-euBM4FfPsd68trJRjtrzVLpUxXR_f5_msEEoRUSf5azYx"
                    alt="Custom Liquid Cooled Gaming PC by Aqua PC Solutions"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-abyss)] via-transparent to-transparent" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab + "-overlay"}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                      className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-[var(--color-surface)]/90 backdrop-blur-md px-3 py-2 rounded-lg border border-[var(--color-cyan)]/20"
                    >
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[var(--color-cyan)] text-[18px]">
                          {activeTelemetry.overlayIcon}
                        </span>
                        <span className="font-mono text-[12px] text-[var(--color-text)]">
                          {activeTelemetry.overlayLabel}
                        </span>
                      </div>
                      <span className="font-mono text-[12px] text-[var(--color-emerald)] font-bold">
                        {activeTelemetry.overlayMetric}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Live Oscilloscope + Progress Meter */}
                <div className="mt-[var(--space-4)] p-3 rounded-lg bg-[var(--color-deep)] border border-[var(--color-border)] flex flex-col gap-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[var(--color-text-muted)]">{activeTelemetry.signalLabel}</span>
                    <span className="text-[var(--color-emerald)] font-bold">{activeTelemetry.signalValue}</span>
                  </div>
                  <LiveOscilloscope mode={activeTab === "specs" ? "primary" : "secondary"} />
                  <div className="flex items-center justify-between font-mono text-[11px] pt-0.5">
                    <span className="text-[var(--color-text-muted)]">{activeTelemetry.barLabel}</span>
                    <span className="text-[var(--color-cyan)] font-bold">{activeTelemetry.barValue}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[var(--color-abyss)] overflow-hidden">
                    <motion.div
                      key={activeTab + "-bar"}
                      initial={{ width: "0%" }}
                      animate={{ width: activeTelemetry.barWidth }}
                      transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                      className="h-full rounded-full bg-gradient-to-r from-[var(--color-cyan)] via-[var(--color-amber)] to-[var(--color-emerald)] shadow-[0_0_8px_rgba(0,212,255,0.6)]"
                    />
                  </div>
                </div>

                {/* Telemetry / Specs Grid */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    className="grid grid-cols-3 gap-2 mt-[var(--space-4)]"
                  >
                    {activeTelemetry.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="p-2.5 rounded-lg bg-[var(--color-deep)] flex flex-col border border-[var(--color-border)] text-center hover:border-[var(--color-cyan)]/35 transition-colors"
                      >
                        <span className="font-mono text-[10px] text-[var(--color-text-dim)] uppercase">
                          {stat.label}
                        </span>
                        <span className={`font-mono text-[var(--text-lg)] ${stat.color} font-bold`}>
                          {stat.value}
                        </span>
                        <span className="text-[10px] text-[var(--color-text-dim)] truncate">{stat.sub}</span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Direct Card CTA */}
                <div className="mt-[var(--space-4)] pt-[var(--space-2)] border-t border-[var(--color-border)] flex items-center justify-between">
                  <span className="text-[var(--text-sm)] text-[var(--color-text-muted)]">
                    Need a custom rig quotation?
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      "Hi Aqua PC Solutions, I would like a quotation for a custom gaming PC."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-wa)] hover:text-[var(--color-wa-hover)] font-syne text-[var(--text-sm)] font-bold flex items-center gap-1 transition-colors group/cta"
                  >
                    <span>Message Founder</span>
                    <span className="material-symbols-outlined text-[16px] group-hover/cta:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </TiltSpotlightCard>
          </motion.div>
        </div>

        {/* Metric Bar */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={4}
          className="w-full rounded-2xl bg-[var(--color-deep)] p-[var(--space-4)] sm:p-[var(--space-6)] shadow-[var(--shadow-lg)] border border-[var(--color-border)] relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, var(--color-cyan) 0%, transparent 70%)",
            }}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--container-gutter)] relative z-10">
            {TRUST_METRICS.map((metric, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariants}
                custom={idx}
                className="flex items-center gap-[var(--space-3)] group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-cyan)]/10 flex items-center justify-center text-[var(--color-cyan)] shrink-0 border border-[var(--color-cyan)]/20 group-hover:bg-[var(--color-cyan)]/20 group-hover:scale-110 group-hover:border-[var(--color-cyan)]/40 transition-all duration-300 ease-[var(--ease-premium)]">
                  <span className="material-symbols-outlined text-[24px]">{metric.icon}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-syne text-[var(--text-2xl)] text-[var(--color-text)] font-bold leading-tight">
                    <AnimatedNumber value={metric.value} />
                  </span>
                  <span className="font-syne text-[var(--text-sm)] text-[var(--color-text)] font-semibold">
                    {metric.title}
                  </span>
                  <span className="text-[12px] text-[var(--color-text-muted)]">{metric.sub}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}