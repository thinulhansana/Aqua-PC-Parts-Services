"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TiltSpotlightCard, fadeUpVariants, MagneticWrap, EASE_PREMIUM } from "@/components/ui/MotionPrimitives";
import {
  SITE_NAME,
  SITE_FOUNDED_DATE,
  SITE_FOUNDER,
  SITE_LOCATION,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from "@/lib/constants";
import { WHATSAPP_LINK } from "@/lib/shopData";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function FounderSpotlight() {
  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-[var(--color-deep)] border-t border-[var(--color-border)]">
      <TiltSpotlightCard
        conicBorder
        maxTilt={1.5}
        className="max-w-[1440px] mx-auto rounded-3xl shadow-[var(--shadow-xl)]"
        innerClassName="bg-[var(--color-surface)] p-[var(--space-6)] md:p-[var(--space-10)]"
      >
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-[var(--color-cyan)]/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[var(--color-emerald)]/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--container-gutter)] items-center relative z-10">
          {/* Founder Photo */}
          <motion.div variants={fadeUpVariants} custom={0} className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden bg-[var(--color-deep)] border-2 border-[var(--color-cyan)]/30 shadow-[var(--shadow-xl)] group/photo hover:border-[var(--color-cyan)]/60 transition-colors duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-abyss)] via-transparent to-transparent opacity-75" />
              <div className="absolute inset-0 opacity-0 group-hover/photo:opacity-100 transition-opacity duration-500 overflow-hidden rounded-2xl scan-overlay" />
              <div className="absolute bottom-3 inset-x-3 p-2.5 rounded-xl bg-[var(--color-surface)]/90 backdrop-blur-md border border-[var(--color-cyan)]/20 text-center">
                <span className="block font-syne text-[var(--text-lg)] text-[var(--color-text)] font-bold">
                  {SITE_FOUNDER}
                </span>
                <span className="font-mono text-[11px] text-[var(--color-emerald)]">
                  Founder &amp; Hardware Specialist
                </span>
              </div>
            </div>
          </motion.div>

          {/* Founder Story & Vision */}
          <motion.div
            variants={fadeUpVariants}
            custom={1}
            className="lg:col-span-8 flex flex-col gap-[var(--space-4)]"
          >
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[var(--color-cyan)]/10 text-[var(--color-cyan)] font-mono text-[var(--text-xs)] uppercase font-bold border border-[var(--color-cyan)]/20">
                OUR FOUNDER &amp; COMMITMENT
              </span>
              <span className="text-[var(--color-text-dim)] font-mono text-[var(--text-xs)]">EST. {SITE_FOUNDED_DATE}</span>
            </div>

            <h2 className="font-syne text-[clamp(1.5rem,2.8vw,2.35rem)] text-[var(--color-text)] font-bold leading-[1.12]">
              &ldquo;We treat every computer like a masterwork of engineering.&rdquo;
            </h2>

            <p className="text-[var(--text-lg)] text-[var(--color-text-muted)] leading-relaxed">
              Founded on <strong className="text-[var(--color-text)]">{SITE_FOUNDED_DATE}</strong> in{" "}
              <strong className="text-[var(--color-text)]">{SITE_LOCATION}</strong> by{" "}
              <strong className="text-[var(--color-text)]">{SITE_FOUNDER}</strong>, {SITE_NAME} is built on an unwavering commitment to authenticity. We reject overpriced inferior hardware and unreliable repairs.
            </p>

            <p className="text-[var(--text-lg)] text-[var(--color-text-muted)] leading-relaxed">
              Whether you need a rock-solid workstation, a high-FPS competitive esports machine, or verified Grade-A components delivered to your doorstep, we provide direct guidance, honest pricing, and personal warranty support.
            </p>

            <div className="flex flex-wrap items-center gap-[var(--space-4)] pt-[var(--space-2)]">
              <Link
                href="/about"
                className="relative px-[var(--space-6)] py-[var(--space-3)] rounded-xl bg-gradient-to-r from-[var(--color-cyan)] to-[var(--color-emerald)] text-[var(--color-abyss)] font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(0,212,255,0.24)] hover:shadow-[0_16px_36px_rgba(0,212,255,0.35)] transition-all hover:-translate-y-0.5 overflow-hidden group/btn"
              >
                <span className="absolute inset-0 animate-shimmer opacity-0 group-hover/btn:opacity-100 transition-opacity" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)" }} />
                <span className="relative z-10">Read Our Full Story</span>
              </Link>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-[var(--space-6)] py-[var(--space-3)] rounded-xl bg-[var(--color-wa)]/15 hover:bg-[var(--color-wa)]/25 text-[var(--color-wa)] font-syne text-[var(--text-lg)] font-semibold border border-[var(--color-wa)]/30 transition-all flex items-center gap-2 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat with Founder</span>
              </a>

              <a
                href={SITE_PHONE_HREF}
                className="px-[var(--space-6)] py-[var(--space-3)] rounded-xl bg-[var(--color-deep)] hover:bg-[var(--color-surface)] text-[var(--color-text)] font-syne text-[var(--text-lg)] font-semibold border border-[var(--color-border)]/30 transition-all flex items-center gap-1.5 hover:-translate-y-0.5"
              >
                <span className="material-symbols-outlined text-[18px] text-[var(--color-cyan)]">call</span>
                <span>{SITE_PHONE_DISPLAY}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </TiltSpotlightCard>
    </section>
  );
}