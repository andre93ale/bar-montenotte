import Link from "next/link";
import { DATI_BAR } from "@/data/montenotte";

export default function Footer() {
  return (
    <footer className="bg-[#F4F3F6] border-t border-stone-200/80 text-stone-700 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm text-center">
        <div className="space-y-3">
          <p className="font-serif font-bold text-2xl text-[#3E2723]">
            Bar Montenotte — Dal 1929
          </p>
          <p className="text-sm leading-relaxed text-stone-700">
            Nel cuore di Piazza della Vittoria a Cairo Montenotte: colazioni
            sfogliate, gelateria artigianale, torte su ordinazione e aperitivi
            bistrot.
          </p>
          <a
            href={DATI_BAR.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3E2723] hover:underline pt-1"
          >
            <span>Seguici su Instagram (@montenottebargelateria)</span>
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 17L17 7M7 7h10v10"
              />
            </svg>
          </a>
        </div>

        <div className="space-y-2.5">
          <p className="text-sm uppercase tracking-widest font-semibold text-[#3E2723]">
            Esplora
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/menu"
                className="hover:text-[#3E2723] transition-colors"
              >
                La Carta del Bar
              </Link>
            </li>
            <li>
              <Link
                href="/shop"
                className="hover:text-[#3E2723] transition-colors"
              >
                Shop & Ritiro in Piazza
              </Link>
            </li>
            <li>
              <Link
                href="/prenota"
                className="hover:text-[#3E2723] transition-colors"
              >
                Prenota Tavolo o Torta
              </Link>
            </li>
            <li>
              <Link
                href="/chi-siamo"
                className="hover:text-[#3E2723] transition-colors"
              >
                La Storia dal 1929
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <p className="text-sm uppercase tracking-widest font-semibold text-[#3E2723]">
            Dove Siamo & Orari
          </p>
          <p className="leading-relaxed">{DATI_BAR.indirizzo}</p>
          <p>{DATI_BAR.orari}</p>
          <p className="text-[#3E2723] font-semibold pt-1">
            WhatsApp: {DATI_BAR.telefonoDisplay}
          </p>
          <p className="text-xs text-[#5D4037]">{DATI_BAR.notaWhatsapp}</p>
        </div>
      </div>

      <div className="border-t border-stone-200/80 py-5 text-center text-xs text-stone-700">
        © 2026 Montenotte Bar Pasticceria Gelateria — Cairo Montenotte (SV)
      </div>
    </footer>
  );
}
