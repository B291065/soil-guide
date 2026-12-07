import type { Metadata } from "next";
import { Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import { SmoothAnchor } from "@/components/smooth-anchor";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
});

const notoSerifThai = Noto_Serif_Thai({
  variable: "--font-noto-serif-thai",
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ดินดี | รู้ก่อนว่าดินเปรี้ยวหรือเค็ม แล้วแก้ให้ถูกทาง",
  description:
    "เช็กค่าดิน pH และความเค็ม EC แบบเข้าใจง่าย รู้ว่าปลูกอะไรได้ ต้องเติมปูนหรือล้างเกลือเท่าไร พร้อมอาการที่ต้นไม้บอกเรา",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${notoSansThai.variable} ${notoSerifThai.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-ink">
        <SmoothAnchor />
        {children}
      </body>
    </html>
  );
}
