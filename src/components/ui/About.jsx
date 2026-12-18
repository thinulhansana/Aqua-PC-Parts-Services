"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";

const processSteps = [
  { number: "01", title: "Discover", description: "Understand the problem space, constraints, and success metrics through deep stakeholder conversations." },
  { number: "02", title: "Architect", description: "Design the system: data models, API contracts, component hierarchy, and motion choreography." },
  { number: "03", title: "Build", description: "Write production-grade code with tests, types, and observability baked in from day one." },
  { number: "04", title: "Validate", description: "Ship behind flags, measure real usage, iterate fast. No theater—only evidence." },
  { number: "05", title: "Handoff", description: "Documentation, runbooks, and team enablement so the system lives beyond the launch." },
];

const toolkit = [
  { category: "Languages", tools: ["TypeScript", "Python", "SQL", "Rust"] },
  { category: "Frontend", tools: ["React", "Next.js", "Framer Motion", "Tailwind"] },
  { category: "Data", tools: ["Kafka", "Spark", "ClickHouse", "PostgreSQL", "dbt"] },
  { category: "Cloud", tools: ["Cloudflare", "AWS", "Docker", "Terraform"] },
  { category: "Design", tools: ["Figma", "Principle", "Storybook", "TypeScript"] },
];

const roles = [
  "Data Engineer",
  "Frontend Engineer",
  "Design Systems Engineer",
  "Product Builder",
  "Technical Writer",
];

export default function About({ setMotionEnabled }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Headline */}
        <header className="mb-16 text-center">
          <p className="text-[var(--muted)] text-sm uppercase tracking-widest mb-4">
            About
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.1]">
            I engineer systems.<br />
            <span className="text-[var(--coral)]">I design experiences.</span>
          </h2>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Bio & Roles */}
          <div>
            <p className="text-lg text-[var(--muted)] leading-relaxed mb-8">
              I'm a creative technologist who refuses to choose between disciplines.
              Whether it's a petabyte-scale data platform, a motion-rich design system,
              or a product that ships every Friday—the craft is the same: clarity,
              care, and code that lasts.
            </p>

            <p className="text-lg text-[var(--muted)] leading-relaxed mb-12">
              Currently building at the intersection of data and design.
              Previously shipped internal platforms at scale, open-source tooling
              used by thousands, and products that users genuinely love.
            </p>

            {/* Roles */}
            <div className="mb-12">
              <h3 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-4">
                Roles I play
              </h3>
              <div className="flex flex-wrap gap-2">
                {roles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1.5 rounded-full text-sm font-medium bg-[var(--page-bg)] border border-[var(--line)]/30 text-[var(--ink)]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Toolkit */}
            <div>
              <h3 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-4">
                Toolkit
              </h3>
              <div className="space-y-3">
                {toolkit.map((group) => (
                  <div key={group.category} className="flex flex-wrap gap-2">
                    <span className="w-28 shrink-0 text-xs font-medium text-[var(--muted)] uppercase tracking-wider">
                      {group.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded text-xs font-mono text-[var(--muted)] bg-[var(--page-bg)] border border-[var(--line)]/20"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Process & Quote */}
          <div>
            {/* Five-step Process with Self-Drawing Line */}
            <div className="relative">
              <h3 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-8">
                How I work
              </h3>

              {/* Vertical Line */}
              <motion.svg
                className="absolute left-[30px] top-0 bottom-0 w-1"
                viewBox="0 0 1 100"
                preserveAspectRatio="none"
                style={{ pointerEvents: "none" }}
              >
                <motion.path
                  d="M0.5,0 L0.5,100"
                  stroke="var(--line)/30"
                  strokeWidth="1"
                  strokeDasharray="8 12"
                  className="absolute inset-0"
                />
                <motion.path
                  d="M0.5,0 L0.5,100"
                  stroke="url(#process-gradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: inView ? 1 : 0 }}
                  transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <defs>
                    <linearGradient id="process-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ff7a59" />
                      <stop offset="100%" stopColor="#b9a3ff" />
                    </linearGradient>
                  </defs>
                </motion.path>
              </motion.svg>

              {/* Step Nodes */}
              <div className="relative pl-14 space-y-10">
                {processSteps.map((step, i) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    {/* Circle on line */}
                    <div className="absolute left-[19px] top-0 w-3 h-3 rounded-full border-2 flex items-center justify-center" style={{ borderColor: "var(--line)/30", background: "var(--page-bg)" }}>
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: i * 0.15 + 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{ background: "linear-gradient(100deg, #ff7a59, #b9a3ff)" }}
                      />
                    </div>

                    <div className="ml-10">
                      <div className="flex items-baseline gap-3 mb-1">
                        <span className="text-2xl font-extrabold text-[var(--ink)]" style={{ fontFamily: "'Archivo', sans-serif" }}>
                          {step.number}
                        </span>
                        <h4 className="text-xl font-bold text-[var(--ink)]">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-[var(--muted)] leading-relaxed ml-10">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quote Panel */}
            <motion.div
              className="mt-16 rounded-3xl p-8 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: "linear-gradient(135deg, rgba(255,122,89,0.08) 0%, rgba(185,163,255,0.08) 100%)",
                border: "1px solid rgba(255,122,89,0.2)",
              }}
            >
              <div className="absolute inset-0 pointer-events-none opacity-5">
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl" style={{ background: "#ff7a59" }} />
                <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full blur-3xl" style={{ background: "#b9a3ff" }} />
              </div>

              <blockquote className="relative z-10">
                <p className="text-2xl lg:text-3xl font-serif italic text-[var(--ink)] leading-relaxed mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
                  "The best systems are invisible. The best design goes unnoticed. The best code reads like prose."
                </p>
                <footer className="flex items-center gap-3 text-[var(--muted)]">
                  <div className="w-8 h-1 rounded" style={{ background: "linear-gradient(100deg, #ff7a59, #b9a3ff)" }} />
                  <cite className="not-italic font-medium">— Alex River Chen</cite>
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}