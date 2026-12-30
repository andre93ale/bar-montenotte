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
        {/* Velo caldo luminoso che sfuma verso #faf7ed */}
        <div className="absolute inset-0 bg-linear-to-b from-stone-950/60 via-stone-950/35 to-[#faf7ed]" />
        <div className="relative z-10 max-w-3xl mx-auto pt-24 pb-10 flex flex-col items-center">
          <span className="inline-block mt-6 bg-white/95 backdrop-blur-xs text-[#3E2723] text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold px-4 py-1.5 rounded-full shadow-xs">
            Piazza della Vittoria • Dal 1929
          </span>

          <h1
            style={{ textShadow: "0 2px 24px rgba(15, 10, 5, 0.75)" }}
            className="mt-5 font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-[1.12]"
          >
            L&apos;arte della dolcezza a Cairo Montenotte
          </h1>

          <p
            style={{ textShadow: "0 2px 16px rgba(15, 10, 5, 0.8)" }}
            className="mt-5 mb-10 text-lg sm:text-xl text-white font-medium max-w-xl mx-auto leading-relaxed"
          >
            Colazioni artigianali, granite siciliane, gelato mantecato fresco e
            aperitivi bistrot nel cuore della piazza.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <Link
              href="/shop"
              className="w-73.75 sm:w-auto bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] text-sm uppercase tracking-[0.18em] font-semibold px-5 sm:px-8 py-4 rounded-full transition-all shadow-md text-center"
            >
              Ordina Online
            </Link>
            <Link
              href="/prenota"
              className="w-73.75 sm:w-auto bg-white hover:bg-stone-50 text-stone-900 text-sm uppercase tracking-[0.18em] font-semibold px-5 sm:px-8 py-4 rounded-full transition-all shadow-md text-center"
            >
              Prenota Tavolo o Torta
            </Link>
          </div>
        </div>
      </section>
      {/* SEZIONE UNICA: STORIA + SPECIALITÀ */}
      <section className="bg-[#faf7ed] pt-8 pb-15 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Blocco 1: Storia */}
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <Image
              src="/images/colazione.svg"
              alt=""
              width={56}
              height={56}
              aria-hidden="true"
              className="w-14 h-14 object-contain opacity-85 mb-3"
            />
            <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#3E2723] font-semibold mb-2">
              Benvenuti al Montenotte
            </span>
            <h2 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723]">
              Una storia di famiglia e passione dal 1929
            </h2>
            <div className="w-12 h-px bg-[rgb(159,154,143)] mx-auto my-5" />
            <p className="text-base sm:text-lg text-stone-800 font-normal leading-relaxed mb-6">
              Affacciato su Piazza della Vittoria, il nostro locale unisce la
              tradizione della pasticceria e gelateria artigianale al piacere di
              un bistrot contemporaneo. Ogni creazione nasce da ingredienti
              genuini, lievitazioni lente e attenzione per ogni ospite.
            </p>
            <Link
              href="/menu"
              className="text-sm uppercase tracking-[0.18em] text-[#3E2723] font-semibold border-b border-[rgb(159,154,143)] pb-1 hover:border-[#3E2723] transition-colors"
            >
              Sfoglia la Carta del Bar →
            </Link>
          </div>
          {/* Blocco 2: Vetrina Prodotti */}
          <div className="space-y-12">
            <div className="text-center flex flex-col items-center">
              <Image
                src="/images/cake.svg"
                alt=""
                width={48}
                height={48}
                aria-hidden="true"
                className="w-12 h-12 object-contain opacity-85 mb-3"
              />
              <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#3E2723] font-semibold mb-2">
                Bottega Online
              </span>
              <h2 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723]">
                Le Nostre Specialità da Ritirare
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODOTTI.map((prodotto) => (
                <ProdottoCard key={prodotto.id} prodotto={prodotto} />
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* FASCIA PRENOTAZIONE CON DISSOLVENZA MORBIDA VERSO #faf7ed */}
      <section className="relative py-15 px-4 sm:px-6 overflow-hidden">
        {/* Livello sfumato orizzontale con dissolvenza superiore verso #faf7ed */}
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 35%, black 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 35%, black 100%)",
          }}
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-pink-50 via-[#faf7ed] to-[#9F9A8F]/15"
        />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center">
          <Image
            src="/images/coffe_shop.svg"
            alt=""
            width={56}
            height={56}
            aria-hidden="true"
            className="w-14 h-14 object-contain opacity-85 mb-3"
          />
          <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#3E2723] font-semibold mb-2">
            In Piazza della Vittoria
          </span>
          <h2 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723] mb-4">
            Prenota il tuo tavolo o una torta artigianale
          </h2>
          <p className="text-sm sm:text-base text-stone-800 font-medium max-w-xl mx-auto mb-6">
            {DATI_BAR.indirizzo} • {DATI_BAR.orari}
          </p>
          <Link
            href="/prenota"
            className="inline-block bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] text-sm uppercase tracking-[0.18em] font-semibold px-8 py-3.5 rounded-full transition-colors"
          >
            Vai alle Prenotazioni
          </Link>
        </div>
      </section>
    </div>
  );
}
