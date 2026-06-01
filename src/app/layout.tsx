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
  title: "노마드코리아 — 한국 디지털 노마드 도시 가이드",
  description:
    "디지털 노마드·재택근무·한달살기를 위한 한국 도시 정보 플랫폼. 생활비, 인터넷 속도, 카페 환경을 실제 거주자 리뷰로 비교하세요.",
  openGraph: {
    title: "노마드코리아 — 한국 디지털 노마드 도시 가이드",
    description:
      "디지털 노마드를 위한 한국 도시 비교 플랫폼. 부산, 제주, 강릉 등 32개 도시 정보.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
