import type { Metadata, Viewport } from "next";
import { Playfair_Display, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aanati Cafe | More Than A Cafe",
  description: "Welcome to Aanati Cafe in Hyderabad. A cozy, vintage cafe where conversations begin, creativity grows, and comforting food brings people together. Vintage radio, board games, hand-crafted decor, and signature culinary delights.",
  keywords: ["Aanati Cafe", "Vintage Cafe Hyderabad", "Cozy Cafe Hyderabad", "Best Cafe in Hyderabad", "Aanati Cafe Menu", "Board games cafe Hyderabad"],
  authors: [{ name: "Aanati Cafe" }],
  openGraph: {
    title: "Aanati Cafe | More Than A Cafe",
    description: "Welcome to Aanati Cafe in Hyderabad. A cozy, vintage cafe with nostalgic vibes, hand-crafted details, and warm hospitality.",
    url: "https://aanaticafe.com",
    siteName: "Aanati Cafe",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Keep it accessible but optimized
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${caveat.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="bg-warm-offwhite text-walnut font-sans min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

