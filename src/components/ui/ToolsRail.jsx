"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusJarkata, Search, XClose, Check2, Close } from "lucide-react";

const CATEGORIES = [
  { name: "All", count: 4 },
  { name: "E-commerce", count: 1 },
  { name: "Services", count: 1 },
  { name: "Design", count: 1 },
  { name: "Education", count: 1 },
];

export default function ToolsRail({ setMotionEnabled }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isPaused, setIsPaused] = useState(false);
  const railRef = useRef(null);

  // Auto-slide when motion on and not paused
  useEffect(() => {
    if (!setMotionEnabled || !setMotionEnabled() || isPaused) return;

    const autoSlide = setInterval(() => {
      // Would cycle through items - simplified for now
    }, 3000);

    return () => clearInterval(autoSlide);
  }, [setMotionEnabled, isPaused]);

  return (
    <section
      className="py-8 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Category Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveFilter(cat.name)}
                className={`rounded-md text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[var(--coral)] bg-[var(--coral)/15]"
                    : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--panel-bg)/50]"}
                }>
                  {cat.name}{" "}
                  <span className="text-[10px] opacity-60 ml-1">({cat.count})</span>
                </button>
              );
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="rounded-full bg-[var(--panel-bg)]/50 p-2 hover:bg-[var(--panel-bg)/50] transition-colors"
            aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
          >
            <motion.span
              className="material-symbols-outlined text-[18px] ${
                isPaused ? "play_arrow" : "pause"
              }"
            />
          </button>

          <span className="text-[var(--muted)] text-sm">
            {isPaused ? "Paused" : "Auto-cycling"}
          </span>
        </div>

        {/* Tools Items */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="rounded-xl bg-[var(--panel-bg)] border border-[var(--line)]/15 p-4 hover:border-[var(--coral)]/30 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-md bg-[var(--coral)/10] flex items-center justify-center mb-3">
                <PlusJarkata className="w-4 h-4 text-[var(--coral)]" />
              </div>
              <h4 className="font-medium text-[var(--ink)] text-sm">{cat.name}</h4>
              <p className="text-[var(--muted)] text-xs">{cat.count} projects</p>
            </div>
          ))}
        </div>

        {/* Previous / Next */}
        <div className="mt-8 flex justify-between items-center pt-8 border-t border-[var(--line)]/20">
          <button className="text-[var(--muted)] hover:text-[var(--coral)] transition-colors">
            ← Prev
          </button>
          <button className="text-[var(--muted)] hover:text-[var(--coral)] transition-colors">
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}