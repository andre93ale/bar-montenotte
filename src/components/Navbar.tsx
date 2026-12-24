"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const LINKS_SX = [
  { label: "Home", href: "/" },
  { label: "La Carta", href: "/menu" },
  { label: "Dal 1929", href: "/chi-siamo" },
];

const LINKS_DX = [
  { label: "Shop Online", href: "/shop" },
  { label: "Prenota", href: "/prenota" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { setCarrelloAperto, totalePezzi } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      style={{
        background: isTransparent
          ? "linear-gradient(to bottom, rgba(24, 15, 10, 0.68) 0%, rgba(24, 15, 10, 0.28) 65%, rgba(24, 15, 10, 0) 100%)"
          : "#ffffff",
        boxShadow: isTransparent ? "none" : "0 2px 16px rgba(62, 39, 35, 0.06)",
        borderBottom: isTransparent ? "none" : "1px solid #EFECE6",
      }}
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 transition-all duration-300`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-24 md:h-28">
          {/* Pulsante menu mobile a sinistra */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Apri menu"
            className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isTransparent
                ? "bg-black/30 text-white backdrop-blur-xs"
                : "bg-[#faf7ed] text-[#3E2723] border border-stone-200"
            }`}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          {/* Menu Desktop Sinistra */}
          <nav className="hidden md:flex items-center gap-8 flex-1">
            {LINKS_SX.map((link) => {
              const attivo = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm uppercase tracking-[0.14em] transition-colors pb-1 ${
                    isTransparent
                      ? attivo
                        ? "text-white font-semibold border-b-2 border-white drop-shadow-sm"
                        : "text-white font-medium hover:text-white/85 drop-shadow-sm"
                      : attivo
                        ? "text-[#3E2723] font-semibold border-b-2 border-[#3E2723]"
                        : "text-[#5D4037] font-medium hover:text-[#3E2723]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Logo Circolare Centrale */}
          <Link href="/" className="shrink-0 flex items-center justify-center">
            <div
              className={`w-18 h-18 md:w-22 md:h-22 rounded-full overflow-hidden transition-all bg-[#faf7ed] ${
                isTransparent
                  ? "shadow-lg ring-2 ring-black/20"
                  : "border border-stone-200/90 shadow-xs"
              }`}
            >
              <Image
                src="/images/bar-montenotte-logo.png"
                alt="Montenotte Bar Gelateria dal 1929"
                width={150}
                height={150}
                preload
                className="w-full h-full object-cover scale-105"
              />
            </div>
          </Link>

          {/* Menu Desktop Destra + Carrello */}
          <div className="hidden md:flex items-center justify-end gap-8 flex-1">
            {LINKS_DX.map((link) => {
              const attivo = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm uppercase tracking-[0.14em] transition-colors pb-1 ${
                    isTransparent
                      ? attivo
                        ? "text-white font-semibold border-b-2 border-white drop-shadow-sm"
                        : "text-white font-medium hover:text-white/85 drop-shadow-sm"
                      : attivo
                        ? "text-[#3E2723] font-semibold border-b-2 border-[#3E2723]"
                        : "text-[#5D4037] font-medium hover:text-[#3E2723]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setCarrelloAperto(true)}
              className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all cursor-pointer ${
                isTransparent
                  ? "bg-[#faf7ed] hover:bg-white text-[#3E2723] shadow-md"
                  : "bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed]"
              }`}
            >
              <span>Ordine</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  isTransparent
                    ? "bg-[#3E2723]/15 text-[#3E2723]"
                    : "bg-white/20 text-white"
                }`}
              >
                {totalePezzi}
              </span>
            </button>
          </div>

          {/* Pulsante Carrello Mobile a destra */}
          <button
            type="button"
            onClick={() => setCarrelloAperto(true)}
            aria-label="Apri ordine"
            className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center text-xs font-medium ${
              isTransparent
                ? "bg-[#faf7ed] text-[#3E2723] shadow-md"
                : "bg-[#3E2723] text-[#faf7ed]"
            }`}
          >
            {totalePezzi}
          </button>
        </div>
      </div>

      {/* Menu Tendina Mobile */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 px-6 py-5 space-y-3 text-center text-stone-800">
          {[...LINKS_SX, ...LINKS_DX].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 text-sm uppercase tracking-widest ${
                pathname === link.href
                  ? "text-[#3E2723] font-medium"
                  : "text-stone-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
