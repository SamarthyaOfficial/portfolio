import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/data/content";
import "./globals.css";

// Self-hosted via next/font — no external request, no layout shift (good for Lighthouse).
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// metadataBase lets Next resolve the relative OG image to an absolute URL.
const metadataBase = site.url.startsWith("http")
  ? new URL(site.url)
  : undefined;

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    site.name,
    "Software Developer",
    "Full-stack",
    "React",
    "Next.js",
    "Spring Boot",
    "Thapar",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — ${site.title}`,
    description: site.description,
    siteName: `${site.name} · Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg font-sans text-fg antialiased">
        {/* Skip link for keyboard users — first focusable element on the page. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
