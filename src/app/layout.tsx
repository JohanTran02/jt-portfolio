import type { Metadata } from "next";

import "../index.css";
import { Playfair_Display, Fira_Sans } from "next/font/google";

const firaSans = Fira_Sans({
  display: "swap",
  style: ["italic", "normal"],
  subsets: ["latin"],
  variable: "--font-fira-sans",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  display: "swap",
  style: ["italic", "normal"],
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  description: "jt-portfolio",
  title: "jt-portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${firaSans.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}