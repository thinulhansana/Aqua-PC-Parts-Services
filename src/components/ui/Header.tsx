"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE_NAME, SITE_PHONE_HREF, SITE_PHONE_DISPLAY, SITE_WHATSAPP_URL } from "@/lib/constants";
import { MagneticWrap } from "@/components/ui/MotionPrimitives";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-aqua-abyss/95 backdrop-blur-xl border-b border-aqua-border shadow-[var(--shadow-lg)]" : "bg-transparent"
      }`}
      aria-label="Main header"
    >
      <div className="max-w-[1440px] mx-auto px-[var(--container-gutter)] h-[var(--header-height)] flex items-center justify-between">
        {/* Left: Brand + Nav */}
        <div className="flex items-center gap-[var(--space-6)]">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2" aria-label={`${SITE_NAME} - Home`}>
            <span className="font-syne text-[var(--text-2xl)] font-extrabold tracking-tight text-aqua-text">
              AQUA
            </span>
            <span className="font-syne text-[var(--text-2xl)] font-extrabold tracking-tight bg-gradient-to-r from-aqua-cyan to-aqua-emerald bg-clip-text text-transparent">
              PC
            </span>
            <span className="font-mono text-[var(--text-xs)] text-aqua-amber uppercase tracking-wider ml-1">
              SOLUTIONS
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-[var(--space-1)]" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-[var(--text-sm)] font-medium text-aqua-text-muted hover:text-aqua-text transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-[var(--space-3)]">
          {/* WhatsApp CTA */}
          <MagneticWrap strength={0.15}>
            <a
              href={SITE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-aqua-wa hover:bg-aqua-wa-hover text-white font-syne text-[var(--text-sm)] font-bold shadow-[0_4px_16px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-all duration-300"
              aria-label="WhatsApp Support"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Support</span>
            </a>
          </MagneticWrap>

          {/* Phone Link */}
          <a
            href={SITE_PHONE_HREF}
            className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg bg-aqua-surface hover:bg-aqua-surface-hover text-[var(--text-sm)] font-medium text-aqua-text-muted hover:text-aqua-text border border-aqua-border transition-all"
            aria-label="Call us"
          >
            <span className="material-symbols-outlined text-[18px] text-aqua-cyan">call</span>
            <span>{SITE_PHONE_DISPLAY}</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg bg-aqua-surface border border-aqua-border text-aqua-text"
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-aqua-abyss border-t border-aqua-border"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <div className="px-[var(--container-gutter)] py-[var(--space-4)] flex flex-col gap-[var(--space-4)]">
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl bg-aqua-surface text-[var(--text-lg)] font-medium text-aqua-text border border-aqua-border"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-2 pt-2 border-t border-aqua-border">
                <a
                  href={SITE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-aqua-wa text-white font-syne text-[var(--text-lg)] font-bold"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WhatsApp Support</span>
                </a>
                <a
                  href={SITE_PHONE_HREF}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-aqua-surface border border-aqua-border text-[var(--text-lg)] font-medium text-aqua-text"
                >
                  <span className="material-symbols-outlined text-[20px] text-aqua-cyan">call</span>
                  <span>{SITE_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}