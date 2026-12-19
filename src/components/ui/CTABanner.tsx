"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CircuitFlowBackdrop, fadeUpVariants, scaleInVariants, MagneticWrap, EASE_PREMIUM } from "@/components/ui/MotionPrimitives";
import { AQUA_PC_PARTS_URL } from "@/lib/constants";
import { WHATSAPP_LINK, TOTAL_SHOP_ITEMS } from "@/lib/shopData";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function CTABanner() {
  return (
    <section className="w-full py-[var(--space-24)] px-[var(--container-gutter)] bg-[var(--color-abyss)] border-t border-[var(--color-border)]">
      <motion.div
        variants={scaleInVariants}
        custom={0}
        className="max-w-[1440px] mx-auto text-center flex flex-col items-center gap-[var(--space-4)] py-[var(--space-24)] px-[var(--space-6)] rounded-3xl bg-gradient-to-br from-[var(--color-deep)] via-[var(--color-surface)] to-[var(--color-deep)] border border-[var(--color-cyan)]/30 shadow-[var(--shadow-xl)] relative overflow-hidden"
      >
        <CircuitFlowBackdrop className="absolute inset-0 w-full h-full opacity-45" />
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[var(--color-cyan)]/15 rounded-full blur-[100px] animate-orb-drift pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-80 h-80 bg-[var(--color-emerald)]/15 rounded-full blur-[100px] animate-orb-drift-delay pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none rounded-3xl"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-cyan) 1px, transparent 1px), linear-gradient(90deg, var(--color-cyan) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <motion.span
          variants={fadeUpVariants}
          custom={0}
          className="px-4 py-1.5 rounded-full bg-[var(--color-cyan)]/10 text-[var(--color-cyan)] font-mono text-[var(--text-xs)] uppercase font-bold tracking-wider border border-[var(--color-cyan)]/20 relative z-10"
        >
          CONNECT WITH AQUA PC SOLUTIONS
        </motion.span>

        <motion.h2
          variants={fadeUpVariants}
          custom={1}
          className="font-syne text-[clamp(1.75rem,3.1vw,2.55rem)] text-[var(--color-text)] max-w-2xl font-bold relative z-10"
        >
          Ready to Build, Upgrade or Fix Your Setup?
        </motion.h2>

        <motion.p
          variants={fadeUpVariants}
          custom={2}
          className="text-[var(--text-lg)] text-[var(--color-text-muted)] max-w-xl relative z-10"
        >
          Get in touch directly with our team in Embilipitiya for component availability, custom quotation, or technical diagnostic help.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          custom={3}
          className="flex flex-wrap justify-center items-center gap-[var(--space-4)] pt-[var(--space-2)] z-10"
        >
          <MagneticWrap>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen-hover px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-[var(--color-wa)] hover:bg-[var(--color-wa-hover)] text-white font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_16px_36px_rgba(37,211,102,0.45)] hover:-translate-y-0.5 transition-all duration-300 ease-[var(--ease-premium)] flex items-center gap-2"
            >
              <WhatsAppIcon />
              <span>Instant WhatsApp Chat</span>
            </a>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href={AQUA_PC_PARTS_URL}
              className="relative sheen-hover px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-gradient-to-r from-[var(--color-cyan)] to-[var(--color-emerald)] text-[var(--color-abyss)] font-syne text-[var(--text-lg)] font-bold shadow-[0_10px_24px_rgba(0,212,255,0.24)] hover:shadow-[0_16px_36px_rgba(0,212,255,0.35)] hover:-translate-y-0.5 transition-all duration-300 ease-[var(--ease-premium)] inline-block"
            >
              <span className="relative z-10">Browse {TOTAL_SHOP_ITEMS} Parts Shop</span>
            </a>
          </MagneticWrap>

          <MagneticWrap strength={0.16}>
            <Link
              href="/contact"
              className="px-[var(--space-8)] py-[var(--space-3)] rounded-xl bg-[var(--color-deep)] hover:bg-[var(--color-surface)] text-[var(--color-text)] font-syne text-[var(--text-lg)] border border-[var(--color-border)]/30 transition-all duration-300 ease-[var(--ease-premium)] hover:-translate-y-0.5 hover:border-[var(--color-cyan)]/40 inline-block"
            >
              Visit Contact Lab
            </Link>
          </MagneticWrap>
        </motion.div>
      </motion.div>
    </section>
  );
}