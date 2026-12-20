"use client";

import { useState } from "react";
import Image from "next/image";
import { Prodotto } from "@/data/montenotte";
import { useCart } from "@/context/CartContext";

export default function ProdottoCard({ prodotto }: { prodotto: Prodotto }) {
  const { aggiungiAlCarrello } = useCart();
  const [selezionati, setSelezionati] = useState<string[]>([]);

  const max = prodotto.maxOpzioni ?? 1;
  const haOpzioni = Boolean(prodotto.opzioni && prodotto.opzioni.length > 0);

  const toggleOpzione = (gusto: string) => {
    setSelezionati((prev) => {
      if (prev.includes(gusto)) {
        return prev.filter((g) => g !== gusto);
      }
      if (max === 1) {
        return [gusto];
      }
      if (prev.length >= max) {
        return [...prev.slice(1), gusto];
      }
      return [...prev, gusto];
    });
  };

  const prontoPerAggiunta = !haOpzioni || selezionati.length > 0;

  const handleAggiungi = () => {
    if (!prontoPerAggiunta) return;
    aggiungiAlCarrello(prodotto, selezionati);
    setSelezionati([]);
  };

  return (
    <article className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="relative h-52 w-full bg-[#F4F3F6] overflow-hidden">
          <Image
            src={prodotto.immagine}
            alt={prodotto.nome}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          {prodotto.badge && (
            <span className="absolute top-3 left-3 bg-white/95 text-[#3E2723] text-[11px] font-medium px-3 py-1 rounded-full shadow-2xs">
              {prodotto.badge}
            </span>
          )}
        </div>

        <div className="p-6 space-y-2.5">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-serif text-xl text-stone-900 leading-snug">
              {prodotto.nome}
            </h3>
            <span className="text-sm font-semibold text-[#3E2723] shrink-0">
              € {prodotto.prezzo.toFixed(2)}
            </span>
          </div>

          <p className="text-[11px] uppercase tracking-wider text-[rgb(159,154,143)] font-medium">
            {prodotto.unita}
          </p>

          <p className="text-xs text-stone-500 font-light leading-relaxed">
            {prodotto.descrizione}
          </p>

          {/* Selettore Gusti / Varianti */}
          {haOpzioni && prodotto.opzioni && (
            <div className="pt-2 space-y-2 border-t border-stone-100">
              <p className="text-[11px] font-medium text-[#3E2723]">
                {max > 1
                  ? `Scegli fino a ${max} gusti (${selezionati.length}/${max}):`
                  : "Scegli la variante:"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {prodotto.opzioni.map((gusto) => {
                  const attivo = selezionati.includes(gusto);
                  return (
                    <button
                      key={gusto}
                      type="button"
                      onClick={() => toggleOpzione(gusto)}
                      className={`px-2.5 py-1 rounded-full text-[11px] transition-colors cursor-pointer ${
                        attivo
                          ? "bg-[#3E2723] text-[#faf7ed] font-medium"
                          : "bg-[#faf7ed] text-stone-700 border border-[rgb(159,154,143)]/40 hover:bg-[#ece7e7]"
                      }`}
                    >
                      {gusto}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <button
          type="button"
          onClick={handleAggiungi}
          disabled={!prontoPerAggiunta}
          className={`w-full text-xs font-medium py-3 rounded-full transition-colors ${
            prontoPerAggiunta
              ? "bg-[#faf7ed] hover:bg-[#3E2723] text-[#3E2723] hover:text-[#faf7ed] border border-[rgb(159,154,143)]/40 hover:border-[#3E2723] cursor-pointer"
              : "bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed"
          }`}
        >
          {prontoPerAggiunta
            ? "+ Aggiungi all\u2019ordine"
            : max > 1
              ? `Seleziona almeno 1 gusto`
              : "Seleziona una variante"}
        </button>
      </div>
    </article>
  );
}
