import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bestwriting-clone.example.com"),
  title: {
    default: "BestWriting — Discover the best writing tools and resources",
    template: "%s | BestWriting",
  },
  description:
    "Find the best writing software, AI tools, and resources vetted for authors, marketers, and content teams. Compare products, read reviews, and discover new favorites.",
  openGraph: {
    title: "BestWriting — Discover the best writing tools",
    description:
      "The independent guide to the best writing tools and AI software for professionals.",
    url: "https://bestwriting-clone.example.com",
    siteName: "BestWriting",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BestWriting — Discover the best writing tools",
    description:
      "Explore curated writing tools, software, and resources for storytellers and content teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} flex min-h-screen flex-col bg-[radial-gradient(circle_at_top,#ffffff,transparent_60%),#f8f4ee] antialiased`}
      >
        <SiteHeader />
        <main className="flex-1 pb-16">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
