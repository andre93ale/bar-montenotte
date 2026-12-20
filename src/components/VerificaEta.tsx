"use client";

interface VerificaEtaProps {
  statoEta: "non-verificato" | "maggiorenne" | "minorenne";
  onChange: (stato: "maggiorenne" | "minorenne") => void;
}

export default function VerificaEta({ statoEta, onChange }: VerificaEtaProps) {
  return (
    <div className="rounded-2xl border border-[rgb(159,154,143)]/45 bg-white p-4 space-y-3">
      <div className="space-y-1">
        <p className="font-serif font-bold text-base text-[#3E2723]">
          Benvenuto/a!
        </p>
        <p className="text-xs text-stone-700 leading-relaxed">
          In Italia è vietata la vendita e la somministrazione di alcolici ai
          minori di 18 anni. Dobbiamo essere sicuri che tu abbia almeno 18 anni
          per procedere con l&apos;ordine o la prenotazione.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange("maggiorenne")}
          className={`py-2.5 px-3 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
            statoEta === "maggiorenne"
              ? "bg-[#3E2723] text-[#faf7ed] shadow-2xs"
              : "bg-[#faf7ed] text-[#3E2723] border border-[#3E2723]/40 hover:bg-[#ece7e7]"
          }`}
        >
          Ho più di 18 anni
        </button>

        <button
          type="button"
          onClick={() => onChange("minorenne")}
          className={`py-2.5 px-3 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
            statoEta === "minorenne"
              ? "bg-red-800 text-white shadow-2xs"
              : "bg-[#faf7ed] text-stone-700 border border-stone-300 hover:bg-[#ece7e7]"
          }`}
        >
          Ho meno di 18 anni
        </button>
      </div>

      {statoEta === "minorenne" && (
        <p
          role="alert"
          className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-xl p-2.5 leading-relaxed"
        >
          Non è possibile completare ordini o prenotazioni online per i minori
          di 18 anni. Per prodotti analcolici di pasticceria o gelateria
          rivolgiti direttamente al banco o chiedi a un adulto.
        </p>
      )}
    </div>
  );
}
