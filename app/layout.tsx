import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "廓拉 KORA - 去藏区之前，先学会如何进入它",
  description: "廓拉 KORA 是一个面向藏区文化兴趣者与旅行者的交互式文化网站，提供信仰、转山、圣地、路线、风光等藏区文化内容。",
  keywords: ["廓拉", "KORA", "藏区", "西藏", "转山", "藏文化", "旅行"],
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
