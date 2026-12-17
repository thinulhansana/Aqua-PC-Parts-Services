"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const roles = [
  {
    id: "data-engineer",
    title: "Data Engineer",
    focus: "Pipeline architecture, streaming analytics, data contracts, observability",
    period: "2021 — Present",
    icon: "database",
    color: "#ff7a59",
  },
  {
    id: "web-designer",
    title: "Web Designer",
    focus: "Design systems, motion choreography, accessibility, typography, component architecture",
    period: "2019 — Present",
    icon: "layout",
    color: "#b9a3ff",
  },
  {
    id: "studio-founder",
    title: "Studio Founder",
    focus: "Product strategy, client relationships, team building, sustainable pace, profitable growth",
    period: "2022 — Present",
    icon: "building",
    color: "#d7ff3a",
  },
];

const milestones = [
  {
    id: "first-client",
    date: "Mar 2019",
    title: "First paid client",
    description: "A local bakery needed a site. $500. I hand-coded it in a weekend.",
    type: "win",
  },
  {
    id: "first-data-role",
    date: "Jan 2021",
    title: "First data engineering role",
    description: "Joined a Series B startup. Built pipelines that processed 2TB/day.",
    type: "win",
  },
  {
    id: "studio-launch",
    date: "Jun 2022",
    title: "Launched studio",
    description: "Left full-time. Signed 3 clients in month one. Haven't looked back.",
    type: "win",
  },
  {
    id: "first-speak",
    date: "Oct 2023",
    title: "First conference talk",
    description: "Spoke at React Summit on motion accessibility. 400+ attendees.",
    type: "win",
  },
  {
    id: "design-system-v1",
    date: "Feb 2024",
    title: "Shipped design system v1",
    description: "Internal tool used across 5 products. 12 contributors. Zero regression bugs.",
    type: "win",
  },
  {
    id: "pipeline-award",
    date: "Jun 2024",
    title: "Pipeline of the Year",
    description: "Internal recognition for the observability platform. Saved $120k/yr.",
    type: "meaning",
  },
  {
    id: "mentee-hired",
    date: "Sep 2024",
    title: "First mentee hired",
    description: "A junior I mentored landed a senior role at a unicorn. Proudest moment.",
    type: "meaning",
  },
  {
    id: "profitability",
    date: "Dec 2024",
    title: "Studio profitable Year 2",
    description: "Crossed 6-figure ARR. 4-day work weeks. Team of 3. Sustainable.",
    type: "meaning",
  },
];

export default function Journey({ setMotionEnabled }) {
  const [openMilestone, setOpenMilestone] = useState(null);
  const [activeRole, setActiveRole] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="journey"
      className="py-24 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
            Journey
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.1] mb-6">
            Roles I play.<br />
            <span className="text-[var(--coral)]">Milestones that matter.</span>
          </h2>
          <p className="text-lg text-[var(--muted)] max-w-2xl">
            Not a timeline. A collection of choices and the moments that defined them.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Roles Accordion */}
          <div className="space-y-4">
            {roles.map((role, i) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <details className="card group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: `${role.color}15`, border: `1px solid ${role.color}30`, color: role.color }}>
                        <i className={`ph ph-${role.icon}`} style="font-size: 24px;"></i>
                      </div>
                      <div>
                        <p className="text-caption1 font-semibold text-[var(--muted)] uppercase tracking-wider">
                          {role.period}
                        </p>
                        <h3 className="text-h5 font-bold text-[var(--ink)]">{role.title}</h3>
                      </div>
                    </div>
                    <i className="ph ph-caret-down text-h5 transition-transform duration-300 group-open:rotate-180" style="color: var(--color-text-muted);"></i>
                  </summary>
                  <div className="px-6 pb-6 text-body5 leading-relaxed" style="color: var(--color-text-muted);">
                    {role.focus}
                  </div>
                </details>
              </motion.div>
            ))}
          </div>

          {/* Right: Milestones */}
          <div>
            <div className="mb-8">
              <p className="text-caption1 font-semibold uppercase tracking-widest text-[var(--muted)] mb-2">
                Little wins. Big meaning.
              </p>
              <h3 className="text-h4 font-bold text-[var(--ink)]">
                Milestones
              </h3>
            </div>

            <div className="space-y-3">
              {milestones.map((m, i) => (
                <motion.button
                  key={m.id}
                  onClick={() => setOpenMilestone(openMilestone === m.id ? null : m.id)}
                  className="w-full text-left p-4 rounded-xl transition-all group"
                  style={{
                    background: openMilestone === m.id
                      ? `linear-gradient(135deg, ${m.color}15, ${m.color}08)`
                      : "var(--panel-bg)",
                    border: openMilestone === m.id
                      ? `2px solid ${m.color}`
                      : "1px solid var(--line)/20",
                  }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${m.color}15`, border: `1px solid ${m.color}30`, color: m.color }}>
                        <i className={`ph ph-${m.type === "win" ? "trophy" : "heart"}`} style="font-size: 20px;"></i>
                      </div>
                      <div>
                        <p className="text-caption1 font-semibold text-[var(--muted)] uppercase tracking-wider">
                          {m.date}
                        </p>
                        <h4 className="text-body4 font-bold text-[var(--ink)]">{m.title}</h4>
                      </div>
                    </div>
                    <motion.div
                      className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${m.color}15`, border: `1px solid ${m.color}30`, color: m.color }}
                      animate={{ rotate: openMilestone === m.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <i className="ph ph-caret-down" style="font-size: 18px;"></i>
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {openMilestone === m.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t"
                        style={{ borderColor: "var(--line)/20" }}
                      >
                        <p className="text-body5 leading-relaxed" style="color: var(--color-text-muted);">
                          {m.description}
                        </p>
                        <p className="text-caption1 mt-3 font-semibold" style="color: var(--color-text-muted);">
                          Type: {m.type === "win" ? "A win" : "Big meaning"}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Screen-reader only list (Section 5 requirement) */}
        <nav className="sr-only" aria-label="Journey chapters">
          <ul>
            {roles.map(role => (
              <li key={role.id}>{role.title} — {role.period}</li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}