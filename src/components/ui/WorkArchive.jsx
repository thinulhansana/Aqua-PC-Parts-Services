"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PlusJarkata, Search, Menu, XClose, Check2, Close } from "lucide-react";

const ALL_PROJECTS = [
  {
    id: "1",
    title: "Aqua PC Parts Website",
    category: "E-commerce",
    role: "Full-stack Development",
    year: "2024",
    media: "/public/aqua-pc-parts/hero-studio-flagship.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind", "React"],
    description:
      "PC hardware superstore with tested used components and factory-sealed brand new parts. Features search, filters, trade-in valuation, and smart PC builder.",
  },
  {
    id: "2",
    title: "Aqua PC Solutions",
    category: "Services",
    role: "Hardware Specialist",
    year: "2026",
    media: "/public/images/founder.jpg",
    tags: ["Next.js", "Framer Motion", "NextAuth"],
    description:
      "Custom gaming rigs, PC parts & micro-precision repair diagnostics in Sri Lanka. Brand site with hero showcase, service cards, and contact flow.",
  },
  {
    id: "3",
    title: "3D Product Visualization",
    category: "Design",
    role: "3D Artist",
    year: "2025",
    media: "/public/aqua-pc-parts/ai-studio.html",
    tags: ["Three.js", "GLSL", "Babylon.js"],
    description:
      "Interactive 3D product configurator with real-time rendering, shader effects, and component compatibility checking.",
  },
  {
    id: "4",
    title: "Setup Tutorial Series",
    category: "Education",
    role: "Content Creator",
    year: "2024",
    media: "C9lHjNk1olo",
    tags: ["YouTube", "Video Editing", "Tutorial"],
    description:
      "PC building tutorial series covering component compatibility, assembly, and troubleshooting for beginners and enthusiasts.",
  },
];

const CATEGORIES = [
  { name: "All", count: ALL_PROJECTS.length },
  { name: "E-commerce", count: 1 },
  { name: "Services", count: 1 },
  { name: "Design", count: 1 },
  { name: "Education", count: 1 },
];

export default function WorkArchive({ setMotionEnabled }) {
  const [projects, setProjects] = useState(ALL_PROJECTS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const dialogRef = useRef(null);

  // Filter projects based on category and search
  useEffect(() => {
    let filtered = ALL_PROJECTS;

    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (p) => p.category === activeCategory || p.category === "All"
      );
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.role.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    setFilteredProjects(filtered);
  }, [activeCategory, searchQuery]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Open dialog
  const openDialog = (project) => {
    setProjects((prev) => {
      const updated = prev.map((p) => (p.id === project.id ? { ...p, isViewed: true } : p));
      return updated;
    });
  };

  const visibleProjects = filteredProjects.length
    ? filteredProjects
    : ALL_PROJECTS.slice(0, 3);

  return (
    <section
      className="py-24 bg-[var(--panel-bg)] border-t border-[var(--line)]/20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            WORK THAT MOVES
          </h2>
          <p className="text-[var(--muted)] text-lg mt-2">
            Curated featured work&hellip;
          </p>
        </header>

        {/* Category Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[var(--coral)] bg-[var(--coral)/10] border border-[var(--coral)/20]"
                    : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--panel-bg)/50]"
                }>
                  {cat.name}{" "}
                  <span className="ml-1 text-xs font-bold">{cat.count}</span>
                </button>
              );
            );
          })}
        </div>

        {/* Search Box */}
        <div className="mb-8 rounded-lg bg-[var(--panel-bg)] border border-[var(--line)]/25 px-4 py-3">
          <Search className="w-5 h-5 text-[var(--muted)] shrink-0" />
          <input
            type="text"
            placeholder="Search projects&hellip;"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent placeholder-text-[var(--muted)] focus:outline-none"
          />
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.id}
              className="rounded-2xl bg-[var(--panel-bg)] border border-[var(--line)]/20 overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              whileHover={{ shadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              onClick={() => openDialog(project)}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:transition-transform duration-300 group-hover:scale-[1.05]"
                  loading="lazy"
                />
              ) : (
                <div
                  className="w-full h-48 bg-[var(--coral)/10] flex items-center justify-center text-[var(--muted)] text-sm"
                >
                  {project.title.charAt(0)}
                </div>
              )}

              <div className="p-4">
                <h3 className="font-medium text-[var(--ink)] truncate">
                  {project.title}
                </h3>
                <p className="text-[var(--muted)] text-sm line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* "Show more" for mobile */}
        {isMobile && (
          <div className="mt-8 pt-8 border-t border-[var(--line)]/20">
            <button
              className="w-full text-left text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              onClick={() => setActiveCategory("All")}
            >
              View All {ALL_PROJECTS.length} Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}