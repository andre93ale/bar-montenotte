import Image from "next/image";
import Link from "next/link";
import { DATI_BAR } from "@/data/montenotte";

export const metadata = {
  title: "La Storia dal 1929",
  description:
    "Dal 1929 un punto di riferimento in Piazza della Vittoria a Cairo Montenotte per pasticceria, gelateria artigianale e aperitivi.",
};

export default function ChiSiamoPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      <div className="max-w-2xl mx-auto flex flex-col items-center space-y-2.5 text-center">
        <Image
          src="/images/list.svg"
          alt=""
          width={60}
          height={60}
          aria-hidden="true"
          className="w-16 h-16 object-contain opacity-85"
        />
        <span className="text-[11px] uppercase tracking-[0.25em] text-[rgb(159,154,143)] font-medium">
          Cairo Montenotte • Dal 1929
        </span>
        <h1 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723]">
          Quasi un secolo di dolcezza in Piazza della Vittoria
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white p-6 sm:p-10 rounded-3xl border border-stone-200/70 shadow-xs">
        <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-[#F4F3F6]">
          <Image
            src="/images/locale.jpg"
            alt="Atmosfera caffè bistrot Montenotte"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-4 text-sm text-stone-600 leading-relaxed">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#3E2723]">
            Tradizione artigianale e spirito contemporaneo
          </h2>
          <p>
            Affacciato su Piazza della Vittoria nel cuore di Cairo Montenotte,
            il{" "}
            <strong className="font-medium text-[#3E2723]">
              Bar Gelateria Montenotte
            </strong>{" "}
            custodisce dal 1929 il piacere dell&apos;accoglienza e delle
            preparazioni fatte con cura.
          </p>
          <p>
            Ogni mattina sforniamo brioches fragranti e pasticceria fresca,
            prepariamo gelato artigianale mantecato con ingredienti selezionati
            — incluse proposte completamente prive di latte e derivati — e
            granite siciliane servite con panna montata.
          </p>
          <p>
            Nel pomeriggio e all&apos;ora dell&apos;aperitivo, il locale si
            trasforma in un punto d&apos;incontro vivace con proposte bistrot,
            cocktail selezionati e birre artigianali del territorio.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="bg-white border border-[rgb(159,154,143)]/35 p-6 rounded-3xl space-y-1.5">
          <p className="font-serif font-bold text-3xl text-[#3E2723]">1929</p>
          <p className="text-xs font-medium uppercase tracking-wider text-stone-800">
            Tradizione Storica
          </p>
          <p className="text-xs text-stone-600">
            Un punto di riferimento nel centro di Cairo Montenotte.
          </p>
        </div>
        <div className="bg-white border border-[rgb(159,154,143)]/35 p-6 rounded-3xl space-y-1.5">
          <p className="font-serif font-bold text-3xl text-[#3E2723]">100%</p>
          <p className="text-xs font-medium uppercase tracking-wider text-stone-800">
            Lavorazione Artigianale
          </p>
          <p className="text-xs text-stone-600">
            Gelati, granite, lievitati e torte preparati con cura.
          </p>
        </div>
        <div className="bg-white border border-[rgb(159,154,143)]/35 p-6 rounded-3xl space-y-1.5">
          <p className="font-serif font-bold text-3xl text-[#3E2723]">
            7:00–20:00
          </p>
          <p className="text-xs font-medium uppercase tracking-wider text-stone-800">
            Dal Martedì alla Domenica
          </p>
          <p className="text-xs text-stone-600">{DATI_BAR.indirizzo}</p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/prenota"
          className="inline-block bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] text-xs uppercase tracking-widest font-medium px-8 py-3.5 rounded-full transition-colors"
        >
          Vieni a trovarci o prenota un tavolo
        </Link>
      </div>
    </div>
  );
}
