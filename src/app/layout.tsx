import type { Metadata } from "next";
import { Syne, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { StickyBookingBar } from "@/components/StickyBookingBar";
import { YachtAssistant } from "@/components/YachtAssistant";

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yaxta Baku | Premium Yaxta Kirayəsi və Tədbirlər",
  description:
    "Premium yaxta kirayəsi, tədbirlər, fotosessiyalar və özəl günlər üçün xüsusi rezervasiya sistemi. Bakı buxtası.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az" className={`${syne.variable} ${outfit.variable}`}>
      <body className="font-body antialiased">
        <AppProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <StickyBookingBar />
          <YachtAssistant />
        </AppProvider>
      </body>
    </html>
  );
}
