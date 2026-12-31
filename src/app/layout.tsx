import type { Metadata } from "next";
import { Doto, Inter } from "next/font/google";
import Transition from "@/components/Transition";
import { site } from "@/content/site";
import "./globals.css";

const display = Inter({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

const dot = Doto({
  variable: "--font-dot",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.fullName}` },
  description: site.description,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "Naman Sharma",
    "AI Product Engineer",
    "Founding Engineer",
    "AI Native Software",
    "0 to 1 Builder",
    "Agentic UX",
    "Product Engineering",
    "Tandem",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/blog/rss.xml",
      "text/markdown": "/llms.txt",
    },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    site: "@the_growing_up",
    creator: "@the_growing_up",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${dot.variable}`}>
      <body className="min-h-svh bg-paper text-ink">
        {children}
        <Transition />
      </body>
    </html>
  );
}
