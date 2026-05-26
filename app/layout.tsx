import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fishly | Fresh Premium Sea Fish Delivery in Chennai",
  description:
    "Order fresh premium sea fish in Chennai from Fishly. Direct Kasimedu harbour sourcing, hygienic cleaning, and fast local delivery.",
  keywords: [
    "Fishly",
    "fresh fish delivery Chennai",
    "Kasimedu fish delivery",
    "sea fish Chennai",
    "Vanjiram fish",
    "fresh seafood delivery"
  ],
  openGraph: {
    title: "Fishly | Fresh Premium Sea Fish Delivered to Your Doorstep",
    description:
      "Directly sourced from Kasimedu harbour with premium quality at affordable prices.",
    type: "website",
    locale: "en_IN"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
