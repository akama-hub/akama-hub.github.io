import type { Metadata } from "next";
/* フォントはビルドに同梱（外部への通信なし） */
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import "@fontsource/borel/latin-400.css"; /* ヒーローの筆記体 */
import "./globals.css";

export const metadata: Metadata = {
  title: "Akama System",
  description:
    "ソフトウェアエンジニア akama-hub のポートフォリオ。Python による AI 開発と、Angular / Next.js による Web システム開発。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
