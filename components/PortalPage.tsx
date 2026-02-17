"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Binary,
  Bitcoin,
  BookOpenText,
  CandlestickChart,
  Globe,
  Twitter,
} from "lucide-react";
import { ArticleList } from "./ArticleList";
import { Hero } from "./Hero";
import { MouseGlow } from "./MouseGlow";
import { NavCard } from "./NavCard";

const navItems = [
  {
    title: "Twitter",
    description: "追踪实时观点与灵感碎片",
    href: "https://x.com/WiseInvest513",
    icon: Twitter,
  },
  {
    title: "美股观察",
    description: "宏观信号与财报节奏跟踪",
    href: "https://www.tradingview.com/markets/stocks-usa/",
    icon: CandlestickChart,
  },
  {
    title: "加密研究",
    description: "链上叙事、周期与风险洞察",
    href: "https://www.coingecko.com",
    icon: Bitcoin,
  },
  {
    title: "个人博客",
    description: "记录构建思考与实践路线",
    href: "https://nextjs.org/blog",
    icon: BookOpenText,
  },
  {
    title: "AI 工具箱",
    description: "高频使用的效率型应用入口",
    href: "https://huggingface.co",
    icon: Binary,
  },
  {
    title: "全球资讯",
    description: "多源新闻快速聚合阅读",
    href: "https://news.ycombinator.com",
    icon: Globe,
  },
];

const articles = [
  {
    title: "从 0 到 1：我的数字花园设计笔记",
    href: "https://medium.com/",
  },
  {
    title: "2026 趋势观察：AI 与链上协作的新范式",
    href: "https://substack.com/",
  },
  {
    title: "极简工作流：如何稳定输出长期内容",
    href: "https://dev.to/",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function PortalPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-zinc-100">
      <MouseGlow />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.10),rgba(0,0,0,0)_35%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.08),rgba(0,0,0,0)_32%)]" />
      <motion.main
        initial="hidden"
        animate="show"
        variants={containerVariants}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-14 sm:px-8 sm:py-20"
      >
        <Hero variants={itemVariants} />

        <motion.section variants={itemVariants} className="space-y-5">
          <h2 className="text-sm uppercase tracking-[0.2em] text-zinc-500">Navigation</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {navItems.map((item) => (
              <NavCard key={item.title} {...item} />
            ))}
          </div>
        </motion.section>

        <ArticleList articles={articles} variants={itemVariants} />
      </motion.main>
    </div>
  );
}
