import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "LogiConsult – 중소 물류기업 오퍼레이션 컨설팅",
  description:
    "현대글로비스·삼성SDS 출신 전문가와 함께 물류비를 절감하고 SCM을 최적화하세요. 평균 물류비 42% 절감 달성.",
  keywords: ["물류 컨설팅", "SCM", "창고 관리", "운송 최적화", "오퍼레이션", "중소기업"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
