import {
  Binary,
  Bitcoin,
  BookOpenText,
  CandlestickChart,
  Globe,
  Twitter,
} from "lucide-react";
import type { ArticleItem, NavItem } from "./types";

export const heroText = "在数字世界持续 Build，探索 2026 的无限可能。";

export const navItems: NavItem[] = [
  {
    title: "Twitter",
    desc: "实时观点与前沿信息流",
    href: "https://x.com/WiseInvest513",
    icon: Twitter,
    span: "md:col-span-2",
  },
  {
    title: "美股观察",
    desc: "财报、宏观与因子节奏",
    href: "https://www.tradingview.com/markets/stocks-usa/",
    icon: CandlestickChart,
    span: "md:col-span-2",
  },
  {
    title: "加密研究",
    desc: "链上数据与周期洞察",
    href: "https://www.coingecko.com",
    icon: Bitcoin,
    span: "md:col-span-2",
  },
  {
    title: "个人博客",
    desc: "长期写作与构建沉淀",
    href: "https://nextjs.org/blog",
    icon: BookOpenText,
    span: "md:col-span-3",
  },
  {
    title: "AI 工具集",
    desc: "高频效率工具工作台",
    href: "https://huggingface.co",
    icon: Binary,
    span: "md:col-span-3",
  },
  {
    title: "全球资讯",
    desc: "跨领域快速浏览入口",
    href: "https://news.ycombinator.com",
    icon: Globe,
    span: "md:col-span-2",
  },
];

export const articles: ArticleItem[] = [
  {
    title: "从 0 到 1：我的数字花园与信息架构",
    href: "https://medium.com",
  },
  {
    title: "2026 技术叙事：AI、链上与创作生产力",
    href: "https://substack.com",
  },
  {
    title: "极简工作流实践：稳定输出的系统方法",
    href: "https://dev.to",
  },
];
