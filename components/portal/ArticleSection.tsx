"use client";

import { ArrowUpRight } from "lucide-react";
import { BentoCard } from "./BentoCard";
import type { ArticleItem } from "./types";

type ArticleSectionProps = {
  items: ArticleItem[];
  index: number;
  reducedMotion: boolean;
};

export function ArticleSection({ items, index, reducedMotion }: ArticleSectionProps) {
  return (
    <BentoCard index={index} className="md:col-span-6" reducedMotion={reducedMotion}>
      <div>
        <h2 className="mb-4 text-xs uppercase tracking-[0.24em] text-zinc-500">Articles</h2>
        <ul className="space-y-2">
          {items.map((article) => (
            <li key={article.title}>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${article.title}（新标签页打开）`}
                className="group flex items-center justify-between rounded-xl px-3 py-3 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/70"
              >
                <span className="text-sm text-zinc-200 sm:text-base">{article.title}</span>
                <div className="flex items-center gap-3">
                  <span className="translate-y-0.5 text-xs uppercase tracking-[0.2em] text-transparent transition-colors group-hover:text-zinc-300 group-focus-visible:text-zinc-300">
                    Read More
                  </span>
                  <ArrowUpRight className="text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-zinc-200" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </BentoCard>
  );
}
