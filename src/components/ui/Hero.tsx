"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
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
  SITE_WHATSAPP_URL,
  AQUA_PC_PARTS_URL,
} from "@/lib/constants";
import { TOTAL_SHOP_ITEMS } from "@/lib/shopData";
import {
  SITE_NAME,
  SITE_FOUNDED_DATE,
  SITE_FOUNDER,
  SITE_LOCATION,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from "@/lib/constants";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ── Floating Orbs (decorative background) ────────────────────────────────────
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-aqua-cyan/15 rounded-full blur-[130px] animate-orb-drift" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-aqua-emerald/15 rounded-full blur-[140px] animate-orb-drift-delay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-aqua-amber/10 rounded-full blur-[100px] animate-float-slow" />
    </div>
  );
}

// ── Anniversary Pulse (special owner touch) ──────────────────────────────────
function AnniversaryPulse() {
  const now = new Date();
  const isAnniversary = now.getMonth() === 10 && now.getDate() === 6; // Nov 6

  if (!isAnniversary) return null;

  return (
    <motion.div
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none z-40"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 bg-aqua-abyss/90 rounded-full blur-[200px] pointer-events-none">
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-aqua-cyan to-aqua-emerald blur-[100px] pointer-events-none" />
      </div>
      <div className="relative flex items-center justify-center h-full">
        <span className="text-8xl font-extrabold tracking-tight text-aqua-cyan">
          🎉 {SITE_NAME} Anniversary!
        </span>
        <span className="text-2xl font-medium text-aqua-text mt-2">
          {now.getFullYear()} years of building dreams
        </span>
      </div>
    </motion.div>
  );
}

