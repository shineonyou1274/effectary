import type { Metadata } from "next";
import "./globals.css";
import "./catalog.css";

export const metadata: Metadata = {
  title: "Effectary — 웹 디자인 효과 갤러리",
  description: "32가지 웹 효과를 검색하고 필터링해 직접 체험하고, 내 스타일로 조절한 코드를 가져가세요.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "32x32" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
