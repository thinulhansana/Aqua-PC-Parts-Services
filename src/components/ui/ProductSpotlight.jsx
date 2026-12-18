"use client";

import { useState, useEffect, useRef, useInView } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    icon: "🔍",
    title: "Real-time Schema Validation",
    description: "Catches breaking changes before they hit production with automated contract testing.",
  },
  {
    icon: "📊",
    title: "Lineage Visualization",
    description: "End-to-end data flow graphs with impact analysis for every schema change.",
  },
  {
    icon: "⚡",
    title: "Automated Migration Generation",
    description: "Generates idempotent migration scripts from schema diffs with rollback support.",
  },
  {
    icon: "🔔",
    title: "Smart Alerting",
    description: "Context-aware alerts with runbook links — no more 3 AM mystery pages.",
  },
  {
    icon: "🔐",
    title: "Access Governance",
    description: "Column-level policies with automated review cycles and audit trails.",
  },
];

const phoneFrames = [
  { label: "Scan", description: "Camera detects plate", color: "#ff7a59" },
  { label: "Detect", description: "ML model identifies regions", color: "#ffb38a" },
  { label: "Analyze", description: "Nutrition facts computed", color: "#b9a3ff" },
  { label: "Log", description: "Entry saved to journal", color: "#d7ff3a" },
];

