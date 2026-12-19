"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SITE_NAME, SITE_FOUNDER, SITE_FOUNDED_DATE, SITE_LOCATION, SITE_PHONE_DISPLAY, SITE_PHONE_HREF, SITE_WHATSAPP_URL } from "@/lib/constants";
import { MagneticWrap } from "@/components/ui/MotionPrimitives";

const WhatsAppIcon = ({ className = "w-5 h-5 shrink-0" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

interface PersonalizationState {
  showAnniversary: boolean;
  showFounderNote: boolean;
  personalGreeting: string;
  lastVisit: string;
  visitCount: number;
}

export function usePersonalization() {
  const [state, setState] = useState<PersonalizationState>({
    showAnniversary: false,
    showFounderNote: false,
    personalGreeting: "",
    lastVisit: "",
    visitCount: 0,
  });

  // Initialize from localStorage or set defaults
  useEffect(() => {
    const stored = localStorage.getItem("aqua-personalization");
    if (stored) {
      setState(JSON.parse(stored));
    } else {
      // Set up initial state
      const now = new Date();
      const visitCount = localStorage.getItem("aqua-visit-count")
        ? parseInt(localStorage.getItem("aqua-visit-count") as string) : 0;
      const lastVisit = localStorage.getItem("aqua-last-visit")
        ? localStorage.getItem("aqua-last-visit") as string : now.toISOString();

      setState({
        showAnniversary: now.getMonth() === 10 && now.getDate() === 6, // Nov 6
        showFounderNote: visitCount === 0,
        personalGreeting: visitCount === 0 ? `Welcome, I'm ${SITE_FOUNDER}` : "",
        lastVisit,
        visitCount,
      });

      // Store defaults
      localStorage.setItem("aqua-visit-count", (visitCount + 1).toString());
      localStorage.setItem("aqua-last-visit", now.toISOString());
    }

    // Update visit count on each mount
    localStorage.setItem("aqua-visit-count", (state.visitCount + 1).toString());
    localStorage.setItem("aqua-last-visit", new Date().toISOString());
    setState(prev => ({ ...prev, visitCount: prev.visitCount + 1 }));
  }, []);

  // Subscribe to anniversary date changes
  useEffect(() => {
    const checkAnniversary = () => {
      const now = new Date();
      setState(prev => ({
        ...prev,
        showAnniversary: now.getMonth() === 10 && now.getDate() === 6,
      }));
    };
    checkAnniversary();
    const interval = setInterval(checkAnniversary, 24 * 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Save state on unmount
  useEffect(() => {
    localStorage.setItem("aqua-personalization", JSON.stringify(state));
    return;
  }, [state]);

  return state;
}

export default function Personalization() {
  const personal = usePersonalization();
  const [showPersonalNote, setShowPersonalNote] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Anniversary Celebration Banner */}
      {personal.showAnniversary && (
        <motion.div
          className="fixed top-0 left-0 right-0 z-50 bg-aqua-deep border-b border-aqua-cyan/30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-[1440px] mx-auto px-[var(--container-gutter)] py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-aqua-cyan text-[20px]">
                celebration
              </span>
              <span className="font-syne text-aqua-text font-bold text-[var(--text-lg)]">
                Happy Anniversary, {SITE_NAME}! 🎉
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-aqua-text-muted text-[var(--text-xs)]">
                We've been connecting builders since {SITE_FOUNDED_DATE}
              </span>
              <a
                href={SITE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen-hover rounded-xl bg-aqua-wa hover:bg-aqua-wa-hover text-white font-syne text-[var(--text-sm)] font-bold px-3 py-1.5 transition-all"
                aria-label="Chat with founder about anniversary"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Say Hi</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}

      {/* Founder's Personal Note */}
      {personal.showFounderNote && (
        <motion.div
          className="fixed top-[calc(var(--header-height)+20px)] left-1/2 -translate-x-1/2 z-50 bg-aqua-surface border border-aqua-border/20 rounded-2xl p-6 max-w-md text-center animateInUp"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="material-symbols-outlined text-aqua-cyan text-[24px]">
              sentiment_satisfied
            </span>
            <span className="font-syne text-aqua-text font-bold text-[var(--text-lg)]">
              {SITE_FOUNDER}
            </span>
          </div>
          <p className="text-aqua-text-muted text-[var(--text-sm)] leading-relaxed">
            "We treat every computer like a masterwork of engineering." — This is more than a motto.
            It's a promise to you, the person behind every build, upgrade, and repair request.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-2 justify-center">
            <a
              href={SITE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen-hover rounded-full bg-aqua-wa/20 hover:bg-aqua-wa/35 px-4 py-2 text-aqua-wa font-syne text-[var(--text-sm)] font-bold transition-all"
              aria-label="Chat with founder"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Start a conversation
            </a>
            <a
              href={SITE_PHONE_HREF}
              className="ml-2 rounded-full bg-aqua-surface/50 hover:bg-aqua-surface/80 px-4 py-2 text-aqua-text font-syne text-[var(--text-sm)] font-bold transition-all"
              aria-label="Call founder"
            >
              <span className="material-symbols-outlined text-[18px] text-aqua-cyan">call</span>
              Call directly
            </a>
          </div>
        </motion.div>
      )}

      {/* Visitor Count Badge (subtle) */}
      {personal.visitCount > 100 && (
        <motion.div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-aqua-surface/50 border border-aqua-border/20 text-aqua-text-muted text-[var(--text-xs)] font-mono animatePulseSlow"
        >
          <span className="material-symbols-outlined text-[16px]">
            remove
          </span>
          <span>{personal.visitCount}+ visits appreciated</span>
        </motion.div>
      )}
    </div>
  );
}
