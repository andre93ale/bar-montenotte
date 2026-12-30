import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Montenotte | Bar, Pasticceria & Gelateria dal 1929 — Cairo Montenotte",
    template: "%s | Montenotte Bar Gelateria",
  },
  description:
    "In Piazza della Vittoria a Cairo Montenotte dal 1929: colazioni artigianali, gelato, granite siciliane, torte su ordinazione e aperitivi bistrot.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${jakarta.variable} ${lora.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#faf7ed] text-stone-800 font-sans font-normal text-base antialiased selection:bg-amber-200 selection:text-[#3E2723]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
