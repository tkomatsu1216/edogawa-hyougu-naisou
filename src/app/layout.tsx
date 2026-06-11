import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_JP({ subsets: ["latin"], weight: ["300", "400", "500", "700"] });

export const metadata: Metadata = {
  title: "有限会社 江戸川表具内装 | 江戸川区の壁紙・内装工事専門職人",
  description: "江戸川区篠崎を拠点に40年以上。壁紙・クロス張替え、ふすま・障子、床・フローリングなど内装工事全般をお任せください。Googleマップ★5.0の地元密着職人集団。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={noto.className}>{children}</body>
    </html>
  );
}
