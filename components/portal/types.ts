import type { LucideIcon } from "lucide-react";

export type NavItem = {
  title: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  span: string;
};

export type ArticleItem = {
  title: string;
  href: string;
};
