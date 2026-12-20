"use client";

import { useState } from "react";
import { DATI_BAR } from "@/data/montenotte";
import Image from "next/image";
import VerificaEta from "@/components/VerificaEta";

export default function PrenotaPage() {
  const [tipo, setTipo] = useState("Tavolo Aperitivo in Piazza");
  const [persone, setPersone] = useState("2 persone");
  const [dataOra, setDataOra] = useState("");
  const [nome, setNome] = useState("");
  const [note, setNote] = useState("");
  const [statoEta, setStatoEta] = useState<
    "non-verificato" | "maggiorenne" | "minorenne"
  >("non-verificato");
  const isAperitivo = tipo === "Tavolo Aperitivo in Piazza";
  const invioConsentito = !isAperitivo || statoEta === "maggiorenne";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invioConsentito) {
      return;
    }
    const testo = `Ciao Montenotte! Vorrei prenotare:\n• Servizio: ${tipo}\n• Dettagli/Persone: ${persone}\n• Quando: ${dataOra}\n• Nome: ${nome}${
      note ? `\n• Richieste particolari: ${note}` : ""
    }`;

    const url = new URL("https://wa.me");
    url.pathname = "/" + DATI_BAR.whatsapp;
    url.searchParams.set("text", testo);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="max-w-2xl mx-auto flex flex-col items-center space-y-2.5 text-center">
        <Image
          src="/images/reservation.svg"
          alt=""
          width={56}
          height={56}
          aria-hidden="true"
          className="w-14 h-14 object-contain opacity-85"
        />
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#5D4037] font-medium">
          Piazza della Vittoria, 28
        </span>
        <h1 className="font-serif font-bold text-[34px] sm:text-[44px] leading-[1.15] tracking-tight text-[#3E2723]">
          Prenota Tavolo o Dolce su Misura
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Riserva il tuo tavolo per colazione o aperitivo in piazza, oppure
          richiedi una torta artigianale personalizzata per la tua festa.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-[rgb(159,154,143)]/35 p-6 sm:p-10 shadow-xs space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-700">
              Cosa desideri prenotare *
            </label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-[#f9f7ee] px-3.5 py-2.5 text-xs text-stone-800 focus:outline-none focus:border-[#5D4037]"
            >
              <option value="Tavolo Aperitivo in Piazza">
                Tavolo Aperitivo in Piazza
              </option>
              <option value="Tavolo Colazione / Merenda">
                Tavolo Colazione / Merenda
              </option>
              <option value="Torta Artigianale su Ordinazione">
                Torta Artigianale su Ordinazione
              </option>
              <option value="Rinfresco / Evento Privato">
                Rinfresco / Evento Privato
              </option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-700">
              Numero persone / Porzioni torta *
            </label>
            <input
              type="text"
              required
              value={persone}
              onChange={(e) => setPersone(e.target.value)}
              placeholder="Es. 4 persone oppure torta per 8"
              className="w-full rounded-xl border border-stone-200 bg-[#f9f7ee] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#5D4037]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-700">
              Giorno e Orario *
            </label>
            <input
              type="text"
              required
              value={dataOra}
              onChange={(e) => setDataOra(e.target.value)}
              placeholder="Es. Sabato alle 18:30"
              className="w-full rounded-xl border border-stone-200 bg-[#f9f7ee] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#5D4037]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-700">
              Il tuo Nome e Cognome *
            </label>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Mario Rossi"
              className="w-full rounded-xl border border-stone-200 bg-[#f9f7ee] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#5D4037]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-stone-700">
            Note, gusti o intolleranze (facoltativo)
          </label>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Es. Tavolo all'aperto, torta al pistacchio con scritta auguri, opzioni senza lattosio..."
            className="w-full rounded-xl border border-stone-200 bg-[#f9f7ee] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#5D4037]"
          />
        </div>
        {isAperitivo && (
          <VerificaEta statoEta={statoEta} onChange={setStatoEta} />
        )}

        <button
          type="submit"
          disabled={!invioConsentito}
          className={`w-full text-xs uppercase tracking-widest font-medium py-3.5 rounded-full transition-colors ${
            invioConsentito
              ? "bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] cursor-pointer shadow-sm"
              : "bg-stone-200 text-stone-500 cursor-not-allowed"
          }`}
        >
          Invia Richiesta su WhatsApp
        </button>

        <p className="text-[11px] text-center text-stone-500">
          {DATI_BAR.notaWhatsapp} • {DATI_BAR.orari}
        </p>
      </form>
    </div>
  );
}
