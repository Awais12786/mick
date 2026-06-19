import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. G. Mick Smith | Legacy Book Strategist for Executives & Founders",
  description: "Transform your decades of leadership, expertise, and intellectual capital into a professionally positioned book. Executive Book Coaching, Ghostwriting, and Manuscript Diagnostics by Dr. G. Mick Smith.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
