import type { Metadata } from "next";
import "./globals.css";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export const metadata: Metadata = {
  title: "Rayfield Systems - AI-Powered Energy Automation",
  description: "Transform your energy management with intelligent automation and real-time optimization.",
  keywords: ["energy automation", "AI", "machine learning", "energy optimization"],
  openGraph: {
    title: "Rayfield Systems - AI-Powered Energy Automation",
    description: "Transform your energy management with intelligent automation and real-time optimization.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-white">
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
