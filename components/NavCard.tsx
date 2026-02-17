"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export function NavCard({ title, description, href, icon: Icon }: NavCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative overflow-hidden rounded-2xl border border-white/12 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl"
      whileHover={{ scale: 1.03, y: -2 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
    >
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/8" />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -inset-6 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(139,92,246,0.35), rgba(59,130,246,0.3), rgba(139,92,246,0.35))",
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 6, ease: "linear" }}
      />
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-zinc-100">
            <Icon size={18} />
          </div>
          <h3 className="text-base font-medium text-zinc-100">{title}</h3>
          <p className="text-sm text-zinc-400">{description}</p>
        </div>
        <ArrowUpRight
          size={18}
          className="mt-1 shrink-0 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-100"
        />
      </div>
    </motion.a>
  );
}
