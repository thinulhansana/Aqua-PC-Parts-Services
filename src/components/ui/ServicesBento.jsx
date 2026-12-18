"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    id: "data-platforms",
    title: "Data Platforms",
    description: "End-to-end pipelines: ingestion, transformation, storage, serving. Built for scale, observability, and developer experience.",
    icon: "database",
    color: "#ff7a59",
    bgColor: "rgba(255, 122, 89, 0.08)",
    borderColor: "rgba(255, 122, 89, 0.25)",
    tags: ["Kafka", "Spark", "Airflow", "ClickHouse"],
    preview: "/public/aqua-pc-parts/assets/parts/cpu-i3.webp",
    link: "#work",
    size: "large",
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description: "Typography, motion, color, and component libraries that scale across teams. Accessible by default, beautiful by design.",
    icon: "palette",
    color: "#b9a3ff",
    bgColor: "rgba(185, 163, 255, 0.08)",
    borderColor: "rgba(185, 163, 255, 0.25)",
    tags: ["Typography", "Motion", "React", "Storybook"],
    preview: "/public/aqua-pc-parts/assets/parts/gpu-prime.webp",
    link: "#work",
    size: "large",
  },
  {
    id: "product-dev",
    title: "Product Development",
    description: "From concept to production. Full-stack apps, APIs, and tools that ship. TypeScript, Next.js, and modern cloud infrastructure.",
    icon: "cube",
    color: "#d7ff3a",
    bgColor: "rgba(215, 255, 58, 0.08)",
    borderColor: "rgba(215, 255, 58, 0.25)",
    tags: ["Next.js", "TypeScript", "Cloudflare", "PostgreSQL"],
    preview: "/public/aqua-pc-parts/assets/parts/motherboards.webp",
    link: "#work",
    size: "medium",
  },
  {
    id: "technical-writing",
    title: "Technical Writing",
    description: "Documentation, guides, and architectural decision records that teams actually read. Clear, concise, and maintained.",
    icon: "file-text",
    color: "#ffb38a",
    bgColor: "rgba(255, 179, 138, 0.08)",
    borderColor: "rgba(255, 179, 138, 0.25)",
    tags: ["MDX", "Docs", "API", "Guides"],
    preview: "/public/aqua-pc-parts/assets/parts/ram-desktop.webp",
    link: "#work",
    size: "medium",
  },
  {
    id: "consulting",
    title: "Consulting & Advisory",
    description: "Architecture reviews, performance audits, and team mentorship. Helping you make the right technical decisions early.",
    icon: "users",
    color: "#a59eae",
    bgColor: "rgba(165, 158, 174, 0.08)",
    borderColor: "rgba(165, 158, 174, 0.25)",
    tags: ["Architecture", "Performance", "Mentoring", "Reviews"],
    preview: "/public/aqua-pc-parts/assets/parts/ssd-nvme.webp",
    link: "#contact",
    size: "medium",
  },
];

export default function ServicesBento({ setMotionEnabled }) {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <section
      id="services"
      className="py-24 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            WHAT I BUILD
          </h2>
          <p className="text-[var(--muted)] text-lg mt-2">
            Five areas where I deliver value. Hover for a closer look.
          </p>
        </header>

        {/* Bento Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4"
          style={{
            gridTemplateAreas: `
              "data data design design design design design design design design design design"
              "data data design design design design design design design design design design"
              "product product product product devops devops devops devops writing writing writing writing"
              "product product product product devops devops devops devops writing writing writing writing"
              "consulting consulting consulting consulting consulting consulting consulting consulting consulting consulting consulting consulting"
            `,
          }}
        >
          {services.map((service) => {
            const isHovered = hoveredService === service.id;
            return (
              <motion.article
                key={service.id}
                className={`relative rounded-3xl overflow-hidden bg-[var(--panel-bg)] border transition-all duration-500 ease-[0.22,1,0.36,1] ${
                  service.size === "large" ? "col-span-6 md:col-span-6 lg:col-span-6" :
                  service.size === "medium" ? "col-span-4 md:col-span-4 lg:col-span-4" :
                  "col-span-12"
                }`}
                style={{
                  gridArea: service.id,
                  borderColor: isHovered ? service.borderColor : "var(--line)/20",
                  boxShadow: isHovered ? `0 20px 60px ${service.color}20` : "none",
                }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
              >
                {/* Radial Spotlight Background */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(600px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${service.color}15, transparent 70%)`,
                  }}
                />

                {/* Preview Image */}
                {service.preview && (
                  <div className="absolute inset-0 -z-10">
                    <Image
                      src={service.preview}
                      alt=""
                      fill
                      className="object-cover opacity-5 group-hover:opacity-10 transition-opacity duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                  <div>
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{
                        background: service.bgColor,
                        border: `1px solid ${service.borderColor}`,
                      }}
                    >
                      <span className="text-2xl" style={{ color: service.color }}>
                        {service.icon}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-[var(--ink)] mb-3">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[var(--muted)] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: service.bgColor,
                            border: `1px solid ${service.borderColor}`,
                            color: service.color,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Link */}
                  <motion.a
                    href={service.link}
                    className="inline-flex items-center gap-2 mt-8 text-sm font-medium"
                    style={{ color: service.color }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View work
                    <motion.span
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: service.bgColor, border: `1px solid ${service.borderColor}` }}
                      whileHover={{ rotate: 180 }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>

                {/* Mouse tracking for spotlight */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
                  }}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}