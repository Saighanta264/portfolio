import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({ src: "./fonts/RedHatDisplay.woff2", weight: "300 900", variable: "--display" });
const text = localFont({ src: "./fonts/RedHatText.woff2", weight: "300 700", variable: "--text" });

const title = "Hem Ratna Sai Ghanta, AI and machine learning engineer";
const description =
  "I build agents, and I test what they do when things go wrong. Projects, code and measured results.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b1f2a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
