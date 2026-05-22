import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "The Magnet That Just Wouldn't Let Go | Ernesto Villalobos",
  description:
    "A beautiful children's story about nostalgia, childhood memories, and the quiet moments that linger forever. By Ernesto Villalobos.",
  keywords: [
    "children's book",
    "Ernesto Villalobos",
    "The Magnet That Just Wouldn't Let Go",
    "nostalgia",
    "childhood memories",
    "self-esteem",
  ],
  authors: [{ name: "Ernesto Villalobos" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "The Magnet That Just Wouldn't Let Go | Ernesto Villalobos",
    description:
      "A beautiful children's story about nostalgia, childhood memories, and the quiet moments that linger forever.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