// ── Tech Grid Pattern ──────────────────────────────────────────────────────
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
      { label: "Burn-In", value: "24h Pass", sub: "Prime95 / 3DMark", color: "text-aqua-cyan" },
      { label: "Grade", value: "Class-A", sub: "Verified Silicon", color: "text-aqua-emerald" },
      { label: "Support", value: "WhatsApp", sub: "Direct Chat", color: "text-aqua-wa" },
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
      { label: "Warranty", value: "06 Mo.", sub: "Testing Coverage", color: "text-aqua-emerald" },
      { label: "Delta-T", value: "-10 to -18°C", sub: "Kryonaut Repaste", color: "text-aqua-cyan" },
      { label: "Fan Tune", value: "Custom", sub: "Low-Noise Curve", color: "text-aqua-amber" },
    ],
  },
} as const;

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"specs" | "cooling">("specs");
  const activeTelemetry = RIG_TELEMETRY[activeTab];

  return (
    <section className="relative w-full bg-aqua-abyss -mt-20 pt-28 pb-[var(--space-24)] px-[var(--container-gutter)] overflow-hidden">
      <FloatingOrbs />
      <TechGrid />
      <CircuitFlowBackdrop className="absolute inset-0 w-full h-full opacity-80" />
      <AnniversaryPulse />

      <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col gap-[var(--space-24)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--container-gutter)] items-center pt-[var(--space-4)]">
          {/* Left Column: Heading & Value Prop */}
          <div className="lg:col-span-7 flex flex-col gap-[var(--space-6)]">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-4)] py-1.5 rounded-full bg-aqua-surface/90 backdrop-blur-md w-fit border border-aqua-cyan/25 shadow-[var(--shadow-sm)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-aqua-emerald opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-aqua-emerald shadow-[0_0_10px_rgba(0,230,118,0.9)]" />
              </span>
              <span className="font-mono text-[var(--text-xs)] text-aqua-emerald tracking-wider uppercase font-semibold">
                AQUA PC SOLUTIONS
              </span>
              <span className="text-aqua-text-dim font-mono text-[11px] hidden sm:inline">
                • EMBILIPITIYA, SRI LANKA
              </span>
            </motion.div>

            <div className="flex flex-col gap-[var(--space-3)]">
              <h1 className="font-syne text-[clamp(3rem,6vw,4.5rem)] text-aqua-text tracking-[-0.03em] leading-[1.05]">
                <MaskedReveal delay={0.05}>Build Your Dream Setup.</MaskedReveal>{" "}
                <MaskedReveal delay={0.16}>
                  <span className="bg-gradient-to-r from-aqua-cyan to-aqua-emerald bg-clip-text text-transparent">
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
                className="text-[var(--text-lg)] text-aqua-text-muted max-w-2xl leading-relaxed"
              >
                Welcome to <strong className="text-aqua-text">{SITE_NAME}</strong>. Your trusted destination for verified Grade-A components, custom gaming rigs, thermal optimization, and micro-precision repair diagnostics in Sri Lanka.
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
                  className="relative sheen-hover inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-gradient-to-r from-aqua-cyan to-aqua-emerald text-aqua-abyss font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(0,212,255,0.24)] hover:shadow-[0_16px_36px_rgba(0,212,255,0.35)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 ease-[var(--ease-premium)] group"
                >
                  <span className="material-symbols-outlined text-[20px] relative z-10 group-hover:rotate-12 transition-transform duration-300">
                    grid_view
                  </span>
                  <span className="relative z-10">Browse {TOTAL_SHOP_ITEMS} Parts</span>
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={SITE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sheen-hover inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-aqua-wa hover:bg-aqua-wa-hover text-white font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_16px_36px_rgba(37,211,102,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 ease-[var(--ease-premium)]"
                >
                  <WhatsAppIcon />
                  <span>WhatsApp Inquiry</span>
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-aqua-surface hover:bg-aqua-surface-hover text-aqua-text font-syne text-[var(--text-lg)] border border-aqua-border/30 transition-all duration-300 ease-[var(--ease-premium)] hover:border-aqua-cyan/40 hover:-translate-y-0.5"
                >
                  <span className="material-symbols-outlined text-[20px] text-aqua-cyan">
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
              className="flex flex-wrap items-center gap-x-[var(--space-6)] gap-y-[var(--space-2)] pt-[var(--space-2)] text-[var(--text-sm)] text-aqua-text-muted"
            >
              {[
                { icon: "check_circle", label: "Grade-A Bench Tested", color: "text-aqua-cyan" },
                { icon: "security", label: "06 Months Warranty", color: "text-aqua-emerald" },
                { icon: "local_shipping", label: "Safe Island-wide Delivery", color: "text-aqua-amber" },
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
                  <span className="group-hover:text-aqua-text transition-colors">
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
              innerClassName="bg-aqua-surface/95 backdrop-blur-xl p-[var(--space-4)] sm:p-[var(--space-6)]"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between pb-[var(--space-3)] border-b border-aqua-border">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-aqua-wa opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-aqua-wa" />
                    </span>
                    <span className="font-mono text-[var(--text-xs)] text-aqua-text uppercase font-bold">
                      AQUA TECH LAB RIG
                    </span>
                  </div>
                  <span className="px-[var(--space-3)] py-0.5 rounded-full bg-aqua-emerald/15 text-aqua-emerald font-mono text-[11px] font-semibold border border-aqua-emerald/20">
                    BENCHMARK ACTIVE
                  </span>
                </div>

                {/* Interactive Toggle Pill */}
                <div className="flex gap-2 my-[var(--space-4)] p-1 rounded-xl bg-aqua-deep border border-aqua-border">
                  {(["specs", "cooling"] as const).map((tab) => {
                    const isSelected = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-1.5 px-3 rounded-lg font-syne text-[var(--text-sm)] transition-colors text-center relative z-10 ${
                          isSelected
                            ? "text-aqua-abyss font-bold"
                            : "text-aqua-text-muted hover:text-aqua-text"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-rig-tab"
                            className={`absolute inset-0 rounded-lg -z-10 shadow-sm ${
                              tab === "specs" ? "bg-aqua-cyan" : "bg-aqua-emerald"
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
                <div className="relative w-full h-60 sm:h-72 rounded-xl overflow-hidden bg-aqua-abyss scan-overlay">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzAgT1ycU31D0XXng7zUxriWh_-AJeqiSxHggoL5n3OUn4967qRAk-8lipNJE3yhEI7S-rW0Vsvwu_WISzGD-15X3dYeF9K8GgkFpO0o95G7tY4kRuq23kMPeGXuxcIWu_DjNPW1oqvT0x2nL2DyfK_lPLNU9uUWFRgb9EIlVpHynrASnW-tXBGyJPMH-euBM4FfPsd68trJRjtrzVLpUxXR_f5_msEEoRUSf5azYx"
                    alt="Custom Liquid Cooled Gaming PC by Aqua PC Solutions"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-aqua-abyss via-transparent to-transparent" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab + "-overlay"}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                      className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-aqua-surface/90 backdrop-blur-md px-3 py-2 rounded-lg border border-aqua-cyan/20"
                    >
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-aqua-cyan text-[18px]">
                          {activeTelemetry.overlayIcon}
                        </span>
                        <span className="font-mono text-[12px] text-aqua-text">
                          {activeTelemetry.overlayLabel}
                        </span>
                      </div>
                      <span className="font-mono text-[12px] text-aqua-emerald font-bold">
                        {activeTelemetry.overlayMetric}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Live Oscilloscope + Progress Meter */}
                <div className="mt-[var(--space-4)] p-3 rounded-lg bg-aqua-deep border border-aqua-border flex flex-col gap-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-aqua-text-muted">{activeTelemetry.signalLabel}</span>
                    <span className="text-aqua-emerald font-bold">{activeTelemetry.signalValue}</span>
                  </div>
                  <LiveOscilloscope mode={activeTab === "specs" ? "primary" : "secondary"} />
                  <div className="flex items-center justify-between font-mono text-[11px] pt-0.5">
                    <span className="text-aqua-text-muted">{activeTelemetry.barLabel}</span>
                    <span className="text-aqua-cyan font-bold">{activeTelemetry.barValue}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-aqua-abyss overflow-hidden">
                    <motion.div
                      key={activeTab + "-bar"}
                      initial={{ width: "0%" }}
                      animate={{ width: activeTelemetry.barWidth }}
                      transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                      className="h-full rounded-full bg-gradient-to-r from-aqua-cyan via-aqua-amber to-aqua-emerald shadow-[0_0_8px_rgba(0,212,255,0.6)]"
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
                        className="p-2.5 rounded-lg bg-aqua-deep flex flex-col border border-aqua-border text-center hover:border-aqua-cyan/35 transition-colors"
                      >
                        <span className="font-mono text-[10px] text-aqua-text-dim uppercase">
                          {stat.label}
                        </span>
                        <span className={`font-mono text-[var(--text-lg)] ${stat.color} font-bold`}>
                          {stat.value}
                        </span>
                        <span className="text-[10px] text-aqua-text-dim truncate">{stat.sub}</span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Direct Card CTA */}
                <div className="mt-[var(--space-4)] pt-[var(--space-2)] border-t border-aqua-border flex items-center justify-between">
                  <span className="text-[var(--text-sm)] text-aqua-text-muted">
                    Need a custom rig quotation?
                  </span>
                  <a
                    href={`${SITE_WHATSAPP_URL}?text=${encodeURIComponent("Hi Aqua PC Solutions, I would like a quotation for a custom gaming PC.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-aqua-wa hover:text-aqua-wa-hover font-syne text-[var(--text-sm)] font-bold flex items-center gap-1 transition-colors group/cta"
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
          className="w-full rounded-2xl bg-aqua-deep p-[var(--space-4)] sm:p-[var(--space-6)] shadow-[var(--shadow-lg)] border border-aqua-border relative overflow-hidden"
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
                <div className="w-12 h-12 rounded-xl bg-aqua-cyan/10 flex items-center justify-center text-aqua-cyan shrink-0 border border-aqua-cyan/20 group-hover:bg-aqua-cyan/20 group-hover:scale-110 group-hover:border-aqua-cyan/40 transition-all duration-300 ease-[var(--ease-premium)]">
                  <span className="material-symbols-outlined text-[24px]">{metric.icon}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-syne text-[var(--text-2xl)] text-aqua-text font-bold leading-tight">
                    <AnimatedNumber value={metric.value} />
                  </span>
                  <span className="font-syne text-[var(--text-sm)] text-aqua-text font-semibold">
                    {metric.title}
                  </span>
                  <span className="text-[12px] text-aqua-text-muted">{metric.sub}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}