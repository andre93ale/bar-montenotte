"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Prodotto, DATI_BAR } from "@/data/montenotte";
import Link from "next/link";
import VerificaEta from "@/components/VerificaEta";

export interface CartItem {
  chiave: string;
  prodotto: Prodotto;
  quantita: number;
  scelte?: string[];
}

interface CartContextType {
  carrello: CartItem[];
  carrelloAperto: boolean;
  setCarrelloAperto: (aperto: boolean) => void;
  aggiungiAlCarrello: (prodotto: Prodotto, scelte?: string[]) => void;
  aggiornaQuantita: (chiave: string, delta: number) => void;
  svuotaCarrello: () => void;
  totaleCarrello: number;
  totalePezzi: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [carrello, setCarrello] = useState<CartItem[]>([]);
  const [carrelloAperto, setCarrelloAperto] = useState(false);
  const [nomeCliente, setNomeCliente] = useState("");
  const [orarioRitiro, setOrarioRitiro] = useState("");
  const [noteOrdine, setNoteOrdine] = useState("");
  const [statoEta, setStatoEta] = useState<
    "non-verificato" | "maggiorenne" | "minorenne"
  >("non-verificato");

  const contieneAlcolici = carrello.some(
    (item) =>
      item.prodotto.categoria === "aperitivo" ||
      item.prodotto.id === "aperitivo-gin-bistrot",
  );
  const invioConsentito = !contieneAlcolici || statoEta === "maggiorenne";

  const aggiungiAlCarrello = (prodotto: Prodotto, scelte?: string[]) => {
    const sceltePulite = scelte && scelte.length > 0 ? scelte : undefined;
    const chiave = sceltePulite
      ? `${prodotto.id}::${sceltePulite.join(",")}`
      : prodotto.id;

    setCarrello((prev) => {
      const esistente = prev.find((i) => i.chiave === chiave);
      if (esistente) {
        return prev.map((i) =>
          i.chiave === chiave ? { ...i, quantita: i.quantita + 1 } : i,
        );
      }
      return [...prev, { chiave, prodotto, quantita: 1, scelte: sceltePulite }];
    });
    setCarrelloAperto(true);
  };

  const aggiornaQuantita = (chiave: string, delta: number) => {
    setCarrello((prev) =>
      prev
        .map((i) =>
          i.chiave === chiave
            ? { ...i, quantita: Math.max(0, i.quantita + delta) }
            : i,
        )
        .filter((i) => i.quantita > 0),
    );
  };
  const svuotaCarrello = () => setCarrello([]);

  const totaleCarrello = carrello.reduce(
    (acc, i) => acc + i.prodotto.prezzo * i.quantita,
    0,
  );
  const totalePezzi = carrello.reduce((acc, i) => acc + i.quantita, 0);

  const inviaOrdineWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (carrello.length === 0 || !invioConsentito) return;

    const elenco = carrello
      .map(
        (i) =>
          `• ${i.quantita}x ${i.prodotto.nome}${
            i.scelte ? ` [${i.scelte.join(", ")}]` : ""
          } (€ ${(i.prodotto.prezzo * i.quantita).toFixed(2)})`,
      )
      .join("\n");

    const testo = `Ciao Montenotte! Vorrei prenotare questo ordine:\n\n${elenco}\n\nTotale stimato: € ${totaleCarrello.toFixed(
      2,
    )}\nNome: ${nomeCliente}\nRitiro in Piazza della Vittoria: ${orarioRitiro}${
      noteOrdine ? `\nGusti / Note: ${noteOrdine}` : ""
    }`;

    const url = new URL("https://wa.me");
    url.pathname = "/" + DATI_BAR.whatsapp;
    url.searchParams.set("text", testo);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <CartContext.Provider
      value={{
        carrello,
        carrelloAperto,
        setCarrelloAperto,
        aggiungiAlCarrello,
        aggiornaQuantita,
        svuotaCarrello,
        totaleCarrello,
        totalePezzi,
      }}
    >
      {children}

