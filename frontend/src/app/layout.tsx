import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const handwriting = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "600",
});

const editorial = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: "500",
});

const body = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Manifesto",
  description: "Your future, in your own words.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${handwriting.variable} ${editorial.variable} ${body.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
