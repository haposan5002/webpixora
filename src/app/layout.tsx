import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pixora Studio - Jasa Foto Produk Profesional",
  description: "Pixora Studio menyediakan jasa foto produk profesional dengan harga terjangkau. Paket lengkap untuk kebutuhan fotografi produk Anda.",
  keywords: ["Pixora Studio", "foto produk", "fotografi", "jasa foto", "product photography", "studio foto"],
  authors: [{ name: "Pixora Studio Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Pixora Studio - Jasa Foto Produk Profesional",
    description: "Jasa foto produk profesional dengan harga terjangkau",
    url: "https://pixorastudio.com",
    siteName: "Pixora Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixora Studio - Jasa Foto Produk Profesional",
    description: "Jasa foto produk profesional dengan harga terjangkau",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
