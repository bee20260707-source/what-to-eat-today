import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "今日食乜｜今天中午吃什么",
  description:
    "一个清淡、广东胃友好的午餐一键决策工具，支持外卖推荐和蒸煮烤做饭建议。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
