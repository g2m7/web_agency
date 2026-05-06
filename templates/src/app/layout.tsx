import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { getContent } from "@/lib/content";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const content = getContent();

export const metadata: Metadata = {
  title: content.seo.title,
  description: content.seo.description,
  openGraph: {
    title: content.seo.title,
    description: content.seo.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inject brand colors as CSS custom properties
  const brandStyles = `
    :root {
      --brand-primary: ${content.brand.primary_color};
      --brand-accent: ${content.brand.accent_color};
      --brand-dark: ${content.brand.dark_color};
    }
  `;

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased scroll-smooth`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: brandStyles }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
