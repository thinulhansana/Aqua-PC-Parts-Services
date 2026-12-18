"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MotionProvider } from "@/shared";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PlusJarkata, Menu, XClose, Phone, Mail, Instagram, Facebook, Twitter, Location } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const ref = useRef(null);

  // Read from localStorage on mount, mirror to html[data-motion]
  useEffect(() => {
    const ls = localStorage.getItem("motion-enabled");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stored = ls ? ls === "off" : prefersReduced;
    setMotionEnabled(!stored);
    html.setAttribute("data-motion", setMotionEnabled ? "on" : "off");
  }, []);

  // Sync localStorage when state changes
  useEffect(() => {
    localStorage.setItem("motion-enabled", motionEnabled ? "on" : "off");
    html.setAttribute("data-motion", motionEnabled ? "on" : "off");
  }, [motionEnabled]);

  return (
    <motionProvider>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-[var(--panel-bg)]/80 backdrop-blur-xl border-b border-[var(--line)]/50 fixed/96 shrink-0"
        style={{ transition: "height 0.2s ease" }}
        aria-label="Main header"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left: Wordmark + Nav */}
          <div className="flex items-center gap-4">
            {/* Wordmark with superscript ® */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-[var(--ink)]">PORTFOLIO</span>
              <span className="text-[0.6em] mt-[-2px] text-[var(--coral)]">®</span>
            </Link>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#hero" className={({ scrollTop }) =>
                `text-[var(--muted)] hover:text-[var(--ink)] transition-colors ${scrollTop > 100 ? "text-[var(--coral)]" : ""}`
              }>Work</Link>
              <Link href="#projects" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">Projects</Link>
              <Link href="#about" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">About</Link>
              <Link href="#contact" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Motion Switch */}
            <button
              onClick={() => setMotionEnabled(prev => !prev)}
              className="relative flex items-center gap-2 px-3 py-1.5 rounded-full text-[var(--muted)] hover:text-[var(--ink)] transition-colors group"
              aria-label="Toggle motion"
            >
              <span className="material-symbols-outlined text-[14px]" id="motion-icon">
                {motionEnabled ? "pause" : "play_arrow"}
              </span>
              <span>{motionEnabled ? "Motion off" : "Motion on"}</span>
            </button>

            {/* CTA Link */}
            <Link href="#contact" className="relative hidden md:block px-4 py-1.5 rounded-md text-sm font-medium text-[var(--coral)] hover:text-[var(--peach)] transition-colors">
              Let's talk
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg"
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
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-start pt-20 gap-6"
              style={{ transition: "transform 0.3s ease" }}
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <XClose className="w-8 h-8 text-[var(--coral)] mb-6 cursor-pointer" />
              <nav className="flex flex-col gap-6 w-full">
                <Link href="#hero" className="font-semibold text-[var(--ink)] transition-colors">Work</Link>
                <Link href="#projects" className="font-semibold text-[var(--ink)] transition-colors">Projects</Link>
                <Link href="#about" className="font-semibold text-[var(--ink)] transition-colors">About</Link>
                <Link href="#contact" className="font-semibold text-[var(--ink)] transition-colors">Contact</Link>
              </nav>
              <div className="mt-8 w-full max-w-md">
                <Phone className="w-6 h-6 text-[var(--coral)] mb-2" />
                <span className="text-sm text-[var(--muted)]">+1 (555) 123-4567</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </motionProvider>
  );
}