"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const categories = [
  "ALL",
  "FRONTEND",
  "BACKEND",
  "DATABASES",
  "3D & CREATIVE",
  "DEVOPS & INFRASTRUCTURE",
  "VERSION CONTROL",
  "AI & WORKFLOW",
];

// Custom crisp SVG Tech Logos matching your amber/gold theme
const TechLogos = {
  HtmlCss: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
      <path d="M16 8H8l.5 4h7l-.5 4.5-3 .8-3-.8-.2-2" />
    </svg>
  ),
  JsTs: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10 10v5a2 2 0 0 1-2 2H7" />
      <path d="M14 10h4M16 10v7" />
    </svg>
  ),
  ReactNext: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  DockerK8s: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 13.5h18.5c1.5 0 2-1.5 1.5-2.5-.8.5-2 .5-2.5 0-.3-1.2-1.5-2-2.5-1.5" />
      <path d="M3 13.5c0 4.5 3.5 7.5 8.5 7.5 5.5 0 8.5-3.5 9.5-7.5" />
      <rect x="5" y="9.5" width="2.5" height="2.5" />
      <rect x="8.5" y="9.5" width="2.5" height="2.5" />
      <rect x="12" y="9.5" width="2.5" height="2.5" />
      <rect x="8.5" y="6" width="2.5" height="2.5" />
      <rect x="12" y="6" width="2.5" height="2.5" />
    </svg>
  ),
  NodeExpress: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
      <path d="M12 8v8M8.5 10l7 4M15.5 10l-7 4" opacity="0.6" />
    </svg>
  ),
  Database: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  ),
  Git: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M18 10.5c0 3.5-4 4.5-12 4.5" />
    </svg>
  ),
  ThreeJs: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 3 21 19 3 19" />
      <polygon points="12 19 7.5 11 16.5 11" />
    </svg>
  ),
  Tailwind: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 11c1-3 3-4.5 6-4.5 4.5 0 5 3.3 7.3 3.9 1.5.4 2.8-.2 3.7-1.4-1 3-3 4.5-6 4.5-4.5 0-5-3.3-7.3-3.9-1.5-.4-2.8.2-3.7 1.4z" transform="translate(-2 -1)" />
      <path d="M2.5 16.5c1-3 3-4.5 6-4.5 4.5 0 5 3.3 7.3 3.9 1.5.4 2.8-.2 3.7-1.4-1 3-3 4.5-6 4.5-4.5 0-5-3.3-7.3-3.9-1.5-.4-2.8.2-3.7 1.4z" transform="translate(0 1)" />
    </svg>
  ),
  AiWorkflow: () => (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </svg>
  ),
};

const techItems = [
  {
    title: "HTML5 & CSS3",
    description: "Semantic markup, responsive layouts & modern styling",
    category: "FRONTEND",
    tier: "CORE // WEB FUNDAMENTALS",
    Logo: TechLogos.HtmlCss,
  },
  {
    title: "JavaScript & TypeScript",
    description: "Modern JavaScript, type safety & maintainable code",
    category: "FRONTEND",
    tier: "CORE // DEVELOPMENT",
    Logo: TechLogos.JsTs,
  },
  {
    title: "React & Next.js",
    description: "Reusable components, routing & modern React applications",
    category: "FRONTEND",
    tier: "CORE // UI ENGINEERING",
    Logo: TechLogos.ReactNext,
  },
  {
    title: "Docker & Kubernetes",
    description: "Containerization, container orchestration & deployment workflows",
    category: "DEVOPS & INFRASTRUCTURE",
    tier: "DEVOPS // CONTAINERIZATION",
    Logo: TechLogos.DockerK8s,
  },
  {
    title: "Node.js & Express.js",
    description: "REST APIs, backend logic & server-side development",
    category: "BACKEND",
    tier: "CORE // SERVER ENGINEERING",
    Logo: TechLogos.NodeExpress,
  },
  {
    title: "MongoDB & PostgreSQL",
    description: "Document databases, relational data & SQL fundamentals",
    category: "DATABASES",
    tier: "DEVELOPMENT // DATA LAYER",
    Logo: TechLogos.Database,
  },
  {
    title: "Git & GitHub",
    description: "Version control, repository management & collaboration",
    category: "VERSION CONTROL",
    tier: "CORE // VERSION CONTROL",
    Logo: TechLogos.Git,
  },
  {
    title: "Three.js, GSAP & Motion",
    description: "Interactive 3D scenes, animation timelines & motion design",
    category: "3D & CREATIVE",
    tier: "CREATIVE // INTERACTIVE WEB",
    Logo: TechLogos.ThreeJs,
  },
  {
    title: "Tailwind CSS",
    description: "Responsive UI, utility-first styling & dark theme design",
    category: "FRONTEND",
    tier: "UI // DESIGN SYSTEMS",
    Logo: TechLogos.Tailwind,
  },
  {
    title: "AI-Assisted Development",
    description: "AI coding tools for implementation, debugging & iteration",
    category: "AI & WORKFLOW",
    tier: "AI // DEVELOPMENT WORKFLOW",
    Logo: TechLogos.AiWorkflow,
  },
];

