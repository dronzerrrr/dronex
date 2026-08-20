import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRONEX — Digital Experiences Built for Growth",
  description:
    "DRONEX builds high-performance websites, web applications, e-commerce experiences, AI solutions and business automation for ambitious businesses.",
  keywords: [
    "web development",
    "website development",
    "web design",
    "web applications",
    "e-commerce development",
    "AI solutions",
    "business automation",
    "DRONEX",
  ],
  openGraph: {
    title: "DRONEX — Digital Experiences Built for Growth",
    description:
      "Modern websites, web applications, AI solutions and digital experiences built for businesses that want to grow.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DRONEX — Digital Experiences Built for Growth",
    description:
      "Modern websites, web applications, AI solutions and digital experiences built for businesses that want to grow.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}