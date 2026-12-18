"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-16 bg-[var(--page-bg)] border-t border-[var(--line)]/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Wordmark */}
          <div className="flex items-center gap-3">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" fill="url(#footerGrad)"/>
              <defs>
                <linearGradient id="footerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ff7a59"/>
                  <stop offset="100%" stop-color="#b9a3ff"/>
                </linearGradient>
              </defs>
              <text x="20" y="28" text-anchor="middle" font-size="22" font-weight="800" fill="white" font-family="system-ui">A</text>
            </svg>
            <span className="text-h5 font-extrabold tracking-tight">Aqua IT Solutions</span>
          </div>

          {/* Sign-off */}
          <p className="text-body5 text-center md:text-left" style="color: var(--color-text-muted);">
            We build websites that earn their keep.
          </p>

          {/* Icon links */}
          <nav className="flex items-center gap-6" aria-label="Social links">
            <a
              href="https://twitter.com/alexriverchen"
              target="_blank"
              rel="noopener"
              className="group w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20", color: "var(--color-text-muted)" }}
              aria-label="Twitter"
            >
              <i className="ph ph-twitter-logo" style="font-size: 18px; transition: color 0.2s;"></i>
            </a>
            <a
              href="https://linkedin.com/in/alexriverchen"
              target="_blank"
              rel="noopener"
              className="group w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20", color: "var(--color-text-muted)" }}
              aria-label="LinkedIn"
            >
              <i className="ph ph-linkedin-logo" style="font-size: 18px; transition: color 0.2s;"></i>
            </a>
            <a
              href="https://github.com/alexriverchen"
              target="_blank"
              rel="noopener"
              className="group w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20", color: "var(--color-text-muted)" }}
              aria-label="GitHub"
            >
              <i className="ph ph-github-logo" style="font-size: 18px; transition: color 0.2s;"></i>
            </a>
            <a
              href="https://instagram.com/alexriverchen"
              target="_blank"
              rel="noopener"
              className="group w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20", color: "var(--color-text-muted)" }}
              aria-label="Instagram"
            >
              <i className="ph ph-instagram-logo" style="font-size: 18px; transition: color 0.2s;"></i>
            </a>
            <a
              href="mailto:alex@riverchen.dev"
              className="group w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              style={{ background: "var(--panel-bg)", border: "1px solid var(--line)/20", color: "var(--color-text-muted)" }}
              aria-label="Email"
            >
              <i className="ph ph-envelope" style="font-size: 18px; transition: color 0.2s;"></i>
            </a>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4" style="border-color: var(--line)/20;">
          <p className="text-caption2" style="color: var(--color-text-muted);">
            &copy; {new Date().getFullYear()} Alex River Chen. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-caption2" style="color: var(--color-text-muted);">
            <a href="/privacy" className="hover:text-[var(--coral)] transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-[var(--coral)] transition-colors">Terms</a>
            <a href="/cookies" className="hover:text-[var(--coral)] transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}