export default function TechStackMatrix() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const filteredItems =
    selectedCategory === "ALL"
      ? techItems
      : techItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="stack"
      className="relative py-24 px-6 md:px-12 bg-[#0d0d0e] text-white border-t border-neutral-800/60 font-mono select-none"
    >
      <div className="max-w-[1400px] mx-auto space-y-12">
        {/* Top Header & Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3">
            <div className="text-xs tracking-[0.2em] font-semibold text-[#eab308]">
              02 // CORE RUNTIME
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-white">
              Tech Stack Matrix
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 bg-[#121214] p-1.5 rounded-lg border border-neutral-800 shadow-lg">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#eab308] text-black shadow-[0_0_20px_rgba(234,179,8,0.35)]"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-800/60"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tech Grid Matrix */}
        <motion.div
          key={selectedCategory}
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredItems.map((item) => {
            const LogoComponent = item.Logo;
            return (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: "easeOut" },
                  },
                }}
                className="relative overflow-hidden p-6 rounded-xl border border-neutral-800/90 border-t-amber-500/20 bg-gradient-to-b from-[#17171a] to-[#111113] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.85),0_0_25px_-10px_rgba(234,179,8,0.12)] hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.95),0_0_35px_-5px_rgba(234,179,8,0.28)] hover:border-[#eab308]/50 transition-all duration-300 group flex flex-col justify-between space-y-6"
              >
                {/* Ambient Spotlight Glow behind the Tech Logo (matches reference image) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -left-6 w-44 h-44 rounded-full bg-[#eab308]/15 blur-2xl group-hover:bg-[#eab308]/25 transition-all duration-500"
                />

                {/* Card Top */}
                <div className="relative z-10 space-y-5">
                  <div className="flex items-start justify-between">
                    {/* Tech Logo Container with Neon/Amber Drop Shadow */}
                    <div className="w-12 h-12 rounded-lg bg-[#1c1a15]/80 border border-[#eab308]/25 flex items-center justify-center text-[#f59e0b] shadow-[0_0_20px_rgba(234,179,8,0.25)] group-hover:scale-110 group-hover:shadow-[0_0_28px_rgba(234,179,8,0.45)] transition-all duration-300">
                      <LogoComponent />
                    </div>

                    <span className="text-[10px] text-neutral-500 tracking-wider bg-neutral-900/80 px-2 py-1 rounded border border-neutral-800/80">
                      {item.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#eab308] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-neutral-400 text-xs font-sans mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Card Bottom / Mastery Level */}
                <div className="relative z-10 pt-4 border-t border-neutral-800/70 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-500">MASTERY</span>
                  <span className="font-bold text-[#eab308] tracking-wide">
                    {item.tier}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}