import "@/styles/globals.css";

import { type Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flow Agents - We Build Software That Works",
  description:
    "End-to-end development, testing automation, and maintenance. We handle the entire lifecycle so you can focus on growth.",
  keywords: [
    "software agency",
    "e2e testing",
    "web development",
    "automation",
    "playwright",
    "cypress",
    "startup mvp",
  ],
  openGraph: {
    title: "Flow Agents - We Build Software That Works",
    description:
      "End-to-end development, testing automation, and maintenance. We handle the entire lifecycle so you can focus on growth.",
    type: "website",
    url: "https://flowagents.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flow Agents - We Build Software That Works",
    description:
      "End-to-end development, testing automation, and maintenance.",
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

import { SmoothScroll } from "@/components/smooth-scroll";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
      <html
        lang="en"
        className={`${inter.variable} ${playfair.variable}`}
      >
      <body className="font-sans antialiased">
        {/* Noise overlay */}
        <div className="noise-overlay" />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
