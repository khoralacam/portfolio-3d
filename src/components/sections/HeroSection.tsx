"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsapConfig";
import Hero3DCanvas from "@/components/canvas/Hero3DCanvas";
import { Terminal } from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const starCanvasRef = useRef<HTMLCanvasElement>(null);

  // GSAP Text Animation (Same as before)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Professional Starfield with Subtle Glow & Twinkle
  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Thode bade aur layered stars (depth feel ke liye)
    const numStars = 110;
    const stars = Array.from({ length: numStars }, () => {
      const radius = Math.random() * 2.1 + 0.8; // 0.8px se 2.9px tak (pehle se bada)
      const isGold = Math.random() > 0.78;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        vy: -(radius * 0.14 + 0.08), // Bade stars thoda zyada drift karte hain (depth)
        vx: (Math.random() - 0.5) * 0.08, // Bahut subtle horizontal drift
        baseOpacity: Math.random() * 0.55 + 0.25,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
        isGold,
      };
    });

    const renderStars = () => {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        star.y += star.vy;
        star.x += star.vx;
        star.twinklePhase += star.twinkleSpeed;

        // Wrap around screen edges smoothly
        if (star.y < -10) {
          star.y = height + 10;
          star.x = Math.random() * width;
        }
        if (star.x < -10) star.x = width + 10;
        if (star.x > width + 10) star.x = -10;

        // Smooth professional twinkle
        const currentOpacity = Math.max(
          0.08,
          Math.min(0.95, star.baseOpacity + Math.sin(star.twinklePhase) * 0.22)
        );

        ctx.save();
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

        if (star.isGold) {
          ctx.fillStyle = `rgba(234, 179, 8, ${currentOpacity})`;
          ctx.shadowColor = `rgba(234, 179, 8, ${currentOpacity * 0.8})`;
          ctx.shadowBlur = star.radius * 5;
        } else {
          ctx.fillStyle = `rgba(245, 245, 245, ${currentOpacity * 0.85})`;
          ctx.shadowColor = `rgba(255, 255, 255, ${currentOpacity * 0.5})`;
          ctx.shadowBlur = star.radius * 3.5;
        }

        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(renderStars);
    };

    renderStars();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-center px-6 pt-10 pb-16 bg-[#0a0a0a] text-white overflow-hidden font-mono"
    >
      {/* Background Moving Stars Canvas */}
      <canvas
        ref={starCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Main Content (z-10 taaki stars ke upar rahe) */}
      <div className="relative z-10 max-w-[1500px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* System Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-400 hero-anim">
            <span className="w-2 h-2 rounded-full bg-[#eab308] animate-pulse" />
            <span className="tracking-widest">SYSTEM STATUS: ONLINE // INDEPENDENT DEVELOPER</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05] hero-anim">
           I ENGINEER DIGITAL <br />
            <span className="text-[#eab308]">EXPERIENCES &</span> <br />
            IMMERSIVE 3D WORLDS
          </h1>

          {/* Description Paragraph */}
          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed font-sans hero-anim">
          Creating interactive 3D worlds and intelligent web experiences by blending AI-powered development, modern engineering, and experimental design.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2 hero-anim">
            <a
              href="#projects"
              className="px-6 py-3 rounded-md bg-[#eab308] hover:bg-[#facc15] text-black font-extrabold text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(234,179,8,0.35)] flex items-center gap-2 active:scale-95"
            >
              EXPLORE MY WORK →
            </a>
            <a
              href="#codelab"
              className="px-6 py-3 rounded-md border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-800 text-white font-semibold text-xs tracking-wider transition-all flex items-center gap-2 active:scale-95"
            >
              <Terminal className="w-4 h-4 text-[#eab308]" />
              ENTER THE CODE WORLD
            </a>
          </div>

          {/* Bottom Specs Footer */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-900 text-xs hero-anim">
            <div>
              <p className="text-neutral-500 text-[10px]">ARCH</p>
              <p className="font-bold text-white tracking-wider mt-0.5">HYBRID 3D</p>
            </div>
            <div>
              <p className="text-neutral-500 text-[10px]">ENGINE</p>
              <p className="font-bold text-[#eab308] tracking-wider mt-0.5">THREE.JS</p>
            </div>
            <div>
              <p className="text-neutral-500 text-[10px]">PIPELINE</p>
              <p className="font-bold text-white tracking-wider mt-0.5">NEXT.JS + TYPESCRIPT</p>
            </div>
          </div>

        </div>

        {/* Right Column: Three.js Holographic Viewport Frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
         
            {/* Top Viewport Header */}
          

            {/* Three.js Canvas Container */}
            <div className="flex-1 w-full my-2">
              <Hero3DCanvas />
            </div>

            {/* Bottom Viewport Footer */}
          

         
        </div>

      </div>

      {/* Scroll Indicator */}
      
    </section>
  );
}