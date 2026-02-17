"use client";

import { Sparkles } from "lucide-react";
import { BentoCard } from "./BentoCard";
import { TypewriterText } from "./TypewriterText";

type HeroSectionProps = {
  heroText: string;
  reducedMotion: boolean;
};

export function HeroSection({ heroText, reducedMotion }: HeroSectionProps) {
  return (
    <BentoCard index={0} className="mb-6" reducedMotion={reducedMotion}>
      <div className="grid gap-4 md:grid-cols-6 md:items-end">
        <div className="md:col-span-4">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-zinc-500">Future Portal</p>
          <h1 className="bg-gradient-to-r from-white via-fuchsia-300 to-sky-400 bg-clip-text text-5xl font-semibold tracking-tighter text-transparent sm:text-7xl">
            Wise
          </h1>
          <div className="mt-4 max-w-2xl">
            <TypewriterText text={heroText} reducedMotion={reducedMotion} />
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="flex items-center justify-start gap-2 text-zinc-400 md:justify-end">
            <Sparkles size={16} className="text-fuchsia-300" />
            <span className="text-sm">Navigation System Online</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