      {/* Drawer Carrello Laterale */}
      {carrelloAperto && (
        <div
          onClick={() => setCarrelloAperto(false)}
          className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-xs flex justify-end"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Il tuo ordine Montenotte"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#faf7ed] h-full shadow-2xl border-l border-[rgb(159,154,143)]/30 flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-stone-200/80 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#5D4037] font-medium">
                    Bottega Online
                  </span>
                  <h2 className="font-serif text-2xl text-[#3E2723]">
                    Il tuo Ordine
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCarrelloAperto(false)}
                  aria-label="Chiudi carrello"
                  className="w-9 h-9 rounded-full bg-[#F4F3F6] hover:bg-[#ece7e7] text-[#3E2723] flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>
              {carrello.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="text-sm text-stone-500">
                    Il tuo carrello è ancora vuoto.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCarrelloAperto(false)}
                    className="inline-block text-xs font-medium text-[#3E2723] underline hover:text-[#5D4037]"
                  >
                    Scopri le nostre specialità
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {carrello.map((item) => (
                    <div
                      key={item.chiave}
                      className="bg-white p-3.5 rounded-2xl border border-stone-200/70 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-stone-900">
                          {item.prodotto.nome}
                        </p>
                        {item.scelte && (
                          <p className="text-[11px] text-[#5D4037] font-medium">
                            Scelta: {item.scelte.join(", ")}
                          </p>
                        )}
                        <p className="text-xs text-stone-500">
                          € {item.prodotto.prezzo.toFixed(2)} /{" "}
                          {item.prodotto.unita}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-[#faf7ed] border border-stone-200/60 rounded-full px-2.5 py-1">
                        <button
                          type="button"
                          onClick={() => aggiornaQuantita(item.chiave, -1)}
                          className="w-6 h-6 text-[#3E2723] font-medium cursor-pointer"
                        >
                          −
                        </button>
                        <span className="text-xs font-semibold w-4 text-center text-[#3E2723]">
                          {item.quantita}
                        </span>
                        <button
                          type="button"
                          onClick={() => aggiornaQuantita(item.chiave, 1)}
                          className="w-6 h-6 text-[#3E2723] font-medium cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                  {/* Pulsante rapido per chiudere il carrello e continuare a scegliere */}
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setCarrelloAperto(false)}
                      className="w-full py-2.5 rounded-full text-xs font-medium text-[#3E2723] bg-white hover:bg-[#ece7e7] border border-[rgb(159,154,143)]/40 transition-colors cursor-pointer"
                    >
                      ← Continua gli acquisti
                    </button>
                  </div>
                </div>
              )}
            </div>

            {carrello.length > 0 && (
              <form
                onSubmit={inviaOrdineWhatsApp}
                className="pt-5 border-t border-stone-200/80 space-y-3 mt-6"
              >
                <div className="flex justify-between items-center text-base font-medium text-stone-900">
                  <span>Totale stimato</span>
                  <span className="text-[#3E2723] font-semibold">
                    € {totaleCarrello.toFixed(2)}
                  </span>
                </div>

                <input
                  type="text"
                  required
                  placeholder="Il tuo nome *"
                  value={nomeCliente}
                  onChange={(e) => setNomeCliente(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#5D4037]"
                />

                <input
                  type="text"
                  required
                  placeholder="Giorno e ora ritiro (es. Domani ore 09:30) *"
                  value={orarioRitiro}
                  onChange={(e) => setOrarioRitiro(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#5D4037]"
                />

                <textarea
                  rows={2}
                  placeholder="Altre preferenze, intolleranze o dediche torta..."
                  value={noteOrdine}
                  onChange={(e) => setNoteOrdine(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs focus:outline-none focus:border-[#5D4037]"
                />
                {contieneAlcolici && (
                  <VerificaEta statoEta={statoEta} onChange={setStatoEta} />
                )}

                <button
                  type="submit"
                  disabled={!invioConsentito}
                  className={`w-full font-medium py-3 rounded-full text-xs tracking-wide transition-colors ${
                    invioConsentito
                      ? "bg-[#3E2723] hover:bg-[#5D4037] text-[#faf7ed] cursor-pointer shadow-sm"
                      : "bg-stone-200 text-stone-500 cursor-not-allowed"
                  }`}
                >
                  Invia Ordine su WhatsApp
                </button>

                <p className="text-[11px] text-center text-stone-500">
                  Pagamento al ritiro in Piazza della Vittoria •{" "}
                  {DATI_BAR.notaWhatsapp}
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve essere usato dentro CartProvider");
  return ctx;
}
