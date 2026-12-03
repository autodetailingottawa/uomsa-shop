/* ------------------------------------------------------------------
   UOMSA Shop: configuration & catalogue
   Edit prices, photos, sizes and text here. Prices are in cents (CAD).
   Prices also live in Square (the amount actually charged). Keep both in sync.
------------------------------------------------------------------- */

const CONFIG = {
  // "Reserve your size" form: paste the Google Apps Script /exec URL here (see README). Empty = preview mode.
  waitlistUrl: "",
  // "Reserve your size": Google Form (marketing@uomsa.ca). Answers: Forms > Responses, and the "UOMSA Merch: reservations" sheet
  reserveForm: {
    link: "https://forms.gle/3t9vqqqEaZeDKQnW6",
    action: "https://docs.google.com/forms/d/e/1FAIpQLSfhglqkaylawRy5rUOfO63YP-oyvI6b54q3bZdo2CpHyF66Fg/formResponse",
    entries: { name: "entry.1418127891", phone: "entry.1675404373", item: "entry.511147733", size: "entry.637345663", qty: "entry.483156734", notes: "entry.1776079537" },
    items: {
      "hoodie-green": "Light upon Light Hoodie, Forest green / Vert forêt",
      "hoodie-beige": "Light upon Light Hoodie, Sand / Sable",
      "qz-green": "Crest Quarter-Zip, Forest green / Vert forêt",
      "qz-black": "Crest Quarter-Zip, Black / Noir",
      "tote": "Light upon Light Tote",
    },
    oneSize: "One size (tote) / Taille unique",
  },
  // Live stock from Square (Cloudflare function /api/stock). If unavailable, the "stock" numbers below are used.
  stockEndpoint: "/api/stock",
  pickupUrl: "https://calendly.com/uomsa-marketing/30min", // pickup booking page shown after payment
  currency: "CAD",
  showCounts: false, // set automatically to true when live stock from Square is available
  lowStock: 3, // show the count in red at or below this number
};

/* Each product has its Square payment link ("link") and a backup stock per size ("stock").
   Backup = sizes offered on the Square links (Dec 1, 2026). 1 = available, 0 = sold out.
   CONFIG.showCounts = false hides the numbers until the live Square stock is connected.
   On the live site the stock comes from Square automatically; these numbers are only
   used if Square can't be reached. */

const PRODUCTS = [
  {
    id: "hoodie-green",
    link: "https://square.link/u/RHpXLcy2",
    hover: "img/people-green-front.webp",
    stock: { M: 0, L: 9, XL: 3, XXL: 0, XXXL: 1 },
    group: "hoodie",
    category: "hoodies",
    price: 4499,
    color: { en: "Forest green", fr: "Vert forêt" },
    swatch: "#1f3a2b",
    images: [
      "img/hoodie-green-back.webp",
      "img/hoodie-green-front.webp",
      "img/people-green-front.webp",
      "img/people-green-back.webp",
      "img/people-duo-backs.webp",
      "img/ai-hoodie-green-set.webp",
    ],
  },
  {
    id: "hoodie-beige",
    link: "https://square.link/u/rvlPgOax",
    hover: "img/people-beige-back.webp",
    stock: { M: 0, L: 1, XL: 3, XXXL: 0 },
    group: "hoodie",
    category: "hoodies",
    price: 4499,
    color: { en: "Sand", fr: "Sable" },
    swatch: "#eadfcb",
    images: [
      "img/hoodie-beige-back.webp",
      "img/hoodie-beige-front.webp",
      "img/people-beige-front.webp",
      "img/people-beige-back.webp",
      "img/people-handshake.webp",
      "img/people-beige-green.webp",
      "img/ai-hoodie-beige-set.webp",
      "img/ai-hoodie-beige-flatlay.webp",
    ],
  },
  {
    id: "qz-green",
    link: "https://square.link/u/ED3hIA1G",
    hover: "img/people-qz-green.webp",
    stock: { M: 3, L: 8, XL: 4, XXL: 1 },
    group: "quarterzip",
    category: "quarterzips",
    price: 3999,
    color: { en: "Forest green", fr: "Vert forêt" },
    swatch: "#1f3a2b",
    images: [
      "img/qz-green-front.webp",
      "img/qz-green-back.webp",
      "img/people-qz-green.webp",
      "img/people-group-tall.webp",
    ],
  },
  {
    id: "qz-black",
    link: "https://square.link/u/lICYF41B",
    hover: "img/people-qz-black.webp",
    stock: { M: 0, L: 8, XL: 2, XXL: 0 },
    group: "quarterzip",
    category: "quarterzips",
    price: 3999,
    color: { en: "Black", fr: "Noir" },
    swatch: "#141414",
    images: [
      "img/qz-black-front.webp",
      "img/qz-black-back.webp",
      "img/people-qz-black.webp",
      "img/people-qz-black-close.webp",
      "img/people-stairs.webp",
      "img/ai-rack.webp",
    ],
  },
  {
    id: "tote",
    link: "https://square.link/u/qtbx9vnC",
    hover: "img/people-tote.webp",
    stock: { one: 37 },
    group: "tote",
    category: "totes",
    price: 1499,
    compareAt: 1999,
    color: { en: "Natural", fr: "Naturel" },
    swatch: "#efe6d4",
    images: [
      "img/tote-front.webp",
      "img/tote-back.webp",
      "img/people-tote.webp",
      "img/people-tote-close.webp",
      "img/ai-tote-packed.webp",
    ],
  },
];

