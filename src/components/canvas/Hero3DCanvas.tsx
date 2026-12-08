"use client";

import { useEffect, useRef, useState } from "react";

interface SkillBadge {
  label: string;
  accent: string;
  positionClass: string;
  floatDelay: string;
}

const SKILLS: SkillBadge[] = [
  {
    label: "Next.js",
    accent: "#38bdf8",
    positionClass: "top-[12%] right-[3%] sm:right-[5%]",
    floatDelay: "0s",
  },
  {
    label: "Node.js",
    accent: "#4ade80",
    positionClass: "top-[32%] left-[2%] sm:left-[4%]",
    floatDelay: "1.1s",
  },
  {
    label: "TypeScript",
    accent: "#3b82f6",
    positionClass: "bottom-[22%] left-[2%] sm:left-[4%]",
    floatDelay: "2.2s",
  },
  {
    label: "PostgreSql",
    accent: "#22c55e",
    positionClass: "bottom-[12%] right-[3%] sm:right-[5%]",
    floatDelay: "3.3s",
  },
];

export default function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setTilt({ x: nx, y: ny });
    };

    const handleMouseLeave = () => {
      setTilt({ x: 0, y: 0 });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-end justify-center select-none overflow-hidden"
    >
      <style jsx>{`
        @keyframes badgeFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }
        .badge-float {
          animation: badgeFloat 3.6s ease-in-out infinite;
        }
      `}</style>

      {/* Large Subject Image (/hero.jpg) */}
      <div
        className="relative z-10 w-[92%] sm:w-[88%] max-w-[450px] h-[96%] flex items-end justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${tilt.x * 7}px, ${tilt.y * 5}px, 0)`,
        }}
      >
        <img
          src="/hero.jpg"
          alt="Developer Portrait"
          className="w-full h-full object-cover object-top"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 86% at 50% 45%, #000 62%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 78% 86% at 50% 45%, #000 62%, transparent 100%)",
          }}
        />
      </div>

      {/* Round Floating Skill Badges */}
      {SKILLS.map((skill) => (
        <div
          key={skill.label}
          className={`badge-float pointer-events-none absolute z-20 ${skill.positionClass}`}
          style={{ animationDelay: skill.floatDelay }}
        >
          <div
            className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121216]/90 border border-white/15 backdrop-blur-md shadow-xl transition-transform duration-200 ease-out"
            style={{
              transform: `translate3d(${tilt.x * 14}px, ${tilt.y * 12}px, 0)`,
            }}
          >
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{
                backgroundColor: skill.accent,
                boxShadow: `0 0 10px ${skill.accent}`,
              }}
            />
            <span className="text-xs sm:text-sm font-bold text-neutral-100 tracking-wide whitespace-nowrap">
              {skill.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}