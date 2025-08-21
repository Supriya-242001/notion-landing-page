import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My app",
  description: "A Notion-like landing page in Next.js with SSR and SSG examples."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-hero-gradient">
        {children}
      </body>
    </html>
  );
}