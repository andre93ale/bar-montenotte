"use client";

import { useState } from "react";
import Image from "next/image";
import { PRODOTTI, CategoriaProdotto, DATI_BAR } from "@/data/montenotte";
import ProdottoCard from "@/components/ProdottoCard";

const FILTRI: { label: string; value: "tutte" | CategoriaProdotto }[] = [
  { label: "Tutte le proposte", value: "tutte" },
  { label: "Colazione & Brioches", value: "colazione" },
  { label: "Gelateria & Granite", value: "gelateria" },
  { label: "Torte & Lievitati", value: "torte" },
  { label: "Aperitivo Bistrot", value: "aperitivo" },
];

export default function ShopPage() {
  const [filtro, setFiltro] = useState<"tutte" | CategoriaProdotto>("tutte");

  const prodottiFiltrati =
    filtro === "tutte"
      ? PRODOTTI
      : PRODOTTI.filter((p) => p.categoria === filtro);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto flex flex-col items-center space-y-3">
        <Image
          src="/images/teapot.svg"
          alt=""
          width={48}
          height={48}
          aria-hidden="true"
          className="w-12 h-12 object-contain opacity-85"
        />
        <span className="text-[11px] uppercase tracking-[0.25em] text-[rgb(159,154,143)] font-medium">
          Ordina & Ritira in Piazza
        </span>
        <h1 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723]">
          La Bottega Online
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Scegli le nostre preparazioni artigianali, seleziona i gusti o le
          varianti desiderate e invia l&apos;ordine per il ritiro in Piazza
          della Vittoria. ({DATI_BAR.notaWhatsapp})
        </p>
      </div>

      {/* Filtri Categoria */}
      <div className="flex flex-wrap justify-center gap-2">
        {FILTRI.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setFiltro(tab.value)}
            className={`px-5 py-2 rounded-full text-xs tracking-wide transition-colors cursor-pointer ${
              filtro === tab.value
                ? "bg-[#3E2723] text-[#faf7ed] font-medium shadow-xs"
                : "bg-[#F4F3F6] text-stone-700 hover:bg-[#ece7e7]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Griglia Prodotti con Selettore Gusti */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {prodottiFiltrati.map((prodotto) => (
          <ProdottoCard key={prodotto.id} prodotto={prodotto} />
        ))}
      </div>
    </div>
  );
}
