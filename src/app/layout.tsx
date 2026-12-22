import type { Metadata } from "next";
import { Space_Grotesk, Inter, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  variable: "--font-noto-naskh",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UNFAKED. — See Beyond the Fake. Discover the Truth.",
  description:
    "AI-powered deepfake detection, WhatsApp digital safety assistance, and multilingual cyber awareness built for Pakistan.",
  keywords: [
    "UnFaked",
    "deepfake detection",
    "AI cybersecurity",
    "Pakistan digital safety",
    "synthetic media verification",
    "multilingual AI awareness",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${notoNaskhArabic.variable} dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#050505] text-[#F5F2F3] antialiased">
        {children}
      </body>
    </html>
  );
}
