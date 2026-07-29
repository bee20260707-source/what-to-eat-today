import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "今日食乜｜今天中午吃什么",
  description:
    "今天吃什么？用一个答案，轻轻定下这一餐。支持外卖推荐和蒸、煮、炒、烤做饭建议。",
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
