import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexis-hk.com"),
  title: "NEXIS Hong Kong — Software Development, Design & IT Consulting",
  description:
    "Hong Kong branch of NEXIS. Full-cycle digital partner for businesses that need precision engineering — from analytics to architecture, from interface to infrastructure.",
  keywords: [
    "software development Hong Kong",
    "UI/UX design",
    "IT consulting Hong Kong",
    "product analytics",
    "web development",
    "mobile development",
  ],
  openGraph: {
    title: "NEXIS Hong Kong — Software Development, Design & IT Consulting",
    description:
      "Hong Kong branch of NEXIS. Full-cycle digital partner for businesses that need precision engineering.",
    type: "website",
    locale: "en_HK",
    url: "https://nexis-hk.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-HK">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
