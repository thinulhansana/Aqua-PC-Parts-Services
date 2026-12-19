"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useMotion } from "@/shared";

export default function Header({ setMotionEnabled }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { motionEnabled, setMotionEnabled: setMotion } = useMotion();

  // Track scroll for header styling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change / Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Sync with parent's motion state
  useEffect(() => {
    if (setMotionEnabled) setMotionEnabled(motionEnabled);
  }, [motionEnabled, setMotionEnabled]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ transform: "translateY(-50%)", transition: "transform 0.3s ease" }}
      aria-label="Main header"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <motion.div
          style={{ transform: "translateY(50%)", transition: "transform 0.3s ease" }}
        >
          {/* Left: Wordmark + Nav */}
          <div className="flex items-center gap-4">
            {/* Wordmark with superscript ® */}
            <Link href="/" className="flex items-center gap-2" style={{ color: "var(--color-ink)" }}>
              <span className="text-2xl font-extrabold tracking-tight">PORTFOLIO</span>
              <span className="text-[0.6em] mt-[-2px]" style={{ color: "var(--color-coral)" }}>®</span>
            </Link>

            {/* Nav Links - matches sections */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#work" className="nav-link text-body3">Work</Link>
              <Link href="#about" className="nav-link text-body3">About</Link>
              <Link href="#journey" className="nav-link text-body3">Journey</Link>
              <Link href="#contact" className="nav-link text-body3">Contact</Link>
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Motion Switch */}
            <button
              onClick={() => setMotion(!motionEnabled)}
              className="relative flex items-center gap-2 px-3 py-1.5 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-ink)] transition-colors group"
              aria-label={motionEnabled ? "Turn motion off" : "Turn motion on"}
            >
              <span className="material-symbols-outlined text-[14px]" id="motion-icon">
                {motionEnabled ? "pause" : "play_arrow"}
              </span>
              <span>{motionEnabled ? "Motion off" : "Motion on"}</span>
            </button>

            {/* Let's Talk CTA */}
            <Link href="#contact" className="hidden md:block px-4 py-1.5 rounded-md text-sm font-medium text-[var(--color-coral)] hover:text-[var(--color-peach)] transition-colors">
              Let's talk
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg"
              style={{ background: "var(--color-surface-elevated)", color: "var(--color-ink)" }}
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-start pt-20 gap-6"
            style={{ background: "var(--color-surface)CC", backdropFilter: "blur(20px)" }}
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <div className="w-8 h-8 text-[var(--color-coral)] mb-6 cursor-pointer flex items-center justify-center" onClick={() => setMobileOpen(false)}>
              <i className="ph ph-x" style={{ fontSize: "24px" }}></i>
            </div>
            <nav className="flex flex-col gap-6 w-full">
              <Link href="#work" className="nav-link text-h4" onClick={() => setMobileOpen(false)}>Work</Link>
              <Link href="#about" className="nav-link text-h4" onClick={() => setMobileOpen(false)}>About</Link>
              <Link href="#journey" className="nav-link text-h4" onClick={() => setMobileOpen(false)}>Journey</Link>
              <Link href="#contact" className="nav-link text-h4" onClick={() => setMobileOpen(false)}>Contact</Link>
            </nav>
            <div className="mt-8 w-full max-w-md">
              <a href="mailto:alex@riverchen.dev" className="flex items-center gap-2 text-[var(--color-coral)] font-medium">
                <i className="ph ph-envelope" style={{ fontSize: "20px" }}></i>
                alex@riverchen.dev
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}