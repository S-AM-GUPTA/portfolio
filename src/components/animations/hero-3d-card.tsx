"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MouseEvent } from "react";
import { Sparkles, Code2, Cpu } from "lucide-react";

interface Hero3DCardProps {
  imageSrc: string;
  className?: string;
  isMobile?: boolean;
}

export function Hero3DCard({ imageSrc, className = "", isMobile = false }: Hero3DCardProps) {
  // Motion values for 3D cursor tilt tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for realistic 3D inertia
  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  // Map mouse offsets (-0.5 to 0.5) to degrees of 3D rotation (-15 to 15 deg)
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  // Dynamic light reflection sheen movement
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate normalized mouse coordinates from center (-0.5 to 0.5)
    const normalizedX = (e.clientX - rect.left) / width - 0.5;
    const normalizedY = (e.clientY - rect.top) / height - 0.5;

    x.set(normalizedX);
    y.set(normalizedY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div 
      className={`perspective-1000 select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full h-full rounded-2xl border-[2.5px] border-[#2b1a05] bg-[#0a0705] shadow-[8px_8px_0_#2b1a05] overflow-hidden group cursor-pointer"
      >
        {/* Main Image Layer (Layer 0) */}
        <img
          src={imageSrc}
          alt="Saksham Gupta 3D Profile"
          className="w-full h-full object-cover object-[15%_0%] filter brightness-105 contrast-105 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dynamic 3D Sheen Light Glaze (Layer 1) */}
        {!isMobile && (
          <motion.div 
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#ffca78]/15 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              left: sheenX,
              top: sheenY,
            }}
          />
        )}

        {/* 3D Elevated Parallax Floating Badge (Layer 2 - Floating out with translateZ) */}
        <motion.div
          style={{
            transformStyle: "preserve-3d",
            transform: "translateZ(45px)",
          }}
          className="absolute top-4 left-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border-[2px] border-[#2b1a05] bg-[#ffca78] text-[#2b1a05] shadow-[3px_3px_0_#2b1a05] text-xs font-mono font-bold tracking-wide backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#2b1a05] animate-pulse" />
          <span>Interactive 3D Profile</span>
        </motion.div>

        {/* Bottom Floating 3D Badge (Layer 3 - Higher Depth Elevation translateZ) */}
        <motion.div
          style={{
            transformStyle: "preserve-3d",
            transform: "translateZ(60px)",
          }}
          className="absolute bottom-4 right-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border-[2px] border-[#2b1a05] bg-[#0a0705]/85 text-[#ffca78] shadow-[3.5px_3.5px_0_#2b1a05] text-xs font-mono font-bold tracking-wider backdrop-blur-md"
        >
          <Cpu className="w-3.5 h-3.5 text-[#ffca78]" />
          <span>AI & Full-Stack</span>
        </motion.div>

        {/* Ambient Dark Gradient Vignette at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0705]/80 via-transparent to-transparent pointer-events-none" />
      </motion.div>
    </div>
  );
}
