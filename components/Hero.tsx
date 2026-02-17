"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

type HeroProps = {
  variants: Variants;
};

export function Hero({ variants }: HeroProps) {
  return (
    <motion.section variants={variants} className="space-y-4">
      <motion.p
        variants={variants}
        className="text-xs uppercase tracking-[0.24em] text-zinc-500"
      >
        Personal Portal
      </motion.p>
      <motion.h1
        variants={variants}
        className="text-5xl font-semibold tracking-tight text-white sm:text-6xl"
      >
        Wise
      </motion.h1>
      <motion.p
        variants={variants}
        className="max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg"
      >
        在数字世界持续 Build，探索 2026 的无限可能。
      </motion.p>
    </motion.section>
  );
}
