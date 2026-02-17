"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function MouseGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const smoothX = useSpring(x, { stiffness: 90, damping: 18, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 18, mass: 0.5 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX - 180);
      y.set(event.clientY - 180);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.28),rgba(59,130,246,0.2)_40%,rgba(0,0,0,0)_72%)] blur-2xl"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}
