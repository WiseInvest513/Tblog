"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
  index: number;
  tilt?: boolean;
  reducedMotion?: boolean;
};

export function BentoCard({
  children,
  className = "",
  index,
  tilt = false,
  reducedMotion = false,
}: BentoCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 220, damping: 18 });
  const smoothY = useSpring(rotateY, { stiffness: 220, damping: 18 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!tilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 8);
    rotateX.set((0.5 - py) * 8);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20, y: -20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ perspective: 1200, rotateX: tilt ? smoothX : 0, rotateY: tilt ? smoothY : 0 }}
      onMouseMove={tilt ? handleMove : undefined}
      onMouseLeave={tilt ? reset : undefined}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(255,255,255,0.0) 0deg, rgba(255,255,255,0.0) 290deg, rgba(168,85,247,0.95) 330deg, rgba(96,165,250,0.95) 350deg, rgba(255,255,255,0.0) 360deg)",
        }}
        animate={reducedMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "linear" }
        }
      />
      <div className="relative rounded-[22px] border border-white/15 bg-white/5 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
        {children}
      </div>
    </motion.div>
  );
}
