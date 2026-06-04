import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "车车 | 二手车运营物料 AI 生成助手",
  description: "面向二手车运营的 AI 物料提示词与设计方案生成工具"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
