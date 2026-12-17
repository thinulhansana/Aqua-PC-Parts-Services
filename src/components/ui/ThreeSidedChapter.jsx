"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";

const chapters = [
  {
    id: "data",
    prefix: "Data engineer by",
    word: "DISCIPLINE",
    description: "Building reliable pipelines that move terabytes without losing a byte. From ingestion to serving, every stage is observable, testable, and idempotent.",
    tags: ["Kafka", "Spark", "Airflow", "PostgreSQL", "ClickHouse"],
    color: "#ff7a59",
    bgColor: "rgba(255, 122, 89, 0.08)",
    borderColor: "rgba(255, 122, 89, 0.25)",
  },
  {
    id: "design",
    prefix: "Designer by",
    word: "OBSESSION",
    description: "Every pixel serves a purpose. Type systems that scale, motion that guides, interfaces that disappear so the work can shine. Accessibility isn't a checklist—it's the foundation.",
    tags: ["Typography", "Motion", "Systems", "Accessibility", "Prototyping"],
    color: "#b9a3ff",
    bgColor: "rgba(185, 163, 255, 0.08)",
    borderColor: "rgba(185, 163, 255, 0.25)",
  },
  {
    id: "builder",
    prefix: "Builder by",
    word: "CHOICE",
    description: "Products that ship. Not demos, not concepts—real tools people use. From weekend experiments to production systems serving millions, the measure is always: does it solve the problem?",
    tags: ["Next.js", "TypeScript", "Cloudflare", "Open Source", "Shipping"],
    color: "#d7ff3a",
    bgColor: "rgba(215, 255, 58, 0.08)",
    borderColor: "rgba(215, 255, 58, 0.25)",
  },
];

export default function ThreeSidedChapter({ setMotionEnabled }) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const containerRef = useRef(null);
  const { scrollY } = useScroll({ container: containerRef });
  const springY = useSpring(scrollY, { stiffness: 200, damping: 30 });

  // Update chapter based on scroll progress
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const height = container.offsetHeight;
    const viewportHeight = window.innerHeight;
    const totalScroll = height - viewportHeight;
    const chapterHeight = totalScroll / chapters.length;

    const handleScroll = () => {
      const progress = Math.max(0, Math.min(1, container.getBoundingClientRect().top / -chapterHeight));
      const index = Math.floor(Math.min(progress * chapters.length, chapters.length - 1));
      if (index !== activeChapter) setActiveChapter(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeChapter]);

  // Mobile resize handler
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentChapter = chapters[activeChapter];

  return (
    <section
      ref={containerRef}
      id="three-sides"
      className="relative bg-[var(--page-bg)]"
      style={{ height: isMobile ? "auto" : "300vh", minHeight: "300vh" }}
    >
      {/* Screen-reader only chapter list */}
      <nav aria-label="Chapter navigation" className="sr-only">
        <ul role="tablist">
          {chapters.map((ch, i) => (
            <li key={ch.id} role="tab" aria-selected={i === activeChapter}>
              {ch.prefix} {ch.word}
            </li>
          ))}
        </ul>
      </nav>

      {/* Sticky Stage */}
      <div className="fixed inset-0 top-0 left-0 right-0 h-screen pointer-events-none z-10" style={{ top: isMobile ? "auto" : "0" }}>
        {/* Left Column - Copy */}
        <div className="fixed left-0 top-1/2 -translate-y-1/2 w-1/2 px-8 lg:px-16 pointer-events-auto">
          <div className={`transition-all duration-700 ease-[0.22,1,0.36,1] ${isMobile ? "static" : ""}`}>
            <div className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
              {currentChapter.prefix}
            </div>
            <h2 className="text-6xl lg:text-8xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.05]">
              <span className="relative">
                {currentChapter.word}
                <span
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r"
                  style={{ background: `linear-gradient(90deg, ${currentChapter.color}, ${currentChapter.color}80)` }}
                />
              </span>
            </h2>
            <p className="mt-8 text-lg lg:text-xl text-[var(--muted)] max-w-lg leading-relaxed">
              {currentChapter.description}
            </p>

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2">
              {currentChapter.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: currentChapter.bgColor,
                    border: `1px solid ${currentChapter.borderColor}`,
                    color: currentChapter.color,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Typographic Composition */}
        <div className="fixed right-0 top-1/2 -translate-y-1/2 w-1/2 px-8 lg:px-16 pointer-events-auto">
          <div className={`transition-all duration-700 ease-[0.22,1,0.36,1] ${isMobile ? "static" : ""}`}>
            {/* Giant faint chapter number */}
            <div className="absolute top-0 right-0 pointer-events-none">
              <span className="text-[200px] lg:text-[300px] font-extrabold tracking-tight text-[var(--line)]/30 leading-none">
                {String(activeChapter + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Five typographic rows */}
            <div className="relative z-10 space-y-6">
              {/* Row 1: Outline display type */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl lg:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text"
                style={{
                  background: `linear-gradient(90deg, ${currentChapter.color}, ${currentChapter.color}80)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  "-webkit-text-stroke": "1px",
                }}
              >
                {currentChapter.word}
              </motion.div>

              {/* Row 2: Gradient type */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent"
                style={{
                  background: `linear-gradient(100deg, ${currentChapter.color} 0%, ${currentChapter.color}80 50%, ${chapters[(activeChapter + 1) % 3].color}80 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {currentChapter.prefix} {currentChapter.word}
              </motion.div>

              {/* Row 3: Solid type */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-2xl lg:text-3xl font-semibold text-[var(--ink)]"
              >
                {currentChapter.description.slice(0, 80)}…
              </motion.div>

              {/* Row 4: Serif italic accent */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg lg:text-xl font-serif italic text-[var(--muted)]"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                "{currentChapter.word.toLowerCase()} is not a label—it's a practice."
              </motion.div>

              {/* Row 5: Small monospace labels */}
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-2 text-xs font-mono text-[var(--muted)] uppercase tracking-wider"
              >
                {["Ingest", "Process", "Store", "Serve", "Observe"].map((label) => (
                  <span
                    key={label}
                    className="px-2 py-0.5 rounded"
                    style={{
                      background: currentChapter.bgColor,
                      border: `1px solid ${currentChapter.borderColor}`,
                    }}
                  >
                    {label}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Tabs & Progress Bar - Bottom */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
        <div className="flex flex-col items-center gap-4">
          {/* Chapter Tabs */}
          <div className="flex gap-2" role="tablist">
            {chapters.map((ch, i) => (
              <button
                key={ch.id}
                role="tab"
                aria-selected={i === activeChapter}
                onClick={() => setActiveChapter(i)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === activeChapter
                    ? "text-[var(--page-bg)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
                style={{
                  background: i === activeChapter ? ch.color : "transparent",
                  border: i === activeChapter ? "none" : `1px solid ${ch.borderColor}`,
                }}
              >
                {ch.word}
              </button>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-64 h-1 rounded-full bg-[var(--line)]/30 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${chapters[0].color}, ${chapters[1].color}, ${chapters[2].color})`,
              }}
              animate={{
                width: `${((activeChapter + 1) / chapters.length) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}