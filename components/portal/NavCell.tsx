"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BentoCard } from "./BentoCard";
import type { NavItem } from "./types";

type NavCellProps = {
  item: NavItem;
  index: number;
  tilt: boolean;
  reducedMotion: boolean;
};

export function NavCell({ item, index, tilt, reducedMotion }: NavCellProps) {
  const Icon = item.icon;

  return (
    <BentoCard index={index} className={item.span} tilt={tilt} reducedMotion={reducedMotion}>
      <motion.a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.title}（新标签页打开）`}
        whileTap={{ scale: 0.985 }}
        className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/70"
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/8">
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-xl bg-fuchsia-500/20"
              animate={
                reducedMotion
                  ? { opacity: 0.24, scale: 1 }
                  : { opacity: [0.15, 0.45, 0.15], scale: [1, 1.08, 1] }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 2.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
              }
            />
            <Icon size={18} className="relative text-zinc-100" />
          </div>
          <ArrowUpRight className="text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-zinc-200" />
        </div>
        <h3 className="text-lg font-medium tracking-tight text-zinc-100">{item.title}</h3>
        <p className="mt-1 text-sm text-zinc-400">{item.desc}</p>
      </motion.a>
    </BentoCard>
  );
}
