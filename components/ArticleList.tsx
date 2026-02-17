"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Article = {
  title: string;
  href: string;
};

type ArticleListProps = {
  articles: Article[];
  variants: Variants;
};

export function ArticleList({ articles, variants }: ArticleListProps) {
  return (
    <motion.section variants={variants} className="space-y-4">
      <h2 className="text-sm uppercase tracking-[0.2em] text-zinc-500">Latest Notes</h2>
      <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/4 backdrop-blur-lg">
        {articles.map((article) => (
          <li key={article.title}>
            <a
              href={article.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between px-4 py-4 transition-colors duration-300 hover:bg-white/5 sm:px-5"
            >
              <span className="text-sm text-zinc-200 sm:text-base">{article.title}</span>
              <ArrowUpRight
                size={16}
                className="text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-100"
              />
            </a>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
