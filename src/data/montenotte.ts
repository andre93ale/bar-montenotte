export type CategoriaProdotto =
  | "colazione"
  | "gelateria"
  | "torte"
  | "aperitivo";

export interface Prodotto {
  id: string;
  nome: string;
  categoria: CategoriaProdotto;
  prezzo: number;
  unita: string;
  descrizione: string;
  badge?: string;
  suOrdinazione?: boolean;
  immagine: string;
  opzioni?: string[];
  maxOpzioni?: number;
}

export const DATI_BAR = {
  nome: "Montenotte",
  sottotitolo: "Bar • Pasticceria • Gelateria",
  indirizzo: "Piazza della Vittoria, 28 - 17014 Cairo Montenotte (SV)",
  whatsapp: "393312443582",
  telefonoDisplay: "331 244 3582",
  notaWhatsapp: "Ordini WhatsApp (solo messaggi scritti, no vocali)",
  orari: "Mar - Dom: 07:00 - 20:00 | Chiuso il Lunedì",
  aperitivoOrari: "Tutti i giorni 12:00 – 14:00 e 18:00 – 20:30",
  instagram: "https://www.instagram.com/montenottebargelateria/",
};

export const GUSTI_GELATO = [
  "Crema",
  "Fior di latte",
  "Nocciola",
  "Pistacchio di Bronte",
  "Cioccolato",
  "Black Lava (fondente salato)",
  "Pinolata",
  "Yogurt",
  "Limone e salvia",
  "Pesca",
  "Fragola",
  "Maracuya",
];
export const PRODOTTI: Prodotto[] = [
  {
    id: "box-colazione-illy",
    nome: "Box Colazione Caffetteria Illy & Pasticceria",
    categoria: "colazione",
    prezzo: 7.5,
    unita: "box da 4 pezzi",
    descrizione:
      "Brioches e lievitati artigianali fatti in casa assortiti (crema, albicocca, cioccolato, pistacchio) ideali con il caffè Illy.",
    badge: "Fatta in casa",
    immagine: "/images/brioches.jpg",
    opzioni: [
      "Assortite",
      "Crema",
      "Albicocca",
      "Cioccolato",
      "Pistacchio",
      "Vuote",
    ],
    maxOpzioni: 2,
  },
  {
    id: "vaschetta-gelato-gianni",
    nome: "Vaschetta Il Gelato di Gianni (500g)",
    categoria: "gelateria",
    prezzo: 12.0,
    unita: "500g (fino a 3 gusti)",
    descrizione:
      "Gelato artigianale dal 1989. Scegli tra i nostri 12 gusti incluso Black Lava (cioccolato fondente salato), Pistacchio di Bronte, Pinolata e Limone e salvia.",
    badge: "Artigianale dal 1989",
    immagine: "/images/cioccolato.jpg",
    opzioni: [
      "Crema",
      "Fior di latte",
      "Nocciola",
      "Pistacchio di Bronte",
      "Cioccolato",
      "Black Lava",
      "Pinolata",
      "Yogurt",
      "Limone e salvia",
      "Pesca",
      "Fragola",
      "Maracuya",
    ],
    maxOpzioni: 3,
  },
  {
    id: "affogato-artigianale",
    nome: "Gli Affogati di Montenotte",
    categoria: "gelateria",
    prezzo: 5.5,
    unita: "coppa singola",
    descrizione:
      "Gelato artigianale affogato a scelta al Caffè Illy, Amarena, Nutella, Pistacchio, Rum o Amaretto.",
    badge: "6 varianti",
    immagine: "/images/caffe.jpg",
    opzioni: [
      "Caffè Illy",
      "Amarena",
      "Nutella",
      "Pistacchio",
      "Rum",
      "Amaretto",
    ],
    maxOpzioni: 1,
  },
  {
    id: "supercoppe-montenotte",
    nome: "Supercoppe Gelato Artigianale",
    categoria: "gelateria",
    prezzo: 7.5,
    unita: "coppa al tavolo o asporto",
    descrizione:
      "Le nostre coppe gelato ricche con panna fresca montata, frutta, granelle croccanti e salse artigianali.",
    badge: "Specialità",
    immagine: "/images/pasticceria.jpg",
  },
  {
    id: "torta-pasticceria-casa",
    nome: "Pasticceria & Torte Fatte in Casa",
    categoria: "torte",
    prezzo: 28.0,
    unita: "torta 6-8 porzioni",
    descrizione:
      "Torte artigianali su ordinazione, crostate, lievitati da forno e panettoni preparati nel nostro laboratorio.",
    badge: "Prenota 24h prima",
    suOrdinazione: true,
    immagine: "/images/pasticceria.jpg",
  },
  {
    id: "panettone-artigianale",
    nome: "Panettone Artigianale 1 Kg",
    categoria: "torte",
    prezzo: 32.0,
    unita: "1 Kg",
    descrizione:
      "Lievitazione naturale disponibile nelle varianti Classico, Pistacchio, Veneziana o Genovese basso.",
    badge: "Edizione Limitata",
    suOrdinazione: true,
    immagine: "/images/panettone.jpg",
    opzioni: ["Classico", "Pistacchio", "Veneziana", "Genovese basso"],
    maxOpzioni: 1,
  },
  {
    id: "aperitivo-gin-bistrot",
    nome: "Aperitivo in Piazza & Gin Selezionati",
    categoria: "aperitivo",
    prezzo: 16.0,
    unita: "per 2 persone",
    descrizione:
      "Drink, calici di enoteca, birre o Gin selezionati accompagnati da stuzzichini sfiziosi, panini e piadine.",
    badge: "12–14 e 18–20:30",
    immagine: "/images/aperitivo.jpg",
  },
];

