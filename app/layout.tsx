import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neeraj Enterprises | Premium Handwoven Sarees",
  description: "Discover the finest collection of handwoven Banarasi, Kanjivaram, and Chanderi sarees. Luxury craftsmanship, timeless elegance.",
  keywords: "sarees, banarasi, kanjivaram, chanderi, silk sarees, handwoven, indian fashion, luxury sarees",
  authors: [{ name: "Neeraj Enterprises" }],
  openGraph: {
    title: "Neeraj Enterprises | Premium Handwoven Sarees",
    description: "Discover the finest collection of handwoven Banarasi, Kanjivaram, and Chanderi sarees.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
