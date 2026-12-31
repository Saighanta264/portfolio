import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--font-mona" });

export const metadata: Metadata = {
  title: "Hem Ratna Sai Ghanta | AI / ML Engineer",
  description:
    "AI / ML engineer building LLM agents, retrieval systems and model-serving APIs. Projects, code and measured results.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#14161a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={mona.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
