import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "重症急性胆管炎风险计算器",
  description:
    "胆总管结石患者进展为重症急性胆管炎的 nomogram 在线风险计算器。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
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
