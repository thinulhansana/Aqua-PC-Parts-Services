"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const DEFAULT_FIRST_FRAME = "/public/aqua-pc-parts/assets/parts/cpu-i3.webp";
const DEFAULT_LAST_FRAME = "/public/aqua-pc-parts/assets/parts/gpu-prime.webp";

export default function FilmBreakdown({ setMotionEnabled }) {
  const [cutPosition, setCutPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState({ first: false, last: false });

  const handleMouseDown = useCallback((e) => {
    setIsDragging(true);
    document.body.style.userSelect = "none";
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setCutPosition(Math.round(x * 100));
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    document.body.style.userSelect = "";
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (!containerRef.current) return;

    const step = e.shiftKey ? 10 : 1;
    let newPosition = cutPosition;

    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        newPosition = Math.max(0, cutPosition - step);
        break;
      case "ArrowRight":
        e.preventDefault();
        newPosition = Math.min(100, cutPosition + step);
        break;
      case "Home":
        e.preventDefault();
        newPosition = 0;
        break;
      case "End":
        e.preventDefault();
        newPosition = 100;
        break;
      default:
        return;
    }

    setCutPosition(newPosition);
    containerRef.current.focus();
  }, [cutPosition]);

  // Attach global listeners when dragging
  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleKeyDown]);

  return (
    <section
      id="film-breakdown"
      className="py-24 bg-[var(--page-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-12 text-center">
          <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
            Film breakdown
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)]">
            FIRST FRAME. <span className="text-[var(--coral)]">LAST FRAME</span>.
          </h2>
          <p className="text-[var(--muted)] text-lg mt-4 max-w-2xl mx-auto">
            Drag the slider or use arrow keys to compare the opening and closing frames.
            The range input stays keyboard-operable with a spoken value.
          </p>
        </header>

        {/* Before/After Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div
            ref={containerRef}
            className="relative rounded-3xl overflow-hidden bg-[var(--panel-bg)] border border-[var(--line)]/20"
            tabIndex={0}
            role="slider"
            aria-label="Film frame comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={cutPosition}
            aria-valuetext={`${cutPosition}% — ${cutPosition < 50 ? "First frame" : "Last frame"} dominant`}
            onMouseDown={handleMouseDown}
            onKeyDown={handleKeyDown}
          >
            {/* Last Frame (Bottom Layer) */}
            <div className="absolute inset-0">
              <Image
                src={DEFAULT_LAST_FRAME}
                alt="Last frame of the film"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                onLoad={() => setImageLoaded(prev => ({ ...prev, last: true }))}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--page-bg)]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-[var(--ink)]/60 text-sm uppercase tracking-wider">
                LAST FRAME
              </div>
            </div>

            {/* First Frame (Top Layer - Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: `inset(0 ${100 - cutPosition}% 0 0)`,
              }}
            >
              <Image
                src={DEFAULT_FIRST_FRAME}
                alt="First frame of the film"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                onLoad={() => setImageLoaded(prev => ({ ...prev, first: true }))}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--page-bg)]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-[var(--ink)]/60 text-sm uppercase tracking-wider">
                FIRST FRAME
              </div>
            </div>

            {/* Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 pointer-events-none"
              style={{ left: `${cutPosition}%`, transform: "translateX(-50%)" }}
            >
              <div
                className="absolute top-0 bottom-0 w-px"
                style={{
                  background: `linear-gradient(to bottom, ${"#ff7a59"} 0%, ${"#b9a3ff"} 100%)`,
                  boxShadow: "0 0 20px rgba(255, 122, 89, 0.8), 0 0 40px rgba(185, 163, 255, 0.6)",
                }}
              />
              {/* Center Handle */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center pointer-events-none"
                style={{
                  background: "rgba(255, 255, 255, 0.95)",
                  border: "2px solid var(--line)",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                }}
              >
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "linear-gradient(100deg, #ff7a59, #b9a3ff)" }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Range Input (Hidden but accessible) */}
            <input
              type="range"
              min={0}
              max={100}
              value={cutPosition}
              onChange={(e) => setCutPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>

          {/* Position Indicator */}
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-[var(--muted)]">
            <span className="font-mono text-[var(--ink)]" aria-live="polite">
              {cutPosition}%
            </span>
            <span className="text-[var(--coral)]">
              {cutPosition < 50 ? "▲ First frame dominant" : cutPosition > 50 ? "▼ Last frame dominant" : "⚖ Perfect split"}
            </span>
          </div>

          {/* Keyboard Hint */}
          <p className="mt-4 text-center text-xs text-[var(--muted)]/60">
            <kbd className="px-2 py-0.5 rounded bg-[var(--panel-bg)] border border-[var(--line)]/20">←</kbd>{" "}
            <kbd className="px-2 py-0.5 rounded bg-[var(--panel-bg)] border border-[var(--line)]/20">→</kbd>{" "}
            Move by 1% ·{" "}
            <kbd className="px-2 py-0.5 rounded bg-[var(--panel-bg)] border border-[var(--line)]/20">Shift</kbd> +{" "}
            <kbd className="px-2 py-0.5 rounded bg-[var(--panel-bg)] border border-[var(--line)]/20">←/→</kbd>{" "}
            Move by 10%
          </p>
        </div>

        {/* Caption */}
        <p className="mt-12 text-center text-sm text-[var(--muted)] italic">
          Concept illustration — real screenshots replace placeholder frames when supplied.
        </p>
      </div>
    </section>
  );
}