import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://x.com/WiseInvest513"),
  title: "Wise Portal",
  description: "科技未来感的个人导航门户，聚合投资、研究与创作入口。",
  openGraph: {
    title: "Wise Portal",
    description: "科技未来感的个人导航门户，聚合投资、研究与创作入口。",
    url: "https://x.com/WiseInvest513",
    siteName: "Wise Portal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wise Portal",
    description: "科技未来感的个人导航门户，聚合投资、研究与创作入口。",
    creator: "@WiseInvest513",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
