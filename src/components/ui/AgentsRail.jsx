"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

const agents = [
  {
    id: "data-quality",
    name: "Data Quality Agent",
    description: "Monitors pipeline health, alerts on schema drift, and suggests remediation actions.",
    icon: "shield-check",
    color: "#ff7a59",
    link: "#",
  },
  {
    id: "cost-optimizer",
    name: "Cost Optimizer",
    description: "Analyzes query patterns, recommends partition strategies, and cuts warehouse spend by 30%+.",
    icon: "dollar-sign",
    color: "#d7ff3a",
    link: "#",
  },
  {
    id: "schema-guardian",
    name: "Schema Guardian",
    description: "Enforces contracts across producers/consumers, blocks breaking changes, generates migration diffs.",
    icon: "git-branch",
    color: "#b9a3ff",
    link: "#",
  },
  {
    id: "perf-tuner",
    name: "Performance Tuner",
    description: "Profiles slow queries, suggests indexes, rewrites execution plans, and validates improvements.",
    icon: "zap",
    color: "#ffb38a",
    link: "#",
  },
  {
    id: "doc-writer",
    name: "Documentation Writer",
    description: "Generates ERDs, data dictionaries, and runbooks from live metadata — always in sync.",
    icon: "file-text",
    color: "#a59eae",
    link: "#",
  },
  {
    id: "incident-responder",
    name: "Incident Responder",
    description: "Correlates alerts, traces root cause through lineage, and drafts postmortems automatically.",
    icon: "alert-triangle",
    color: "#ff7a59",
    link: "#",
  },
];

export default function AgentsRail({ setMotionEnabled }) {
  const [isPaused, setIsPaused] = useState(false);
  const [scrollDirection, setScrollDirection] = useState(1);
  const railRef = useRef(null);
  const { ref, inView } = useInView({ threshold: 0.1 });
  const lastScrollRef = useRef(0);

  // Auto-scroll when motion is on, in view, and not paused
  useEffect(() => {
    if (!setMotionEnabled || !setMotionEnabled() || isPaused || !inView || !railRef.current) return;

    const rail = railRef.current;
    let animationId;

    const autoScroll = () => {
      const scrollAmount = scrollDirection * 0.5;
      rail.scrollLeft += scrollAmount;

      // Reverse at edges
      if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 10) {
        setScrollDirection(-1);
      } else if (rail.scrollLeft <= 10) {
        setScrollDirection(1);
      }

      animationId = requestAnimationFrame(autoScroll);
    };

    animationId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationId);
  }, [setMotionEnabled, isPaused, inView, scrollDirection]);

  // Pause on hover/focus
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleEnter = () => setIsPaused(true);
    const handleLeave = () => setIsPaused(false);

    rail.addEventListener("mouseenter", handleEnter);
    rail.addEventListener("mouseleave", handleLeave);
    rail.addEventListener("focusin", handleEnter);
    rail.addEventListener("focusout", handleLeave);

    return () => {
      rail.removeEventListener("mouseenter", handleEnter);
      rail.removeEventListener("mouseleave", handleLeave);
      rail.removeEventListener("focusin", handleEnter);
      rail.removeEventListener("focusout", handleLeave);
    };
  }, []);

  // Track scroll direction for natural reversal
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleScroll = () => {
      const currentScroll = rail.scrollLeft;
      if (currentScroll > lastScrollRef.current) {
        setScrollDirection(1);
      } else if (currentScroll < lastScrollRef.current) {
        setScrollDirection(-1);
      }
      lastScrollRef.current = currentScroll;
    };

    rail.addEventListener("scroll", handleScroll, { passive: true });
    return () => rail.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="agents-rail"
      className="py-24 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-2">
                Agents rail
              </p>
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)]">
                Autonomous agents
              </h2>
            </div>
            {/* Pause/Play Toggle */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="rounded-full bg-[var(--page-bg)] border border-[var(--line)]/30 px-4 py-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--coral)]/50 transition-colors"
              aria-label={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
            >
              {isPaused ? "▶ Play" : "❚❚ Pause"}
            </button>
          </div>
          <p className="text-[var(--muted)] text-lg max-w-2xl">
            On wide screens with Motion on, the section pins while cards slide sideways with scroll.
            Otherwise it's a native swipe row with snap.
          </p>
        </header>

        {/* Cards Rail */}
        <div
          ref={railRef}
          className="relative"
          style={{
            minHeight: "400px",
          }}
        >
          {/* Pinned indicator (only visible when pinned) */}
          <div className="absolute top-4 left-6 z-10 pointer-events-none">
            <motion.span
              className="px-3 py-1 rounded-full text-xs font-mono"
              style={{ background: "#ff7a59", color: "#0e0b12" }}
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              PINNED
            </motion.span>
          </div>

          {/* Cards Container */}
          <div
            ref={railRef}
            className="flex gap-4 pb-8 snap-x"
            style={{
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
              paddingBottom: "1rem",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            onWheel={(e) => {
              if (e.deltaY !== 0) {
                e.currentTarget.scrollLeft += e.deltaY;
                e.preventDefault();
              }
            }}
          >
            {agents.map((agent) => (
              <motion.article
                key={agent.id}
                className="relative flex-shrink-0 snap-center w-[320px] lg:w-[360px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ scrollSnapAlign: "center" }}
              >
                <div className="rounded-2xl p-6 h-full bg-[var(--page-bg)] border transition-all"
                  style={{ borderColor: "var(--line)/20" }}
                >
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${agent.color}15`, border: `1px solid ${agent.color}30`, color: agent.color }}>
                    <span className="text-2xl">{agent.icon}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                    {agent.name}
                  </h3>

                  <p className="text-[var(--muted)] leading-relaxed mb-6">
                    {agent.description}
                  </p>

                  <motion.a
                    href={agent.link}
                    className="inline-flex items-center gap-2 text-sm font-medium"
                    style={{ color: agent.color }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View agent
                    <motion.span
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: `${agent.color}15`, border: `1px solid ${agent.color}30` }}
                      whileHover={{ rotate: 180 }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>
              </motion.article>
            ))}

            {/* "See All" Card */}
            <motion.article
              className="relative flex-shrink-0 snap-center w-[320px] lg:w-[360px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ scrollSnapAlign: "center" }}
            >
              <a
                href="#"
                className="relative flex flex-col items-center justify-center h-full p-8 text-center bg-[var(--page-bg)] border rounded-2xl"
                style={{ borderColor: "var(--line)/20", borderStyle: "dashed" }}
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "var(--line)/20", border: "2px dashed var(--line)/40", color: "var(--muted)" }}>
                  <span className="text-3xl">+</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                  View all agents
                </h3>
                <p className="text-[var(--muted)]">
                  {agents.length} agents and counting. New ones ship monthly.
                </p>
              </a>
            </motion.article>
          </div>

          {/* Scroll Gradient Fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none" style={{
            background: "linear-gradient(to right, var(--panel-bg), transparent)",
          }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none" style={{
            background: "linear-gradient(to left, var(--panel-bg), transparent)",
          }} />
        </div>

        {/* Scroll Indicator */}
        <p className="mt-8 text-center text-sm text-[var(--muted)]/60">
          Swipe or scroll horizontally · Cards snap to center
        </p>
      </div>
    </section>
  );
}