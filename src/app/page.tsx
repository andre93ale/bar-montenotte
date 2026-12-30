"use client";

import Link from "next/link";
import Image from "next/image";
import { DATI_BAR, PRODOTTI } from "@/data/montenotte";
import ProdottoCard from "@/components/ProdottoCard";

export default function HomePage() {
  return (
    <div className="bg-[#faf7ed] text-stone-800">
      {/* HERO A TUTTO SCHERMO CON HEADER TRASPARENTE SOPRA */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center px-4 sm:px-6 overflow-hidden">
        <Image
          src="/images/locale.jpg"
          alt="Montenotte Bar Pasticceria Gelateria Piazza della Vittoria"
          fill
          fetchPriority="high"
          quality={70}
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Velo caldo con contrasto ottimizzato per la leggibilità del testo */}
        <div className="absolute inset-0 bg-linear-to-b from-stone-950/60 via-stone-950/35 to-[#faf7ed]" />

        <div className="relative z-10 max-w-3xl mx-auto pt-24 pb-10 flex flex-col items-center">
          <span className="inline-block mt-6 bg-white/95 backdrop-blur-xs text-[#3E2723] text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold px-4 py-1.5 rounded-full shadow-xs">
            Piazza della Vittoria • Dal 1929
          </span>

          <h1
            style={{ textShadow: "0 2px 24px rgba(15, 10, 5, 0.75)" }}
            className="mt-5 font-serif font-semibold text-4xl sm:text-5xl md:text-6xl text-white leading-[1.12]"
          >
            L&apos;arte della dolcezza a Cairo Montenotte
          </h1>
          <p
            style={{ textShadow: "0 1px 14px rgba(15, 10, 5, 0.8)" }}
            className="mt-5 mb-10 text-lg sm:text-xl text-white font-medium max-w-xl mx-auto leading-relaxed"
          >
            Colazioni artigianali, granite siciliane, gelato mantecato fresco e
            aperitivi bistrot nel cuore della piazza.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <Link
              href="/shop"
              className="w-73.75 sm:w-auto bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] text-sm uppercase tracking-[0.18em] font-semibold px-6 sm:px-8 py-4 rounded-full transition-all shadow-md text-center"
            >
              Ordina Online
            </Link>
            <Link
              href="/prenota"
              className="w-73.75 sm:w-auto bg-white hover:bg-stone-50 text-stone-900 text-sm uppercase tracking-[0.18em] font-semibold px-6 sm:px-8 py-4 rounded-full transition-all shadow-md text-center"
            >
              Prenota Tavolo o Torta
            </Link>
          </div>
        </div>
      </section>
      {/* Sezione Storia */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center space-y-5">
        <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#3E2723] font-semibold">
          Benvenuti al locale
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3E2723]">
          Tradizione e passione dal 1929
        </h2>
        <p className="text-base sm:text-lg text-stone-800 font-normal leading-relaxed">
          Nel cuore della piazza, uniamo pasticceria artigianale, gelato fresco
          e bistrot contemporaneo con ingredienti genuini e lievitazioni lente.
        </p>
        <Link
          href="/menu"
          className="inline-block text-sm uppercase tracking-[0.18em] text-[#3E2723] font-semibold underline underline-offset-4"
        >
          Sfoglia la Carta →
        </Link>
      </section>
      {/* Fascia Prenotazione Finale */}
      <section className="bg-stone-100 border-t border-stone-200 py-16 px-6 text-center space-y-5">
        <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#3E2723] font-semibold">
          In Piazza della Vittoria
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#3E2723]">
          Prenota il tuo tavolo o una torta
        </h2>
        <p className="text-sm sm:text-base text-stone-800 font-medium">
          Piazza della Vittoria, 28 • Mar - Dom: 07:00 - 20:00 (Chiuso il
          Lunedì)
        </p>
        <Link
          href="/prenota"
          className="inline-block bg-[#3E2723] text-white px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.18em] font-semibold"
        >
          Vai alle Prenotazioni
        </Link>
      </section>
    </div>
  );
}
