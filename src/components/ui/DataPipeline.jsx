"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stages = [
  {
    id: "ingest",
    label: "Ingest",
    tool: "Kafka Connect",
    description: "Reliable source connectors with exactly-once semantics and schema registry enforcement.",
    position: { x: 10, y: 50 },
    color: "#ff7a59",
  },
  {
    id: "process",
    label: "Process",
    tool: "Spark Streaming",
    description: "Exactly-once transformations, watermarking, and late-data handling with stateful ops.",
    position: { x: 30, y: 30 },
    color: "#ffb38a",
  },
  {
    id: "store",
    label: "Store",
    tool: "ClickHouse",
    description: "Columnar storage with materialized views, TTL policies, and vectorized query execution.",
    position: { x: 50, y: 50 },
    color: "#b9a3ff",
  },
  {
    id: "serve",
    label: "Serve",
    tool: "GraphQL + REST",
    description: "Unified API layer with persisted queries, caching, and real-time subscriptions.",
    position: { x: 70, y: 30 },
    color: "#d7ff3a",
  },
  {
    id: "orchestrate",
    label: "Orchestrate",
    tool: "Airflow + dbt",
    description: "DAG-based scheduling, data contracts, lineage tracking, and automated quality gates.",
    position: { x: 50, y: 10 },
    color: "#ff7a59",
  },
];

const sourceNodes = [
  { id: "api", label: "APIs", position: { x: 5, y: 55 } },
  { id: "db", label: "Databases", position: { x: 5, y: 45 } },
  { id: "events", label: "Event Streams", position: { x: 5, y: 35 } },
  { id: "files", label: "Object Storage", position: { x: 5, y: 25 } },
];

