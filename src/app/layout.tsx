import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TF四代重庆站 战妆特攻队 | 闪闪发光见少年",
  description: "TF四代重庆站演唱会专属应援妆造预约 · 4月18/19日 · 3人精锐小组 · 限量30名额 · 重庆国际博览中心步行5分钟",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