/* Text shared by every colour of the same item */
const GROUPS = {
  hoodie: {
    name: { en: "Light upon Light Hoodie", fr: "Hoodie Light upon Light" },
    short: { en: "Hoodie", fr: "Hoodie" },
    description: {
      en: "Our signature piece. The UOMSA crest sits small on the chest; the back carries “Light upon light” (Qur’an 24:35) under a hanging lantern.",
      fr: "Notre pièce phare. Le blason de l’UOMSA, discret sur la poitrine ; au dos, « Lumière sur lumière » (Coran 24:35) sous une lanterne suspendue.",
    },
    details: {
      en: ["Front: UOMSA crest, est. 1977 / 1397 AH", "Back: large “Light upon light” print", "Kangaroo pocket and drawstring hood", "Unisex fit"],
      fr: ["Devant : blason UOMSA, est. 1977 / 1397 H", "Dos : grand imprimé « Light upon light »", "Poche kangourou et capuche à cordon", "Coupe unisexe"],
    },
  },
  quarterzip: {
    name: { en: "Crest Quarter-Zip", fr: "Quarter-zip Blason" },
    short: { en: "Quarter-zip", fr: "Quarter-zip" },
    description: {
      en: "Clean enough for a presentation, comfortable enough for a 3-hour lab. Stand collar, metal zip, and the UOMSA crest on the chest.",
      fr: "Assez sobre pour une présentation, assez confortable pour un labo de 3 heures. Col montant, fermeture métallique et blason UOMSA sur la poitrine.",
    },
    details: {
      en: ["Front: UOMSA crest, est. 1977 / 1397 AH", "Plain back", "Stand collar with metal quarter-zip", "Unisex fit"],
      fr: ["Devant : blason UOMSA, est. 1977 / 1397 H", "Dos uni", "Col montant, fermeture éclair métallique", "Coupe unisexe"],
    },
  },
  tote: {
    name: { en: "Light upon Light Tote", fr: "Tote Light upon Light" },
    short: { en: "Tote bag", fr: "Tote bag" },
    description: {
      en: "Fits a laptop, a notebook, a water bottle and lunch. The everyday campus bag, with the lantern print in deep green.",
      fr: "Un portable, un cahier, une gourde et ton lunch : tout rentre. Le sac de tous les jours sur le campus, avec la lanterne imprimée en vert profond.",
    },
    details: {
      en: ["Natural canvas look with black straps", "Front: “Light upon light” lantern print", "Plain back"],
      fr: ["Toile naturelle, anses noires", "Devant : imprimé lanterne « Light upon light »", "Dos uni"],
    },
  },
};

/* "Seen on campus" (real photos only). First photo is shown large. */
const SEEN = [
  "img/people-green-front.webp",
  "img/people-beige-back.webp",
  "img/people-qz-black.webp",
  "img/people-qz-green.webp",
  "img/people-handshake.webp",
  "img/people-group-backs.webp",
  "img/people-stairs-trio.webp",
  "img/people-beige-front.webp",
  "img/people-duo-backs.webp",
  "img/people-circle.webp",
  "img/people-tote.webp",
  "img/people-stairs.webp",
];

/* Same section on each product page, with photos of that item */
const SEEN_BY_PRODUCT = {
  "hoodie-green": ["img/people-green-front.webp", "img/people-green-back.webp", "img/people-duo-backs.webp", "img/people-beige-green-2.webp", "img/people-handshake.webp", "img/people-group-backs.webp"],
  "hoodie-beige": ["img/people-beige-back.webp", "img/people-beige-front.webp", "img/people-beige-back-2.webp", "img/people-beige-green.webp", "img/people-handshake-2.webp", "img/people-circle.webp"],
  "qz-green": ["img/people-qz-green.webp", "img/people-group-tall.webp", "img/people-group-backs.webp"],
  "qz-black": ["img/people-qz-black.webp", "img/people-qz-black-close.webp", "img/people-stairs-trio.webp", "img/people-stairs.webp"],
  "tote": ["img/people-tote.webp", "img/people-tote-close.webp", "img/people-green-front.webp"],
};