export default function DataPipeline({ setMotionEnabled }) {
  const [activeStage, setActiveStage] = useState("orchestrate");
  const [hoveredStage, setHoveredStage] = useState(null);
  const containerRef = useRef(null);
  const cycleTimerRef = useRef(null);

  // Auto-cycle stages when in view
  useEffect(() => {
    if (!setMotionEnabled || !setMotionEnabled()) return;

    const cycleStages = () => {
      const stageIds = stages.map(s => s.id);
      const currentIndex = stageIds.indexOf(activeStage);
      const nextIndex = (currentIndex + 1) % stageIds.length;
      setActiveStage(stageIds[nextIndex]);
    };

    cycleTimerRef.current = setInterval(cycleStages, 3600);
    return () => clearInterval(cycleTimerRef.current);
  }, [activeStage, setMotionEnabled]);

  // Pause on hover/focus
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseEnter = () => clearInterval(cycleTimerRef.current);
    const handleMouseLeave = () => {
      if (setMotionEnabled?.()) {
        cycleTimerRef.current = setInterval(() => {
          const stageIds = stages.map(s => s.id);
          const currentIndex = stageIds.indexOf(activeStage);
          const nextIndex = (currentIndex + 1) % stageIds.length;
          setActiveStage(stageIds[nextIndex]);
        }, 3600);
      }
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("focusin", handleMouseEnter);
    container.addEventListener("focusout", handleMouseLeave);

    return () => {
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("focusin", handleMouseEnter);
      container.removeEventListener("focusout", handleMouseLeave);
      clearInterval(cycleTimerRef.current);
    };
  }, [activeStage, setMotionEnabled]);

  // Responsive layout
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const getStagePosition = (stage) => {
    if (isMobile) {
      // Vertical layout for mobile
      const stageIndex = stages.findIndex(s => s.id === stage.id);
      return { top: `${15 + stageIndex * 18}%`, left: "50%" };
    }
    return { top: `${stage.position.y}%`, left: `${stage.position.x}%` };
  };

  const getSourcePosition = (source) => {
    if (isMobile) {
      const sourceIndex = sourceNodes.findIndex(s => s.id === source.id);
      return { top: `${15 + sourceIndex * 18}%`, left: "10%" };
    }
    return { top: `${source.position.y}%`, left: `${source.position.x}%` };
  };

  const activeStageData = stages.find(s => s.id === activeStage);

  return (
    <section
      id="data-pipeline"
      className="py-24 bg-[var(--page-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-12 text-center">
          <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
            Data that flows
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] mb-4">
            A diagram card next to an accordion of five stages
          </h2>
          <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto">
            Ingest, Process, Store, Serve, Orchestrate — each with its tool and one sentence.
          </p>
        </header>

        <div ref={containerRef} className="relative" style={{ minHeight: isMobile ? "600px" : "500px" }}>
          {/* Diagram Canvas */}
          <div className="relative w-full" style={{ height: isMobile ? "500px" : "400px" }}>
            {/* Orchestrator Bar (Top) */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-full h-px pointer-events-none"
              style={{ top: isMobile ? "8%" : "10%" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="absolute left-0 right-0 top-0 bottom-0" style={{
                background: "linear-gradient(90deg, transparent 0%, var(--line)/20 10%, var(--line)/20 90%, transparent 100%)",
              }} />
              {/* Drop lines from orchestrator to stages */}
              {stages.filter(s => s.id !== "orchestrate").map((stage) => (
                <motion.div
                  key={stage.id}
                  className="absolute w-px"
                  style={{
                    left: isMobile ? "50%" : `${stage.position.x}%`,
                    top: isMobile ? "8%" : "10%",
                    height: isMobile ? `${stages.findIndex(s => s.id === stage.id) * 18 + 10}%` : `${stage.position.y - 10}%`,
                    transform: isMobile ? "translateX(-50%)" : "translateX(-50%)",
                    background: activeStage === "orchestrate"
                      ? "linear-gradient(to bottom, #ff7a59, #b9a3ff)"
                      : "var(--line)/20",
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin: "top center",
                    transform: isMobile ? "translateX(-50%)" : "translateX(-50%)",
                  }}
                />
              ))}
            </motion.div>

            {/* Source Nodes (Left) */}
            <div className="absolute left-0 top-0 bottom-0 w-[15%] pointer-events-none" style={{ left: isMobile ? "10%" : "5%" }}>
              {sourceNodes.map((source) => (
                <motion.div
                  key={source.id}
                  className="absolute w-24 text-center"
                  style={{
                    left: 0,
                    top: getSourcePosition(source).top,
                    transform: "translateX(-50%)",
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  <div className="w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center text-xs font-medium text-[var(--ink)]"
                    style={{ background: "rgba(255,122,89,0.15)", border: "1px solid rgba(255,122,89,0.3)" }}>
                    ◉
                  </div>
                  <span className="text-xs font-medium text-[var(--muted)] uppercase tracking-wider">{source.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Source feed lines to Ingest */}
            <motion.div
              className="absolute w-px pointer-events-none"
              style={{
                left: isMobile ? "10%" : "8%",
                top: isMobile ? "15%" : "25%",
                height: isMobile ? "35%" : "25%",
                background: "linear-gradient(to bottom, transparent, var(--line)/20)",
              }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{ transformOrigin: "top center" }}
            />

            {/* Stage Boxes */}
            <div className="absolute left-0 right-0 top-0 bottom-0" style={{ left: isMobile ? "25%" : "15%" }}>
              {stages.filter(s => s.id !== "orchestrate").map((stage) => {
                const isActive = activeStage === stage.id;
                const isHovered = hoveredStage === stage.id;
                return (
                  <motion.div
                    key={stage.id}
                    className="absolute pointer-events-none"
                    style={{
                      left: isMobile ? "0" : `${stage.position.x}%`,
                      top: getStagePosition(stage).top,
                      transform: isMobile ? "translateX(0)" : "translateX(-50%)",
                      width: isMobile ? "100%" : "auto",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    {/* Source line to stage */}
                    <motion.div
                      className="absolute w-px"
                      style={{
                        left: isMobile ? "50%" : "-15%",
                        top: isMobile ? "-15%" : "-25%",
                        height: isMobile ? "15%" : "25%",
                        background: "linear-gradient(to bottom, transparent, var(--line)/20)",
                      }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      style={{ transformOrigin: "top center" }}
                    />

                    {/* Stage Box */}
                    <div
                      className="relative w-[220px]"
                      style={{ marginLeft: isMobile ? "0" : "0" }}
                    >
                      <motion.div
                        className="rounded-2xl p-4 relative"
                        style={{
                          background: isActive ? `linear-gradient(135deg, ${stage.color}15, ${stage.color}08)` : "var(--panel-bg)",
                          border: isActive ? `2px solid ${stage.color}` : "1px solid var(--line)/20",
                          boxShadow: isActive ? `0 0 40px ${stage.color}30` : "none",
                        }}
                        whileHover={{ scale: 1.02 }}
                        onMouseEnter={() => setHoveredStage(stage.id)}
                        onMouseLeave={() => setHoveredStage(null)}
                      >
                        {/* Header */}
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                            style={{ background: `${stage.color}15`, border: `1px solid ${stage.color}30`, color: stage.color }}>
                            ◉
                          </div>
                          <div>
                            <span className="text-xs font-medium text-[var(--muted)] uppercase tracking-wider block mb-1">
                              Stage
                            </span>
                            <h3 className="text-lg font-bold text-[var(--ink)]">{stage.label}</h3>
                          </div>
                          {isActive && (
                            <motion.span
                              className="ml-auto px-2 py-0.5 rounded-full text-xs font-bold"
                              style={{ background: stage.color, color: "#0e0b12" }}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                              ACTIVE
                            </motion.span>
                          )}
                        </div>

                        {/* Tool */}
                        <div className="mb-3">
                          <span className="text-xs font-medium text-[var(--muted)] uppercase tracking-wider block mb-1">
                            Tool
                          </span>
                          <p className="font-mono text-sm text-[var(--ink)]">{stage.tool}</p>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-[var(--muted)] leading-relaxed">
                          {stage.description}
                        </p>

                        {/* Glowing packets traveling */}
                        <div className="absolute right-4 top-4 w-6 h-6 pointer-events-none">
                          <motion.div
                            className="absolute inset-0 rounded-full"
                            style={{
                              background: `radial-gradient(circle, ${stage.color}80, transparent 70%)`,
                              filter: "blur(4px)",
                            }}
                            animate={{
                              scale: [0.5, 1.5, 0.5],
                              opacity: [0, 0.6, 0],
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                          />
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Lines connecting stages (right side) */}
            <div className="absolute right-0 top-0 bottom-0 w-[15%] pointer-events-none" style={{ right: isMobile ? "10%" : "5%" }}>
              {stages.filter((s, i) => i < stages.length - 1 && s.id !== "orchestrate").map((stage, i) => (
                <motion.div
                  key={stage.id}
                  className="absolute w-px"
                  style={{
                    right: 0,
                    top: getStagePosition(stage).top,
                    height: isMobile ? "18%" : "20%",
                    transform: "translateX(50%)",
                    background: "linear-gradient(to bottom, var(--line)/20, transparent)",
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  style={{ transformOrigin: "top center" }}
                />
              ))}
            </div>
          </div>

          {/* Accordion - Right Side */}
          <div className="mt-8 lg:mt-0 lg:ml-8 w-full lg:w-[350px]">
            <h3 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-6">
              Pipeline stages
            </h3>
            <div className="space-y-3">
              {stages.map((stage) => {
                const isActive = activeStage === stage.id;
                return (
                  <motion.button
                    key={stage.id}
                    onClick={() => setActiveStage(stage.id)}
                    className="w-full text-left p-4 rounded-xl transition-all"
                    style={{
                      background: isActive ? `linear-gradient(135deg, ${stage.color}15, ${stage.color}08)` : "var(--panel-bg)",
                      border: isActive ? `2px solid ${stage.color}` : "1px solid var(--line)/20",
                    }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: `${stage.color}15`, border: `1px solid ${stage.color}30`, color: stage.color }}>
                        <span className="text-lg">◉</span>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-[var(--muted)] uppercase tracking-wider block">
                          Stage
                        </span>
                        <span className="font-bold text-[var(--ink)]">{stage.label}</span>
                      </div>
                      {isActive && (
                        <motion.span
                          className="ml-auto px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{ background: stage.color, color: "#0e0b12" }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          LIVE
                        </motion.span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {stage.description}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-xs font-mono"
                        style={{ background: `${stage.color}15`, border: `1px solid ${stage.color}30`, color: stage.color }}>
                        {stage.tool}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: vertical packet animation note */}
        {isMobile && (
          <p className="mt-8 text-center text-sm text-[var(--muted)] italic">
            On phones the row turns vertical and the packets run downward.
          </p>
        )}
      </div>
    </section>
  );
}