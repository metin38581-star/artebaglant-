import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://artebaglant-.vercel.app"),
  title: "Arte Bağlantı Elemanları | Güvenin Bağlantı Noktası",
  description:
    "Piton kanca, çelik dübel, karabina, saplamalı çelik dübel açık ağız ve kapalı ağız üretimi. Endüstriyel kalitede bağlantı elemanları.",
  keywords: [
    "bağlantı elemanları",
    "çelik dübel",
    "piton kanca",
    "karabina",
    "saplamalı dübel açık ağız",
    "saplamalı dübel kapalı ağız",
    "Arte Bağlantı",
  ],
  openGraph: {
    title: "Arte Bağlantı Elemanları",
    description: "Endüstriyel kalitede bağlantı elemanları üretimi",
    type: "website",
    locale: "tr_TR",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
