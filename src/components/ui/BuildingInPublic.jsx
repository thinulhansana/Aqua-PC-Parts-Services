"use client";

import { useState, useEffect, useRef, useInView } from "react";
import { motion } from "framer-motion";

const marqueeItems1 = [
  "Shipping v2 of the design system — 12 new components, 3 breaking changes, 0 regressions",
  "Pipeline observability platform saved $120k this quarter — automated anomaly detection on 500+ DAGs",
  "Mentored 3 juniors this year — 2 promoted, 1 hired at FAANG",
  "Design system v2.1 shipped — 8 new primitives, dark mode fixes, React 19 ready",
  "Studio ARR crossed 6 figures — 4-day weeks, profitable, sustainable",
  "Spoke at React Summit on motion accessibility — video up on YouTube",
  "Pipeline contract testing caught 47 schema violations before prod",
  "New client: Series B fintech — rebuilding their data platform from scratch",
];

const marqueeItems2 = [
  "Reading: 'Designing Data-Intensive Applications' — chapter 7 on streaming",
  "Learning: Rust for data engineering — zero-copy Arrow flights",
  "Building: CLI tool for schema diff visualization — open source soon",
  "Listening: 'The Changelog' episode on local-first software",
  "Thinking: How to make motion accessible by default, not opt-in",
  "Planning: Studio retreat in Portugal — Q2 2025",
  "Watching: 'The Bear' — best portrayal of kitchen chaos since... ever",
  "Eating: Homemade ramen — 18hr broth, worth every minute",
];

function MarqueeRow({ items, direction, speed, className, setMotionEnabled, paused }) {
  const [duplicated, setDuplicated] = useState(false);
  const trackRef = useRef(null);

  // Duplicate items for seamless loop
  useEffect(() => {
    if (!duplicated && trackRef.current) {
      const track = trackRef.current;
      const originalWidth = track.scrollWidth / 2;
      if (originalWidth > 0) {
        setDuplicated(true);
      }
    }
  }, [duplicated, items]);

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
      <div
        ref={trackRef}
        className="flex whitespace-nowrap"
        style={{
          animation: !paused && setMotionEnabled ? `marquee-${direction} ${speed}s linear infinite` : "none",
          animationPlayState: paused || !setMotionEnabled ? "paused" : "running",
        }}
        onMouseEnter={() => trackRef.current && (trackRef.current.style.animationPlayState = "paused")}
        onMouseLeave={() => trackRef.current && setMotionEnabled && (trackRef.current.style.animationPlayState = "running")}
        onFocus={() => trackRef.current && (trackRef.current.style.animationPlayState = "paused")}
        onBlur={() => trackRef.current && setMotionEnabled && (trackRef.current.style.animationPlayState = "running")}
      >
        {(duplicated ? [...items, ...items] : [...items, ...items]).map((item, i) => (
          <motion.span
            key={`${direction}-${i}`}
            className="inline-flex items-center gap-4 px-6 py-4"
            initial={{ opacity: 0, x: direction === "reverse" ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
          >
            <span className="text-body3 font-medium text-[var(--ink)]">{item}</span>
            <span className="text-[var(--muted)]">✦</span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function BuildingInPublic({ setMotionEnabled }) {
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1 });

  // Pause when not in view to save performance
  useEffect(() => {
    if (!inView) setPaused(true);
    else if (!paused) setPaused(false);
  }, [inView]);

  return (
    <section
      id="building-public"
      className="py-24 bg-[var(--page-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
              Building in public
            </p>
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.1]">
              What I'm shipping.<br />
              <span className="text-[var(--coral)]">What I'm learning.</span>
            </h2>
          </div>
          <button
            onClick={() => setPaused(!paused)}
            className="rounded-full bg-[var(--panel-bg)] border border-[var(--line)]/30 px-4 py-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--coral)]/50 transition-colors"
            aria-label={paused ? "Resume marquees" : "Pause marquees"}
          >
            {paused ? "▶ Resume" : "❚❚ Pause"}
          </button>
        </header>

        {/* Marquee Row 1 - Gradient fill */}
        <div className="mb-8">
          <MarqueeRow
            items={marqueeItems1}
            direction="reverse"
            speed={30}
            className="mb-4"
            setMotionEnabled={setMotionEnabled}
            paused={paused}
          />
        </div>

        {/* Marquee Row 2 - Outlined */}
        <div className="mb-8">
          <MarqueeRow
            items={marqueeItems2}
            direction="forward"
            speed={40}
            className="mb-4"
            setMotionEnabled={setMotionEnabled}
            paused={paused}
          />
        </div>

        {/* Copy + Follow button */}
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-body3 text-[var(--muted)] leading-relaxed mb-8">
            I share the work as it happens — the wins, the dead ends, the decisions.
            No curated highlight reel. Just the actual process.
          </p>
          <a
            href="https://twitter.com/intent/follow?screen_name=alexriverchen"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm"
            style={{
              background: "linear-gradient(100deg, var(--coral), var(--lilac))",
              color: "#0e0b12",
              border: "1px solid transparent",
            }}
          >
            Follow on X →
          </a>
        </motion.div>
      </div>
    </section>
  );
}