export default function ProductSpotlight({ setMotionEnabled }) {
  const [inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [scanProgress, setScanProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const animationRef = useRef(null);

  // Scan animation loop (only when in view and motion on)
  useEffect(() => {
    if (!inView || !setMotionEnabled || !setMotionEnabled()) return;

    const animate = () => {
      setScanProgress((prev) => {
        const next = prev + 0.5;
        if (next >= 100) {
          setCurrentFrame((f) => (f + 1) % phoneFrames.length);
          return 0;
        }
        return next;
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [inView, setMotionEnabled]);

  return (
    <section
      id="product-spotlight"
      className="py-24 bg-[var(--page-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
            Product spotlight
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.1] mb-6">
            Schema Guardian
          </h2>
          <p className="text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
            The product I'm building: a schema registry with teeth. Contracts that
            enforce themselves, migrations that write themselves, and governance
            that doesn't get in the way.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Features */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-8">
              What it does
            </h3>
            <div className="space-y-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-2xl"
                    style={{ background: "linear-gradient(135deg, rgba(255,122,89,0.15), rgba(185,163,255,0.15))", border: "1px solid var(--line)/20" }}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--ink)] mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-[var(--muted)] text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              className="mt-12 p-6 rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              style={{
                background: "linear-gradient(135deg, rgba(255,122,89,0.08), rgba(185,163,255,0.08))",
                border: "1px solid rgba(255,122,89,0.2)",
              }}
            >
              <h4 className="font-bold text-[var(--ink)] mb-2">
                Early access opens Q2 2026
              </h4>
              <p className="text-[var(--muted)] text-sm mb-4">
                Join the waitlist for priority onboarding and founding-member pricing.
              </p>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm"
                style={{ background: "linear-gradient(100deg, #ff7a59, #b9a3ff)", color: "#0e0b12" }}>
                Join Waitlist
                <span>→</span>
              </button>
            </motion.div>
          </div>

          {/* Right: CSS-only Phone Demo */}
          <div className="relative">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              {/* Phone Frame */}
              <div className="relative aspect-[9/19.5] max-w-xs mx-auto"
                style={{
                  background: "linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)",
                  borderRadius: "2.5rem",
                  border: "8px solid #1a1a2e",
                  boxShadow: "0 0 0 4px #2a2a4a, 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-5 rounded-b-xl"
                  style={{ background: "#0a0a12", zIndex: 10 }} />

                {/* Screen Content */}
                <div className="absolute inset-4 overflow-hidden rounded-[2rem]"
                  style={{ background: "#0a0a12" }}>

                  {/* Camera Viewfinder */}
                  <div className="relative h-full flex flex-col items-center justify-center">
                    {/* Plate Image (Concept) */}
                    <div className="relative w-[80%] aspect-square mx-auto mt-8 rounded-xl overflow-hidden"
                      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #0f0f1a 100%)", border: "1px solid rgba(255,255,255,0.05)" }}>

                      {/* Plate placeholder */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-[var(--muted)]/50">
                          <div className="text-6xl mb-2">🍽️</div>
                          <div className="text-xs">Plate Detection Area</div>
                        </div>
                      </div>

                      {/* Scan Line - CSS Only Animation */}
                      <motion.div
                        className="absolute left-0 right-0 h-1 pointer-events-none"
                        style={{
                          background: "linear-gradient(90deg, transparent, #ff7a59, transparent)",
                          boxShadow: "0 0 20px rgba(255,122,89,0.8)",
                          top: `${scanProgress}%`,
                        }}
                        animate={{ top: ["0%", "100%"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      />

                      {/* Detection Boxes */}
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      >
                        <div className="absolute top-[20%] left-[15%] w-[30%] h-[25%] rounded border-2"
                          style={{ borderColor: "#ff7a59", boxShadow: "0 0 10px rgba(255,122,89,0.5)" }} />
                        <div className="absolute top-[45%] right-[10%] w-[25%] h-[20%] rounded border-2"
                          style={{ borderColor: "#b9a3ff", boxShadow: "0 0 10px rgba(185,163,255,0.5)" }} />
                        <div className="absolute bottom-[15%] left-[20%] w-[35%] h-[15%] rounded border-2"
                          style={{ borderColor: "#d7ff3a", boxShadow: "0 0 10px rgba(215,255,58,0.5)" }} />
                      </motion.div>

                      {/* Filling Rings (Corner Indicators) */}
                      {[
                        { top: "10%", left: "10%", color: "#ff7a59", delay: 0 },
                        { top: "10%", right: "10%", color: "#ffb38a", delay: 0.5 },
                        { bottom: "10%", left: "10%", color: "#b9a3ff", delay: 1 },
                        { bottom: "10%", right: "10%", color: "#d7ff3a", delay: 1.5 },
                      ].map((pos, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-8 h-8 rounded-full border-2"
                          style={{
                            ...pos,
                            borderColor: pos.color,
                            borderTopColor: "transparent",
                          }}
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 2, repeat: Infinity, delay: pos.delay, ease: "linear" }}
                        />
                      ))}
                    </div>

                    {/* Status Bar */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-[var(--muted)]">
                      <motion.span
                        className="flex items-center gap-1"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: phoneFrames[currentFrame].color }} />
                        {phoneFrames[currentFrame].label}
                      </motion.span>
                    </div>
                  </div>
                </div>

                {/* Phone Bottom Indicator */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full"
                  style={{ background: "rgba(255,255,255,0.2)" }} />
              </div>

              {/* Caption */}
              <p className="mt-6 text-center text-sm text-[var(--muted)] italic">
                Concept illustration — real screenshots replace placeholder frames when supplied.
              </p>

              {/* Feature indicators below phone */}
              <div className="mt-10 grid grid-cols-2 gap-4 max-w-sm mx-auto">
                {phoneFrames.map((frame, i) => (
                  <motion.div
                    key={frame.label}
                    className="p-3 rounded-xl text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    style={{ background: `rgba(${hexToRgb(frame.color).join(", ")}, 0.1)`, border: `1px solid ${frame.color}30` }}
                  >
                    <div className="w-2 h-2 rounded-full mx-auto mb-2" style={{ background: frame.color }} />
                    <div className="text-xs font-medium text-[var(--ink)]">{frame.label}</div>
                    <div className="text-[10px] text-[var(--muted)]">{frame.description}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper to convert hex to RGB
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16)
  ] : [0, 0, 0];
}