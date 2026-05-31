import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "Astrology Match - Moon Phase Compatibility Cards",
    template: "%s | Astrology Match"
  },
  description: "Create a no-account astrology compatibility match with a moon phase soulmate visual, synastry-style score, AI-art story card, and optional PDF report.",
  keywords: [
    "astrology compatibility",
    "moon phase compatibility",
    "synastry calculator",
    "relationship astrology",
    "share card generator",
    "AI astrology card"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Astrology Match",
    description: "Run the moon phase and synastry match they secretly want to see.",
    url: "/",
    siteName: "Astrology Match",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrology Match",
    description: "Moon phase compatibility, synastry scores, and AI-art story cards."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-void font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