export const CARTA_MENU = [
  {
    fascia: "Caffetteria & Pasticceria",
    orario: "07:00 – 11:30",
    colore: "bg-white border-[rgb(159,154,143)]/40",
    voci: [
      {
        nome: "Espresso & Cappuccino",
        desc: "Miscela selezionata disponibile anche con bevande vegetali",
        prezzo: "1,30 – 1,80 €",
      },
      {
        nome: "Croissant & Lievitati Fatti in Casa",
        desc: "Brioches artigianali sfornate ogni mattina con farciture classiche",
        prezzo: "1,50 – 1,80 €",
      },
      {
        nome: "Pasticceria & Panetteria",
        desc: "Dolci al taglio, frolle, biscotti e torte artigianali",
        prezzo: "2,00 – 4,50 €",
      },
    ],
  },
  {
    fascia: "Gelateria & Supercoppe",
    orario: "Artigianale dal 1989",
    colore: "bg-[#f4f1ea] border-[rgb(159,154,143)]/40",
    voci: [
      {
        nome: "Cono, Coppetta & Vaschette",
        desc: "12 gusti artigianali incluso fondente salato, pistacchio e pinolata",
        prezzo: "2,80 – 12,00 €",
      },
      {
        nome: "Coppe Affogate",
        desc: "Varianti al caffè, amarena, nocciola, pistacchio o liquore",
        prezzo: "5,50 €",
      },
      {
        nome: "Coppe Ricche della Casa",
        desc: "Abbinamenti creativi con panna montata fresca e guarnizioni",
        prezzo: "7,00 – 8,50 €",
      },
    ],
  },
  {
    fascia: "Bistrot, Enoteca & Aperitivo",
    orario: "12:00 – 14:00 e 18:00 – 20:30",
    colore: "bg-white border-[rgb(159,154,143)]/40",
    voci: [
      {
        nome: "Panini, Piadine & Insalatone",
        desc: "Proposte fresche preparate al momento per la pausa pranzo",
        prezzo: "5,50 – 8,50 €",
      },
      {
        nome: "Aperitivo con Stuzzichini",
        desc: "Ogni drink è servito con sfiziosi accompagnamenti salati",
        prezzo: "6,00 – 8,00 €",
      },
      {
        nome: "Enoteca, Birre & Selezione Gin",
        desc: "Calici di vino, birre artigianali, cocktail, digestivi e distillati",
        prezzo: "5,00 – 9,00 €",
      },
    ],
  },
];
