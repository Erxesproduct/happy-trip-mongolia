import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond, Noto_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const noto = Noto_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Trip Mongolia — Аяллынхаа дараагийн гайхамшигт түүхийг эхлүүлээрэй",
  description:
    "Happy Trip Mongolia — Гадаад болон дотоод аялал жуулчлал, эмчилгээний аялал. Монгол, Дундад Ази, Хятад, Турк.",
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
    <html
      lang="mn"
      className={`${manrope.variable} ${cormorant.variable} ${noto.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
