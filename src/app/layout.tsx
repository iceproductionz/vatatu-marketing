import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#17202C",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vatatu.co"),
  title: {
    default: "Vatatu Limited | UK software house",
    template: "%s | Vatatu Limited",
  },
  description:
    "Software for family, people, and growth. Vatatu Limited is a UK software house building products, bespoke web applications, APIs, and cloud platforms.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    title: "Vatatu Limited | UK software house",
    description:
      "Software for family, people, and growth. A UK software house building products, bespoke web applications, APIs, and cloud platforms.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vatatu Limited" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
