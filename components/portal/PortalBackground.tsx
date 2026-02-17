"use client";

import { motion, type MotionValue } from "framer-motion";

type PortalBackgroundProps = {
  enableHeavyMotion: boolean;
  gridScale: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
};

export function PortalBackground({
  enableHeavyMotion,
  gridScale,
  mouseX,
  mouseY,
}: PortalBackgroundProps) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-48 -top-48 h-[28rem] w-[28rem] rounded-full bg-purple-600/35 blur-[120px]"
        animate={
          enableHeavyMotion ? { x: [0, 50, 0], y: [0, 28, 0], scale: [1, 1.12, 1] } : { x: 0, y: 0, scale: 1 }
        }
        transition={
          enableHeavyMotion
            ? { duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
            : { duration: 0 }
        }
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -right-48 h-[30rem] w-[30rem] rounded-full bg-blue-500/30 blur-[120px]"
        animate={
          enableHeavyMotion
            ? { x: [0, -44, 0], y: [0, -26, 0], scale: [1, 1.08, 1] }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          enableHeavyMotion
            ? { duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
            : { duration: 0 }
        }
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          scale: enableHeavyMotion ? gridScale : 1,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage: "radial-gradient(ellipse at center, black 45%, transparent 92%)",
        }}
      />

      {enableHeavyMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.3),rgba(59,130,246,0.2)_45%,transparent_72%)] blur-2xl"
          style={{ x: mouseX, y: mouseY }}
        />
      ) : null}
    </>
  );
}
