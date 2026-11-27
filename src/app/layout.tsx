import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Trip Mongolia — Аяллынхаа дараагийн гайхамшигт түүхийг эхлүүлээрэй",
  description:
    "Happy Trip Mongolia — Монголын аяллын агентлаг. Дэлхийн өнцөг булан бүрээр аялаарай.",
  openGraph: {
    title: "Happy Trip Mongolia",
    description: "Дэлхий таныг хүлээж байна.",
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn" className={`${manrope.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}