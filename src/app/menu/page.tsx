import Link from "next/link";
import { CARTA_MENU, DATI_BAR } from "@/data/montenotte";
import Image from "next/image";

export const metadata = {
  title: "La Carta del Bar & Bistrot",
  description:
    "Colazioni, caffetteria, gelateria artigianale, granite siciliane e aperitivi in Piazza della Vittoria a Cairo Montenotte.",
};

export default function MenuPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="max-w-2xl mx-auto flex flex-col items-center space-y-2.5 text-center">
        <Image
          src="/images/ordering.svg"
          alt=""
          width={48}
          height={48}
          aria-hidden="true"
          className="w-12 h-12 object-contain opacity-85"
        />
        <span className="text-[11px] uppercase tracking-[0.25em] text-[rgb(159,154,143)] font-medium">
          Dalla Mattina all&apos;Aperitivo
        </span>
        <h1 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723]">
          La Nostra Carta
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">
          {DATI_BAR.orari} • {DATI_BAR.indirizzo}
        </p>
      </div>

      <div className="space-y-8">
        {CARTA_MENU.map((sezione) => (
          <section
            key={sezione.fascia}
            className={`rounded-3xl border p-6 sm:p-8 space-y-6 ${sezione.colore}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/80 pb-4">
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#3E2723]">
                {sezione.fascia}
              </h2>
              <span className="text-xs uppercase tracking-widest text-[#5D4037] font-medium">
                {sezione.orario}
              </span>
            </div>

            <div className="space-y-4">
              {sezione.voci.map((voce) => (
                <div
                  key={voce.nome}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 bg-white/90 p-4 rounded-2xl"
                >
                  <div>
                    <h3 className="text-sm font-medium text-stone-900">
                      {voce.nome}
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">{voce.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#3E2723] shrink-0">
                    {voce.prezzo}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="text-center pt-4">
        <Link
          href="/shop"
          className="inline-block bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] text-xs uppercase tracking-widest font-medium px-8 py-3.5 rounded-full transition-colors"
        >
          Ordina d&apos;asporto nello Shop →
        </Link>
      </div>
    </div>
  );
}
