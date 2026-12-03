(() => {
  "use strict";

  /* ---------------- i18n ---------------- */
  const T = {
    en: {
      announce: "Tote bag now $14.99. Pick up your order on campus.",
      shop: "Shop", navShop: "All merch", navBack: "uomsa.ca", bag: "Cart",
      heroTitle: "Light upon light",
      heroText: "The UOMSA collection. Hoodies, quarter-zips and totes in green, sand and black, made for campus.",
      heroCta: "Shop the collection",
      all: "All", hoodies: "Hoodies", quarterzips: "Quarter-zips", totes: "Totes",
      colours: "colours",
      editorialTitle: "On campus since 1977.",
      editorialText: "Every piece carries the crest of the University of Ottawa MSA. Wear it to class, to Jumu’ah, to the library at 2 a.m.",
      info1t: "Pick up on campus", info1: "Book your pickup time right after you pay. We usually present the merch at Jumu'ah.",
      info2t: "Pay in seconds", info2: "Apple Pay, Google Pay or card, through Square.",
      info3t: "Supports the MSA", info3: "Every purchase funds initiatives for students.",
      colour: "Colour", size: "Size", chooseSize: "Choose a size",
      addToBag: "Add to cart", buyNow: "Buy now", buyOn: "Buy now", sizeOnSquare: "You choose your size on the secure Square page.", stockBySize: "Stock by size",
      cart: "Cart", yourCart: "Your cart", emptyCart: "Your cart is empty.", addCart: "Add to cart", addedCart: "Added to your cart",
      pickSize: "Choose a size", checkoutBtn: "Checkout", subtotalL: "Subtotal", removeL: "Remove", maxStock: "That's all we have in this size",
      coTitle: "Checkout", coContact: "Your details", coName: "Full name", coEmail: "Email (for your receipt)", coPhone: "Phone (optional)",
      coPay: "Payment", coPayBtn: "Pay {total}", coPaying: "Processing…", coOr: "or pay with card", coSecure: "Payments are processed securely by Square. We never see your card number.",
      coPickup: "Pickup on campus, no shipping. You book your pickup time right after paying.",
      coErrName: "Enter your name.", coErrEmail: "Enter a valid email so we can send your receipt.",
      errDeclined: "Your card was declined. Try another card.", errCvv: "The security code (CVV) is incorrect.", errExpiry: "Check your card's expiry date.",
      errPostal: "The postal code doesn't match your card.", errCard: "Check your card details.", errGeneric: "The payment didn't go through. You were not charged. Try again.",
      errStock: "Sorry, we only have {n} left in {size}. Your cart was updated.", errLoad: "The payment form didn't load. Refresh the page or try again in a minute.",
      orderNum: "Receipt", viewReceipt: "View your receipt", back: "Back", sizesAvail: "Available sizes", inStock: "In stock", yourItem: "Your item", receiptNote: "Your size and receipt are in the Square confirmation email.", added: "Added to your cart",
      details: "Details", sizing: "Sizing", pickup: "Pickup & exchanges",
      sizingText: "Unisex sizing. Between two sizes? Take the larger one for a relaxed fit, or ask us at the MSA table before ordering.",
      pickupText: "Orders are picked up on campus. Right after paying, you get a link to book your pickup time. Wrong size? Exchanges are possible at pickup, as long as stock allows. We usually present the merch at Jumu'ah, so you can come see it in person.",
      completeLook: "Complete the look",
      yourBag: "Your cart", close: "Close", emptyBag: "Your cart is empty.", keepShopping: "Browse the merch",
      subtotal: "Subtotal", checkout: "Checkout", taxNote: "No taxes. Pickup on campus.",
      remove: "Remove", redirecting: "Opening secure checkout…",
      checkoutError: "Checkout isn’t available right now. Please try again in a moment.",
      securePay: "Secure payment by Square",
      footerLine: "University of Ottawa Muslim Students' Association",
      contact: "Contact",
      thanksTitle: "Jazakum Allahu khayran.",
      thanksText: "Your order is confirmed and your receipt is on its way. Last step: pick a time to collect your merch on campus.",
      backToShop: "Back to the shop",
      notFound: "This item doesn’t exist.",
      was: "was", qty: "Quantity",
      seenTitle: "Seen on campus", seenMore: "See more photos", seenLess: "Show fewer photos", seenOn: "Worn on campus", photoOf: "Photo {i} of {n}", video: "Video",
      seenText: "Real photos from our shoot. No filters, no models, just the brothers wearing the merch.",
      orderTitle: "Order confirmed",
      xsTitle: "Add a little extra?", xsText: "Want to add one of these before you pay?", xsAdd: "Add", xsContinue: "No thanks, continue to payment",
      xsDonate: "Support the MSA", xsDonateSub: "A small donation with your order", xsAdded: "Added",
      donTitle: "Support the MSA", donText: "Your donation supports MSA events and services for Muslim students on campus. Give any amount, with or without merch.",
      donOther: "Other amount", donBtn: "Donate {amt}", donPick: "Choose an amount", donName: "Donation to the MSA", donSub: "Thank you for your support",
      donAdded: "Donation added to your cart", donMin: "Minimum $1", donThanksTitle: "Thank you for your donation.", donThanksText: "May Allah reward you. Your gift helps the MSA serve students all year.",
      thanksName: "Thank you, {name}.", thanksPlain: "Thank you.", confirmedLine: "Your order is confirmed.",
      receiptSent: "Receipt {n} was sent to {email}.", receiptSquare: "Your Square receipt is on its way by email.",
      pickupStep: "Last step", pickupTitle: "Last step: book your pickup time", pickupWhere: "Pick up your order at UCU, Terminus. Just give the name on your order. We usually present the merch at Jumu'ah too.",
      pickupTime: "Takes 30 seconds. Pick any time that works for you.",
      exchangeTitle: "Wrong size?", exchangeText: "We can exchange it at pickup if we still have your size.", questionsTitle: "Questions?", questionsText: "Write to us at info@uomsa.ca or send us a DM on Instagram.",
      wearTitle: "Wear it, tag us", wearText: "Post a photo in your merch and tag the MSA. We share our favourites.",
      orderIntro: "Jazakum Allahu khayran for supporting the MSA. Your Square receipt is on its way by email.",
      orderNo: "Order", orderItems: "Your items", total: "Total",
      nextTitle: "What happens next",
      next1: "Book your pickup time. It takes 30 seconds.",
      next2: "Come to UCU, Terminus at your time. Give the name on your order.",
      next3: "Wrong size? We can exchange it at pickup if we still have it.",
      reservedTitle: "Your size is reserved",
      reservedIntro: "Nothing to pay now. We’ll text {phone} as soon as your order arrives.",
      reservedFor: "Name", reservedPhone: "Phone",
      reservedNext: "Want something that’s already in stock? You can still buy it today.",
      previewNote: "Preview mode: on the live site this step goes through {what} first.",
      previewSquare: "Square checkout", previewSheet: "our request sheet",
      keepShoppingBtn: "Keep shopping", close2: "Close", prev: "Previous photo", next: "Next photo",
      soldOut: "Sold out", onlyLeft: "Only {n} left", left: "{n} left", maxReached: "That’s all we have in stock",
      outOfStock: "Sorry, someone just bought the last one in that size. Your cart was updated.",
      schedulePickup: "Schedule your pickup", follow: "Follow the MSA",
      reqTitle: "Can’t find your size?",
      reqText: "Tell us what you want. We group requests into our next order and text you as soon as it arrives. Nothing to pay now.",
      reqLink: "Size not available? Reserve it", reqCta: "Reserve a size", reqAdd: "+ Add another item", reqRemove: "Remove",
      reqItem: "Item", reqSize: "Size", reqQty: "Qty", reqName: "Name", reqPhone: "Phone number", reqPhoneHint: "10 digits, so we can text you when it arrives.",
      reqSubmit: "Reserve my size", reqSending: "Sending…",
      reqDone: "You’re on the list. We’ll text you at {phone} when your order arrives.",
      reqError: "That didn’t go through. Check your name and phone number and try again.", reqPhoneError: "Enter a 10-digit phone number, like 613 555 0123.",
    },
    fr: {
      announce: "Le tote bag est maintenant à 14,99 $. Ramassage sur le campus.",
      shop: "Boutique", navShop: "Toute la merch", navBack: "uomsa.ca", bag: "Panier",
      heroTitle: "Light upon light",
      heroText: "La collection UOMSA. Hoodies, quarter-zips et tote bags en vert, sable et noir, pensés pour le campus.",
      heroCta: "Voir la collection",
      all: "Tout", hoodies: "Hoodies", quarterzips: "Quarter-zips", totes: "Tote bags",
      colours: "couleurs",
      editorialTitle: "Sur le campus depuis 1977.",
      editorialText: "Chaque pièce porte le blason de la MSA de l’Université d’Ottawa. En cours, à la Jumu’ah, à la bibliothèque à 2 h du matin.",
      info1t: "Ramassage sur le campus", info1: "Choisis ton heure de ramassage juste après ta commande. On présente généralement la merch pendant le Jumu'ah.",
      info2t: "Paiement en quelques secondes", info2: "Apple Pay, Google Pay ou carte, via Square.",
      info3t: "Soutient la MSA", info3: "Chaque achat finance des initiatives pour les étudiants.",
      colour: "Couleur", size: "Taille", chooseSize: "Choisis une taille",
      addToBag: "Ajouter au panier", buyNow: "Acheter maintenant", buyOn: "Acheter", sizeOnSquare: "Tu choisis ta taille sur la page sécurisée de Square.", stockBySize: "Stock par taille",
      cart: "Panier", yourCart: "Ton panier", emptyCart: "Ton panier est vide.", addCart: "Ajouter au panier", addedCart: "Ajouté au panier",
      pickSize: "Choisis une taille", checkoutBtn: "Passer au paiement", subtotalL: "Sous-total", removeL: "Retirer", maxStock: "C'est tout ce qu'il nous reste dans cette taille",
      coTitle: "Paiement", coContact: "Tes informations", coName: "Nom complet", coEmail: "Courriel (pour ton reçu)", coPhone: "Téléphone (facultatif)",
      coPay: "Paiement", coPayBtn: "Payer {total}", coPaying: "Traitement…", coOr: "ou payer par carte", coSecure: "Les paiements sont traités de façon sécurisée par Square. Nous ne voyons jamais ton numéro de carte.",
      coPickup: "Ramassage sur le campus, pas de livraison. Tu choisis ton heure de ramassage juste après le paiement.",
      coErrName: "Entre ton nom.", coErrEmail: "Entre un courriel valide pour recevoir ton reçu.",
      errDeclined: "Ta carte a été refusée. Essaie une autre carte.", errCvv: "Le code de sécurité (CVV) est incorrect.", errExpiry: "Vérifie la date d'expiration de ta carte.",
      errPostal: "Le code postal ne correspond pas à ta carte.", errCard: "Vérifie les informations de ta carte.", errGeneric: "Le paiement n'a pas fonctionné. Tu n'as pas été débité. Réessaie.",
      errStock: "Désolé, il nous reste seulement {n} en {size}. Ton panier a été mis à jour.", errLoad: "Le formulaire de paiement ne s'est pas chargé. Rafraîchis la page ou réessaie dans une minute.",
      orderNum: "Reçu", viewReceipt: "Voir ton reçu", back: "Retour", sizesAvail: "Tailles disponibles", inStock: "En stock", yourItem: "Ton article", receiptNote: "Ta taille et ton reçu sont dans le courriel de confirmation de Square.", added: "Ajouté au panier",
      details: "Détails", sizing: "Tailles", pickup: "Ramassage et échanges",
      sizingText: "Tailles unisexes. Entre deux tailles ? Prends la plus grande pour un look plus ample, ou demande-nous à la table de la MSA avant de commander.",
      pickupText: "Les commandes se ramassent sur le campus. Juste après le paiement, tu reçois un lien pour réserver ton heure de ramassage. Mauvaise taille ? Échange possible au ramassage, selon le stock. On présente généralement la merch pendant le Jumu'ah, tu peux venir la voir en personne.",
      completeLook: "Complète le look",
      yourBag: "Ton panier", close: "Fermer", emptyBag: "Ton panier est vide.", keepShopping: "Voir la merch",
      subtotal: "Sous-total", checkout: "Payer", taxNote: "Aucune taxe. Ramassage sur le campus.",
      remove: "Retirer", redirecting: "Ouverture du paiement sécurisé…",
      checkoutError: "Le paiement n’est pas disponible pour le moment. Réessaie dans un instant.",
      securePay: "Paiement sécurisé par Square",
      footerLine: "Association des étudiants musulmans de l’Université d’Ottawa",
      contact: "Contact",
      thanksTitle: "Jazakum Allahu khayran.",
      thanksText: "Ta commande est confirmée et ton reçu est en route. Dernière étape : choisis quand venir chercher ta merch sur le campus.",
      backToShop: "Retour à la boutique",
      notFound: "Cet article n’existe pas.",
      was: "avant", qty: "Quantité",
      seenTitle: "Vu sur le campus", seenMore: "Voir plus de photos", seenLess: "Voir moins de photos", seenOn: "Porté sur le campus", photoOf: "Photo {i} sur {n}", video: "Vidéo",
      seenText: "De vraies photos de notre shooting. Pas de filtres, pas de mannequins, juste les frères qui portent la merch.",
      orderTitle: "Commande confirmée",
      xsTitle: "Un petit extra ?", xsText: "Tu veux ajouter un de ces extras avant de payer ?", xsAdd: "Ajouter", xsContinue: "Non merci, passer au paiement",
      xsDonate: "Soutiens la MSA", xsDonateSub: "Un petit don avec ta commande", xsAdded: "Ajouté",
      donTitle: "Soutiens la MSA", donText: "Ton don soutient les activités et les services de la MSA pour les étudiants musulmans du campus. Donne le montant que tu veux, avec ou sans merch.",
      donOther: "Autre montant", donBtn: "Donner {amt}", donPick: "Choisis un montant", donName: "Don à la MSA", donSub: "Merci pour ton soutien",
      donAdded: "Don ajouté au panier", donMin: "Minimum 1 $", donThanksTitle: "Merci pour ton don.", donThanksText: "Qu'Allah te récompense. Ton don aide la MSA à servir les étudiants toute l'année.",
      thanksName: "Merci, {name}.", thanksPlain: "Merci.", confirmedLine: "Ta commande est confirmée.",
      receiptSent: "Le reçu {n} a été envoyé à {email}.", receiptSquare: "Ton reçu Square arrive par courriel.",
      pickupStep: "Dernière étape", pickupTitle: "Dernière étape : réserve ton heure de ramassage", pickupWhere: "Récupère ta commande au UCU, Terminus. Donne simplement le nom de ta commande. On présente aussi généralement la merch pendant le Jumu'ah.",
      pickupTime: "Ça prend 30 secondes. Choisis l'heure qui te convient.",
      exchangeTitle: "Mauvaise taille ?", exchangeText: "On peut l\u2019échanger au ramassage s\u2019il reste ta taille.", questionsTitle: "Des questions ?", questionsText: "Écris-nous à info@uomsa.ca ou envoie-nous un DM sur Instagram.",
      wearTitle: "Porte-le, identifie-nous", wearText: "Publie une photo avec ta merch et identifie la MSA. On partage nos préférées.",
      orderIntro: "Jazakum Allahu khayran de soutenir la MSA. Ton reçu Square arrive par courriel.",
      orderNo: "Commande", orderItems: "Tes articles", total: "Total",
      nextTitle: "La suite",
      next1: "Réserve ton heure de ramassage. Ça prend 30 secondes.",
      next2: "Viens au UCU, Terminus à ton heure. Donne le nom de ta commande.",
      next3: "Mauvaise taille ? On peut l’échanger au ramassage s’il en reste.",
      reservedTitle: "Ta taille est réservée",
      reservedIntro: "Rien à payer maintenant. On t’écrira au {phone} dès que ta commande arrive.",
      reservedFor: "Nom", reservedPhone: "Téléphone",
      reservedNext: "Tu veux quelque chose qui est déjà en stock ? Tu peux l’acheter aujourd’hui.",
      previewNote: "Mode aperçu : sur le vrai site, cette étape passe d’abord par {what}.",
      previewSquare: "le paiement Square", previewSheet: "notre feuille de demandes",
      keepShoppingBtn: "Continuer mes achats", close2: "Fermer", prev: "Photo précédente", next: "Photo suivante",
      soldOut: "Épuisé", onlyLeft: "Plus que {n}", left: "{n} restant", maxReached: "C’est tout ce qu’il nous reste en stock",
      outOfStock: "Désolé, quelqu’un vient d’acheter le dernier dans cette taille. Ton panier a été mis à jour.",
      schedulePickup: "Planifier mon ramassage", follow: "Suis la MSA",
      reqTitle: "Ta taille n’est pas là ?",
      reqText: "Dis-nous ce que tu veux. On regroupe les demandes pour notre prochaine commande et on t’envoie un texto dès qu’elle arrive. Rien à payer maintenant.",
      reqLink: "Taille pas disponible ? Réserve-la", reqCta: "Réserver une taille", reqAdd: "+ Ajouter un autre article", reqRemove: "Retirer",
      reqItem: "Article", reqSize: "Taille", reqQty: "Qté", reqName: "Nom", reqPhone: "Numéro de téléphone", reqPhoneHint: "10 chiffres, pour qu’on puisse t’écrire quand ça arrive.",
      reqSubmit: "Réserver ma taille", reqSending: "Envoi…",
      reqDone: "C’est noté. On t’enverra un texto au {phone} dès que ta commande arrive.",
      reqError: "Ça n’a pas marché. Vérifie ton nom et ton numéro et réessaie.", reqPhoneError: "Entre un numéro à 10 chiffres, comme 613 555 0123.",
    },
  };

  /* ---------------- state ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };

  let lang = store.get("uomsa_lang", (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en");
  // "links": each item opens its Square payment link. "checkout": cart + payment on the site (when Square keys are set)
  let MODE = "links";
  let SQ = null; // { appId, locationId, sandbox }
  let cart = store.get("uomsa_cart", []); // [{ id, size, qty }]
  let filter = "all";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const t = (k) => T[lang][k] ?? k;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const groupOf = (p) => GROUPS[p.group];
  const BASE = new URL(".", document.currentScript.src).href;
  const LIVE = /(^|\.)uomsa\.ca$/.test(location.hostname) || ["localhost", "127.0.0.1"].includes(location.hostname);
  const sstore = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* unavailable */ } },
  };
  let lastOrder = null, lastRequest = null;
  const asset = (path) => BASE + path;

  /* ---------- clean addresses: /hoodie-green, /reserve, /checkout ... (old /shop/#/ links still work) ---------- */
  const SLUG = { "hoodie-green": "hoodie-green", "hoodie-beige": "hoodie-beige", "qz-green": "quarter-zip-green", "qz-black": "quarter-zip-black", tote: "tote" };
  const ALIAS = { hoodie: "hoodie-green", "quarter-zip": "qz-green", "hoodie-sand": "hoodie-beige" };
  const idOfSlug = (sl) => Object.keys(SLUG).find((id) => SLUG[id] === sl) || ALIAS[sl] || (SLUG[sl] ? sl : null);
  const PAGES = ["reserve", "reserved", "donate", "checkout", "thanks"];
  function toPath(h) {
    const parts = String(h || "").replace(/^#?\/?/, "").split("/").filter(Boolean);
    if (!parts.length) return "/";
    if (parts[0] === "product") return "/" + (SLUG[parts[1]] || parts[1]);
    if (parts[0] === "reserve" && parts[1]) return "/reserve/" + (SLUG[parts[1]] || parts[1]);
    return "/" + parts.join("/");
  }
  function curRoute() {
    if (location.hash.startsWith("#/")) return location.hash; // old link, cleaned on load
    const parts = location.pathname.replace(/^\/shop(\/|$)/, "/").split("/").filter(Boolean);
    if (!parts.length) return location.hash === "#shop" ? "#shop" : "#/";
    if (parts[0] === "reserve") return parts[1] ? "#/reserve/" + (idOfSlug(parts[1]) || parts[1]) : "#/reserve";
    if (PAGES.includes(parts[0])) return "#/" + parts[0];
    const id = idOfSlug(parts[0]);
    return id ? "#/product/" + id : "#/";
  }
  function nav(h, replace = false) {
    const p = h.startsWith("/") ? h : toPath(h);
    history[replace ? "replaceState" : "pushState"](null, "", p);
    route();
  }
  const sm = (path) => asset(/\/people-/.test(path) ? path.replace(/\.webp$/, "-sm.webp") : path);
  const isMockup = (path) => /\/(hoodie|qz|tote)-/.test(path);
  const imgSrcset = (src) => /\/people-/.test(src) ? `srcset="${sm(src)} 640w, ${asset(src)} 1400w" sizes="(max-width: 960px) 100vw, 55vw"` : "";
  const isSized = (p) => !("one" in p.stock);
  const sizesOf = (p) => Object.keys(p.stock);
  const stockOf = (p, size) => p.stock[size || "one"] ?? 0;
  const totalStock = (p) => Object.values(p.stock).reduce((a, b) => a + b, 0);
  const inCart = (id, size) => cart.filter((l) => l.id === id && l.size === size).reduce((n, l) => n + l.qty, 0);
  const leftLabel = (n) => t("left").replace("{n}", n) + (lang === "fr" && n > 1 ? "s" : "");
  const lowLabel = (n) => (n > 0 && n <= CONFIG.lowStock ? t("onlyLeft").replace("{n}", n) : "");
  const siblings = (p) => PRODUCTS.filter((x) => x.group === p.group);
  const money = (cents) =>
    new Intl.NumberFormat(lang === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: CONFIG.currency }).format(cents / 100);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const priceHTML = (p) =>
    p.compareAt
      ? `<span class="price-now sale">${money(p.price)}</span> <s class="price-was" aria-label="${t("was")}">${money(p.compareAt)}</s>`
      : `<span class="price-now">${money(p.price)}</span>`;

  /* ---------------- static text ---------------- */
  function applyStaticText() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $("#langToggle").textContent = lang === "en" ? "FR" : "EN";
    $("#langToggle").setAttribute("aria-label", lang === "en" ? "FR, passer en français" : "EN, switch to English");
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------------- views ---------------- */
  const SOCIALS = [
    { name: "Instagram", url: "https://www.instagram.com/uomsa.aemuo/", d: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1C2.7 8.5 2.7 8.9 2.7 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 8.1a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4zm6.2-8.3a1.1 1.1 0 11-2.3 0 1.1 1.1 0 012.3 0z" },
    { name: "TikTok", url: "https://www.tiktok.com/@uomsa.aemuo", d: "M16.6 5.8A4.3 4.3 0 0115.5 3h-3.1v12.4a2.6 2.6 0 01-2.6 2.5 2.6 2.6 0 01-2.6-2.6 2.6 2.6 0 013.4-2.5V9.6a5.7 5.7 0 00-6.5 5.7 5.7 5.7 0 005.7 5.7 5.7 5.7 0 005.7-5.7V9a7.3 7.3 0 004.3 1.4V7.3s-1.9.1-3.2-1.5z" },
    { name: "Facebook", url: "https://www.facebook.com/uomsa.aemuo/", d: "M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z" },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/university-of-ottawa-muslim-student-association/", d: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 110-4.2 2.1 2.1 0 010 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z" },
    { name: "YouTube", url: "https://www.youtube.com/@UOMSA", d: "M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" },
  ];

  function cardHTML(p) {
    const g = groupOf(p);
    const sibs = siblings(p);
    const out = totalStock(p) === 0;
    return `
      <a class="card ${out ? "is-out" : ""}" href="${toPath("#/product/" + p.id)}" data-cat="${p.category}">
        <div class="card-media">
          <img src="${sm(p.images[0])}" alt="${esc(g.name[lang])}, ${esc(p.color[lang])}" loading="lazy" width="640" height="800">
          <img class="card-alt" src="${sm(p.hover || p.images[1])}" alt="" loading="lazy" width="640" height="800">
          ${out ? `<span class="tag tag-out">${t("soldOut")}</span>` : p.compareAt ? `<span class="tag">−${Math.round((1 - p.price / p.compareAt) * 100)}%</span>` : ""}
        </div>
        <div class="card-info">
          <div>
            <h3 class="card-title">${esc(g.name[lang])}</h3>
            <p class="card-colour">${esc(p.color[lang])}${sibs.length > 1 ? `, ${sibs.length} ${t("colours")}` : ""}</p>
          </div>
          <p class="card-price">${priceHTML(p)}</p>
        </div>
      </a>`;
  }

  const REQUEST_SIZES = ["S", "M", "L", "XL", "XXL", "XXXL"];

  const reqLineHTML = (presetId, presetSize, removable) => {
    const p = byId(presetId);
    return `
      <div class="req-line">
        <label class="req-field req-item"><span>${t("reqItem")}</span>
          <select name="id">${PRODUCTS.map((x) => `<option value="${x.id}" ${x.id === presetId ? "selected" : ""}>${esc(groupOf(x).short[lang])}, ${esc(x.color[lang])}</option>`).join("")}</select>
        </label>
        <label class="req-field req-size" ${isSized(p) ? "" : "hidden"}><span>${t("reqSize")}</span>
          <select name="size">${REQUEST_SIZES.map((x) => `<option ${x === presetSize ? "selected" : ""}>${x}</option>`).join("")}</select>
        </label>
        <label class="req-field req-qty"><span>${t("reqQty")}</span>
          <select name="qty">${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select>
        </label>
        ${removable ? `<button type="button" class="req-remove" aria-label="${t("reqRemove")}" title="${t("reqRemove")}">×</button>` : ""}
      </div>`;
  };

  function requestFormHTML(presetId = PRODUCTS[0].id, compact = false) {
    const p = byId(presetId);
    const presetSize = REQUEST_SIZES.find((x) => !stockOf(p, x)) || "L";
    return `
      <form class="req-form ${compact ? "is-compact" : ""}" novalidate>
        <div class="req-lines">${reqLineHTML(presetId, presetSize, false)}</div>
        <button type="button" class="req-add text-button">${t("reqAdd")}</button>
        <div class="req-contact">
          <label class="req-field"><span>${t("reqName")}</span>
            <input name="name" autocomplete="name" required maxlength="80">
          </label>
          <label class="req-field"><span>${t("reqPhone")}</span>
            <input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="613 555 0123" required maxlength="12">
            <small class="req-hint">${t("reqPhoneHint")}</small>
          </label>
        </div>
        <input name="website" tabindex="-1" autocomplete="off" class="req-hp" aria-hidden="true">
        <button type="submit" class="btn btn-dark req-submit">${t("reqSubmit")}</button>
        <p class="req-msg" role="status" hidden></p>
      </form>`;
  }

  const phoneDigits = (v) => v.replace(/\D/g, "").replace(/^[01]+/, "").slice(0, 10);
  const phoneFormat = (d) => [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean).join(" ");
  const phoneOk = (v) => /^[2-9]\d{2}[2-9]\d{6}$/.test(phoneDigits(v));

  function bindRequestForms(root = document) {
    $$(".req-form", root).forEach((form) => {
      const lines = $(".req-lines", form);
      const wireLine = (line) => {
        const idSel = $("select[name=id]", line);
        idSel.addEventListener("change", () => { $(".req-size", line).hidden = !isSized(byId(idSel.value)); });
        $(".req-remove", line)?.addEventListener("click", () => { line.remove(); $(".req-add", form).hidden = false; });
      };
      $$(".req-line", form).forEach(wireLine);
      const phone = form.elements.phone;
      phone.addEventListener("input", () => {
        phone.value = phoneFormat(phoneDigits(phone.value));
        phone.classList.toggle("is-valid", phoneOk(phone.value));
      });
      $(".req-add", form).addEventListener("click", () => {
        lines.insertAdjacentHTML("beforeend", reqLineHTML(PRODUCTS[0].id, "L", true));
        const line = lines.lastElementChild;
        wireLine(line);
        $("select", line).focus();
        if ($$(".req-line", form).length >= 6) $(".req-add", form).hidden = true;
      });
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = $(".req-submit", form);
        const msg = $(".req-msg", form);
        const f = form.elements;
        const items = $$(".req-line", form).map((line) => {
          const id = $("select[name=id]", line).value;
          return { id, size: isSized(byId(id)) ? $("select[name=size]", line).value : "", qty: $("select[name=qty]", line).value };
        });
        const data = { items, name: f.name.value.trim(), phone: phoneDigits(f.phone.value), website: f.website.value, lang };
        if (!data.name || !phoneOk(data.phone)) {
          msg.textContent = data.name ? t("reqPhoneError") : t("reqError"); msg.className = "req-msg is-error"; msg.hidden = false;
          (data.name ? f.phone : f.name).focus();
          return;
        }
        btn.disabled = true; btn.textContent = t("reqSending");
        try {
          const G = CONFIG.reserveForm;
          const preview = !G?.action;
          if (!preview) {
            if (data.website) throw new Error("bot");
            // one Google Form response per item: same form and same sheet as the Instagram link
            for (const it of data.items) {
              const body = new URLSearchParams();
              body.set(G.entries.name, data.name);
              body.set(G.entries.phone, phoneFormat(data.phone));
              body.set(G.entries.item, G.items[it.id]);
              body.set(G.entries.size, it.size || G.oneSize);
              body.set(G.entries.qty, String(it.qty));
              body.set(G.entries.notes, lang === "fr" ? "Site web (FR)" : "Website (EN)");
              await fetch(G.action, { method: "POST", mode: "no-cors", body });
            }
          }
          lastRequest = { ...data, preview };
          sstore.set("uomsa_last_request", lastRequest);
          nav("#/reserved");
        } catch (err) {
          console.error(err);
          btn.disabled = false; btn.textContent = t("reqSubmit");
          msg.textContent = t("reqError"); msg.className = "req-msg is-error"; msg.hidden = false;
        }
      });
    });
  }

  const SEEN_VISIBLE = 5; // 1 large + 4 small
  function seenHTML(list, title, text, extraClass = "") {
    if (!list?.length) return "";
    return `
      <section class="seen wrap ${extraClass}" id="seen">
        <div class="seen-head">
          <h2>${title}</h2>
          ${text ? `<p>${text}</p>` : ""}
        </div>
        <div class="seen-grid">
          ${list.map((src, i) => `<button type="button" class="seen-item ${i >= SEEN_VISIBLE ? "is-extra" : ""}" data-lb="${i}" aria-label="${t("photoOf").replace("{i}", i + 1).replace("{n}", list.length)}"><img src="${sm(src)}" alt="" loading="lazy" width="640" height="800"></button>`).join("")}
        </div>
        ${list.length > SEEN_VISIBLE ? `<button type="button" class="seen-more">${t("seenMore")}</button>` : ""}
      </section>`;
  }
  function bindSeen(list) {
    $$("#seen [data-lb]").forEach((b) => b.addEventListener("click", () => openLightbox(list, +b.dataset.lb)));
    const more = $("#seen .seen-more");
    more?.addEventListener("click", () => {
      const open = $("#seen").classList.toggle("is-open");
      more.textContent = open ? t("seenLess") : t("seenMore");
      if (!open) $("#seen").scrollIntoView({ block: "start" });
    });
  }

  const DON_AMOUNTS = [1000, 2000, 5000, 10000];
  const donateHTML = (page = false) => `
      <section class="donate ${page ? "donate-page" : ""}" id="donate">
        <div class="wrap donate-inner">
          <div class="donate-copy">
            <img class="donate-logo" src="${asset("img/logo-green.png")}" alt="UOMSA" width="427" height="132" loading="lazy">
            ${page ? `<h1>${t("donTitle")}</h1>` : `<h2>${t("donTitle")}</h2>`}
            <p>${t("donText")}</p>
          </div>
          <form class="donate-form" novalidate>
            <div class="don-amounts">
              ${DON_AMOUNTS.map((a, i) => `<button type="button" class="don-amt ${i === 1 ? "is-active" : ""}" data-amt="${a}">${money(a).replace(/[.,]00(?=\D|$)/, "")}</button>`).join("")}
            </div>
            <div class="don-row">
              <label class="don-input"><span aria-hidden="true">$</span><input name="other" inputmode="decimal" autocomplete="off" placeholder="${t("donOther")}" aria-label="${t("donOther")}"></label>
              <button type="submit" class="btn btn-dark don-btn"></button>
            </div>
            <p class="size-error don-error" hidden>${t("donMin")}</p>
          </form>
        </div>
      </section>`;

  function bindDonate(root) {
    const form = $(".donate-form", root);
    if (!form) return;
    let amount = DON_AMOUNTS[1];
    const btn = $(".don-btn", form), other = form.elements.other, err = $(".don-error", form);
    const show = () => { btn.textContent = t("donBtn").replace("{amt}", money(amount).replace(/[.,]00(?=\D|$)/, "")); };
    $$(".don-amt", form).forEach((b) => b.addEventListener("click", () => {
      amount = +b.dataset.amt; other.value = ""; err.hidden = true;
      $$(".don-amt", form).forEach((x) => x.classList.toggle("is-active", x === b)); show();
    }));
    other.addEventListener("input", () => {
      other.value = other.value.replace(/[^\d.,]/g, "").slice(0, 7);
      const v = Math.round(parseFloat(other.value.replace(",", ".")) * 100);
      $$(".don-amt", form).forEach((x) => x.classList.remove("is-active"));
      if (v >= 100) { amount = Math.min(v, 500000); err.hidden = true; show(); }
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (other.value) {
        const v = Math.round(parseFloat(other.value.replace(",", ".")) * 100);
        if (!(v >= 100)) { err.hidden = false; other.focus(); return; }
        amount = Math.min(v, 500000);
      }
      addDonation(amount);
      toast(t("donAdded"));
      openDrawer();
    });
    show();
  }

  function renderHome() {
    const cats = ["all", "hoodies", "quarterzips", "totes"];
    const items = PRODUCTS.filter((p) => filter === "all" || p.category === filter);
    $("#view").innerHTML = `
      <section class="hero">
        <img class="hero-img" src="${asset("img/hero-people-800.webp")}" srcset="${asset("img/hero-people-800.webp")} 800w, ${asset("img/hero-people-1400.webp")} 1400w, ${asset("img/hero-people.webp")} 2400w" sizes="100vw" alt="Four UOMSA brothers wearing the hoodies and quarter-zips on campus" width="1800" height="1200" fetchpriority="high">
        <div class="hero-copy wrap">
          <h1><span class="hero-title">${t("heroTitle")}</span></h1>
          <p class="hero-text">${t("heroText")}</p>
          <a class="btn btn-dark" href="#shop" data-scroll>${t("heroCta")}</a>
        </div>
      </section>

      <section class="wrap shop" id="shop">
        <div class="shop-head">
          <h2>${t("navShop")}</h2>
          <div class="filters" role="tablist">
            ${cats.map((c) => `<button type="button" role="tab" class="filter ${c === filter ? "is-active" : ""}" aria-selected="${c === filter}" data-filter="${c}">${t(c)}</button>`).join("")}
          </div>
        </div>
        <div class="grid">
          ${items.map(cardHTML).join("")}
          ${filter === "all" ? `
            <div class="card editorial">
              <img src="${asset("img/ai-shelves.webp")}" alt="" loading="lazy">
              <div class="editorial-copy">
                <h3>${t("editorialTitle")}</h3>
                <p>${t("editorialText")}</p>
              </div>
            </div>` : ""}
        </div>
      </section>

      ${seenHTML(SEEN, t("seenTitle"), t("seenText"), "seen-home")}


      <section class="request" id="request">
        <details class="wrap request-box">
          <summary class="request-bar">
            <span class="request-title">${t("reqTitle")}</span>
            <span class="request-cta">${t("reqCta")}<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>
          </summary>
          <div class="request-inner">
            <p class="request-text">${t("reqText")}</p>
            ${requestFormHTML("hoodie-beige")}
          </div>
        </details>
      </section>

      <section class="info wrap">
        <div><svg class="info-icon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3 9.5h18M7 14.5h4"/></svg><h3>${t("info2t")}</h3><p>${t("info2")}</p></div>
        <div><svg class="info-icon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg><h3>${t("info1t")}</h3><p>${t("info1")}</p></div>
        <div><svg class="info-icon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg><h3>${t("info3t")}</h3><p>${t("info3")}</p></div>
      </section>

      ${MODE === "checkout" ? donateHTML() : ""}
`;

    bindRequestForms($("#request"));
    bindDonate($("#view"));
    bindSeen(SEEN);
    $$("[data-filter]").forEach((b) =>
      b.addEventListener("click", () => {
        filter = b.dataset.filter;
        renderHome();
        $("#shop").scrollIntoView({ block: "start" });
      })
    );
    $$("[data-scroll]").forEach((a) =>
      a.addEventListener("click", (e) => { e.preventDefault(); $("#shop").scrollIntoView({ behavior: "smooth" }); })
    );
  }

  function renderProduct(id) {
    const p = byId(id);
    if (!p) return renderMessage(t("notFound"));
    const g = groupOf(p);
    const sibs = siblings(p);
    const others = PRODUCTS.filter((x) => x.group !== p.group).slice(0, 3);
    const sized = isSized(p);
    let selectedSize = null;
    const soldOut = totalStock(p) === 0;

    $("#view").innerHTML = `
      <section class="wrap product">
        <div class="gallery">
          <div class="gallery-stage">
          <div class="gallery-track" id="track">
            ${p.images.map((src, i) => `<img class="${isMockup(src) ? "is-mockup" : ""}" src="${sm(src)}" ${imgSrcset(src)} alt="${esc(g.name[lang])}, ${esc(p.color[lang])}, ${i + 1}/${p.images.length}" ${i ? 'loading="lazy"' : ""}>`).join("")}
          </div>
            <button type="button" class="g-arrow g-prev" aria-label="${t("prev")}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
            <button type="button" class="g-arrow g-next" aria-label="${t("next")}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
            <span class="g-count" id="gCount" aria-live="polite">1 / ${p.images.length}</span>
          </div>
          <div class="g-dots" aria-hidden="true">${p.images.map((_, i) => `<span class="${i === 0 ? "is-active" : ""}"></span>`).join("")}</div>
          <div class="thumbs">
            ${p.images.map((src, i) => `<button type="button" class="thumb ${i === 0 ? "is-active" : ""} ${isMockup(src) ? "is-mockup" : ""}" data-i="${i}" aria-label="${i + 1}"><img src="${sm(src)}" alt="" loading="lazy"></button>`).join("")}
          </div>
        </div>

        <div class="buybox">
          <h1 class="product-title">${esc(g.name[lang])}</h1>
          <p class="product-price">${priceHTML(p)}</p>
          <p class="product-desc">${esc(g.description[lang])}</p>

          ${sibs.length > 1 ? `
            <div class="option">
              <p class="option-label">${t("colour")} <span>${esc(p.color[lang])}</span></p>
              <div class="swatches">
                ${sibs.map((s) => `<a href="${toPath("#/product/" + s.id)}" class="swatch ${s.id === p.id ? "is-active" : ""}" style="--sw:${s.swatch}" aria-label="${esc(s.color[lang])}" title="${esc(s.color[lang])}"></a>`).join("")}
              </div>
            </div>` : ""}

          ${sized ? `
            <div class="option">
              <p class="option-label">${MODE === "checkout" ? `${t("size")} <span id="sizeLabel"></span>` : (CONFIG.showCounts ? t("stockBySize") : t("sizesAvail"))}</p>
              <div class="sizes">
                ${sizesOf(p).map((s) => {
                  const n = stockOf(p, s);
                  const note = n ? (CONFIG.showCounts ? leftLabel(n) : t("inStock")) : t("soldOut");
                  const cls = `size ${n ? "" : "is-out"} ${CONFIG.showCounts && n && n <= CONFIG.lowStock ? "is-low" : ""}`;
                  return MODE === "checkout"
                    ? `<button type="button" class="${cls}" data-size="${s}" ${n ? "" : "disabled"}><span class="size-name">${s}</span><span class="size-left">${note}</span></button>`
                    : `<div class="${cls}"><span class="size-name">${s}</span><span class="size-left">${note}</span></div>`;
                }).join("")}
              </div>
              <p class="size-error" id="sizeError" hidden>${t("pickSize")}</p>
            </div>` : ""}

          <p class="stock-note" id="stockNote">${sized || !CONFIG.showCounts ? "" : leftLabel(stockOf(p))}</p>

          <div class="actions" id="actions">
            ${soldOut ? `<button type="button" class="btn btn-dark btn-block" disabled>${t("soldOut")}</button>`
              : MODE === "checkout"
                ? `<button type="button" class="btn btn-dark btn-block" id="addBtn">${t("addCart")}, ${money(p.price)}</button>
                   <button type="button" class="btn btn-outline btn-block" id="buyNowBtn">${t("buyNow")}</button>`
                : `<a class="btn btn-dark btn-block" id="buyBtn" href="${p.link}" data-buy="${p.id}">${t("buyOn")}, ${money(p.price)}</a>`}
            ${sized && !soldOut && MODE !== "checkout" ? `<p class="size-hint muted">${t("sizeOnSquare")}</p>` : ""}
          </div>
          <p class="assurance muted">${t("info1t")}. ${t("securePay")}.</p>
          ${sized || soldOut ? `<details class="req-inline">
            <summary><span class="req-summary-q">${t("reqLink").split("?")[0]}?</span> <span class="req-summary-cta">${t("reqCta")}</span></summary>
            <p class="req-inline-text">${t("reqText")}</p>
            ${requestFormHTML(p.id, true)}
          </details>` : ""}

          <div class="accordions">
            <details open>
              <summary>${t("details")}</summary>
              <ul>${g.details[lang].map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
            </details>
            ${sized ? `<details><summary>${t("sizing")}</summary><p>${t("sizingText")}</p></details>` : ""}
            <details><summary>${t("pickup")}</summary><p>${t("pickupText")}</p></details>
          </div>
        </div>
      </section>

      ${seenHTML(SEEN_BY_PRODUCT[p.id], t("seenOn"), "", "seen-product")}

      <section class="wrap related">
        <h2>${t("completeLook")}</h2>
        <div class="grid grid-3">${others.map(cardHTML).join("")}</div>
      </section>

      ${soldOut ? "" : `
      <div class="buybar" id="buybar" inert>
        <div class="buybar-info">
          <p class="buybar-name">${esc(g.short[lang])}, ${esc(p.color[lang])}</p>
          <p class="buybar-price">${priceHTML(p)}</p>
        </div>
        ${MODE === "checkout" ? `<button type="button" class="btn btn-dark" id="barBtn">${sized ? t("pickSize") : t("addCart")}</button>`
          : `<a class="btn btn-dark" id="barBtn" href="${p.link}" data-buy="${p.id}">${t("buyOn")}</a>`}
      </div>`}`;

    // gallery
    const track = $("#track");
    const thumbs = $$(".thumb");
    thumbs.forEach((b) =>
      b.addEventListener("click", () => track.scrollTo({ left: track.clientWidth * +b.dataset.i, behavior: "smooth" }))
    );
    $$("img", track).forEach((img, i) => img.addEventListener("click", () => openLightbox(p.images, i)));
    bindSeen(SEEN_BY_PRODUCT[p.id]);
    const total = p.images.length;
    const dots = $$(".g-dots span");
    const goTo = (i) => track.scrollTo({ left: track.clientWidth * Math.max(0, Math.min(total - 1, i)), behavior: "smooth" });
    const cur = () => Math.round(track.scrollLeft / track.clientWidth);
    $(".g-prev").addEventListener("click", () => goTo(cur() - 1));
    $(".g-next").addEventListener("click", () => goTo(cur() + 1));
    track.addEventListener("scroll", () => {
      const i = cur();
      thumbs.forEach((b, j) => b.classList.toggle("is-active", i === j));
      dots.forEach((d, j) => d.classList.toggle("is-active", i === j));
      $("#gCount").textContent = `${i + 1} / ${total}`;
      const at = thumbs[i]; if (at) at.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }, { passive: true });

    const inline = $(".req-inline");
    if (inline) bindRequestForms(inline);
    if (soldOut) { if (inline) inline.open = true; return; }

    // remember which item was bought, for the thank-you page after Square
    $$("[data-buy]").forEach((a) => a.addEventListener("click", () => sstore.set("uomsa_last_order", { id: p.id, at: Date.now() })));

    if (MODE === "checkout") {
      let size = sized ? null : "one";
      const barBtn = $("#barBtn");
      $$(".size[data-size]").forEach((b) => b.addEventListener("click", () => {
        size = b.dataset.size;
        $$(".size[data-size]").forEach((x) => x.classList.toggle("is-active", x === b));
        $("#sizeLabel").textContent = size;
        $("#sizeError").hidden = true;
        if (barBtn) barBtn.textContent = t("addCart");
      }));
      const need = () => {
        if (size) return false;
        $("#sizeError").hidden = false;
        $(".sizes").scrollIntoView({ behavior: "smooth", block: "center" });
        return true;
      };
      const add = () => { if (!need() && addToCart(p.id, size)) openDrawer(); };
      $("#addBtn").addEventListener("click", add);
      if (barBtn) barBtn.addEventListener("click", add);
      $("#buyNowBtn").addEventListener("click", () => { if (!need() && addToCart(p.id, size, true)) nav("#/checkout"); });
    }

    // sticky bar on phones once the main buttons scroll out of view
    const bar = $("#buybar");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(([e]) => {
        const show = !e.isIntersecting && e.boundingClientRect.top < 0;
        bar.classList.toggle("is-on", show);
        bar.inert = !show;
      });
      io.observe($("#actions"));
      cleanup = () => io.disconnect();
    }
  }

  function renderMessage(title, text = "", clear = false, extra = "") {
    if (clear) { cart = []; saveCart(); }
    $("#view").innerHTML = `
      <section class="wrap message">
        <h1>${title}</h1>
        ${text ? `<p>${text}</p>` : ""}
        <div class="message-actions">
          ${extra}
          <a class="btn ${extra ? "btn-outline" : "btn-dark"}" href="/">${t("backToShop")}</a>
        </div>
      </section>`;
  }

  const DON = "donation";
  const isDon = (l) => l.id === DON;
  const lineUnit = (l) => (isDon(l) ? l.amount || l.price || 0 : l.price ?? byId(l.id)?.price ?? 0);
  const lineThumb = (l) => (isDon(l) ? `<span class="don-thumb" aria-hidden="true"><img src="${asset("img/logo-green.png")}" alt=""></span>` : `<img src="${sm(byId(l.id).images[0])}" alt="">`);
  const lineName = (l) => (isDon(l) ? t("donName") : groupOf(byId(l.id)).name[lang]);
  const lineSub = (l, withQty) => (isDon(l) ? t("donSub")
    : `${byId(l.id).color[lang]}${l.size && l.size !== "one" ? `, ${l.size}` : ""}${withQty && (withQty === "always" || l.qty > 1) ? `, ${t("qty")} ${l.qty}` : ""}`);
  const validLine = (l) => (isDon(l) ? Number.isInteger(l.amount) && l.amount >= 100 : !!byId(l.id));
  const sumLine = (l, withQty = "always") => `<li class="sum-line">${lineThumb(l)}
      <div><p class="sum-name">${esc(lineName(l))}</p><p class="muted">${esc(lineSub(l, withQty))}</p></div>
      <p class="sum-price">${money(lineUnit(l) * l.qty)}</p></li>`;

  const lineSummary = (l) => {
    const p = byId(l.id); if (!p) return "";
    return `<li class="sum-line">
      <img src="${sm(p.images[0])}" alt="">
      <div><p class="sum-name">${esc(groupOf(p).name[lang])}</p><p class="muted">${esc(p.color[lang])}${l.size ? `, ${l.size}` : ""}, ${t("qty")} ${l.qty}</p></div>
      ${l.noPrice ? "" : `<p class="sum-price">${money(p.price * l.qty)}</p>`}
    </li>`;
  };

  function renderThanks() {
    const last = sstore.get("uomsa_last_order") || {};
    // paid on the site: full order; paid through a Square link: the item they clicked
    const items = last.items?.length ? last.items : (last.id && byId(last.id) ? [{ id: last.id, qty: 1, price: byId(last.id).price }] : []);
    const total = last.total ?? items.reduce((n, l) => n + lineUnit(l) * l.qty, 0);
    const onlyDon = items.length && items.every(isDon);
    const first = (last.buyer?.name || "").split(/\s+/)[0];
    const receipt = last.receiptNumber
      ? t("receiptSent").replace("{n}", esc(last.receiptNumber)).replace("{email}", `<strong>${esc(last.buyer?.email || "")}</strong>`)
      : t("receiptSquare");
    const photos = SEEN.slice(0, 3);
    $("#view").innerHTML = `
      <section class="wrap thanks2">
        <header class="ty-head">
          <svg class="ty-check" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 24.5l7 7 13-14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <h1>${first ? t("thanksName").replace("{name}", esc(first)) : t("thanksPlain")}</h1>
          <p class="ty-sub">${onlyDon ? t("donThanksText") : t("confirmedLine")} ${receipt}${last.receiptUrl ? ` <a class="text-link" href="${esc(last.receiptUrl)}" target="_blank" rel="noopener">${t("viewReceipt")}</a>` : ""}</p>
        </header>

        <div class="ty-grid">
          ${onlyDon ? "" : `<div class="ty-pickup">
            <h2>${t("pickupTitle")}</h2>
            <p>${t("pickupWhere")}</p>
            <a class="btn btn-dark ty-cta" href="${CONFIG.pickupUrl}" target="_blank" rel="noopener">${t("schedulePickup")}</a>
            <p class="ty-small">${t("pickupTime")}</p>
          </div>`}

          ${items.length ? `
          <aside class="ty-order">
            <h2>${t("orderItems")}</h2>
            <ul>${items.filter(validLine).map((l) => sumLine(l, "multi")).join("")}</ul>
            <div class="subtotal"><span>${t("total")}</span><span>${money(total)}</span></div>
            ${onlyDon ? "" : `<p class="muted small">${t("taxNote")}</p>`}
          </aside>` : ""}
        </div>

        <div class="ty-info">
          <div><h3>${t("exchangeTitle")}</h3><p>${t("exchangeText")}</p></div>
          <div><h3>${t("questionsTitle")}</h3><p>${t("questionsText")}</p></div>
        </div>

        <div class="ty-wear">
          <div class="ty-wear-text">
            <h2>${t("wearTitle")}</h2>
            <p>${t("wearText")}</p>
            <a class="btn btn-outline" href="https://www.instagram.com/uomsa.aemuo/" target="_blank" rel="noopener">@uomsa.aemuo</a>
          </div>
          <div class="ty-wear-photos">${photos.map((src) => `<img src="${sm(src)}" alt="" loading="lazy">`).join("")}</div>
        </div>

        <p class="ty-back"><a class="text-link" href="/">${t("keepShoppingBtn")}</a></p>
      </section>`;
  }

  function renderReserved() {
    const r = lastRequest || sstore.get("uomsa_last_request");
    if (!r) return renderHome();
    $("#view").innerHTML = `
      <section class="wrap thanks">
        <div class="thanks-main">
          ${r.preview ? `<p class="preview-note">${t("previewNote").replace("{what}", t("previewSheet"))}</p>` : ""}
          <h1>${t("reservedTitle")}</h1>
          <p class="thanks-intro">${t("reservedIntro").replace("{phone}", phoneFormat(r.phone))}</p>
          <dl class="contact-sum"><dt>${t("reservedFor")}</dt><dd>${esc(r.name)}</dd><dt>${t("reservedPhone")}</dt><dd>${phoneFormat(r.phone)}</dd></dl>
          <p class="thanks-intro">${t("reservedNext")}</p>
          <a class="btn btn-dark" href="/">${t("keepShoppingBtn")}</a>
        </div>
        <aside class="summary">
          <h2>${t("orderItems")}</h2>
          <ul>${r.items.map((l) => lineSummary({ ...l, noPrice: true })).join("")}</ul>
        </aside>
      </section>`;
  }

  // Standalone page to share on Instagram: /reserve  (or /reserve/hoodie-beige)
  function renderReservePage(preset) {
    const id = byId(preset) ? preset : "hoodie-beige";
    $("#view").innerHTML = `
      <section class="reserve-page">
        <div class="reserve-media"><img src="${sm("img/people-beige-green.webp")}" alt=""></div>
        <div class="reserve-body">
          <h1>${t("reqTitle")}</h1>
          <p class="reserve-text">${t("reqText")}</p>
          ${requestFormHTML(id)}
          <a class="reserve-back" href="/">${t("keepShoppingBtn")}</a>
        </div>
      </section>`;
    bindRequestForms($(".reserve-page"));
  }

  /* ---------------- lightbox ---------------- */
  let lb = { list: [], i: 0 };
  function openLightbox(list, i) {
    lb = { list, i };
    const el = $("#lightbox");
    el.hidden = false;
    document.body.classList.add("no-scroll");
    showLb();
    $(".lb-close", el).focus({ preventScroll: true });
  }
  function showLb() {
    const img = $("#lbImg");
    img.src = asset(lb.list[lb.i]);
    $("#lbCount").textContent = `${lb.i + 1} / ${lb.list.length}`;
  }
  function closeLb() { $("#lightbox").hidden = true; document.body.classList.remove("no-scroll"); }
  function stepLb(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; showLb(); }

  /* ---------------- router ---------------- */
  let cleanup = () => {};
  function route(keepScroll = false) {
    const h = curRoute();
    const params = new URLSearchParams(location.search);
    cleanup(); cleanup = () => {};
    if (typeof closeDrawer === "function") closeDrawer();
    if (params.has("merci") || h === "#/thanks") {
      if (params.has("merci")) { sstore.set("uomsa_order_params", Object.fromEntries(params)); history.replaceState(null, "", "/thanks"); }
      renderThanks(params);
    } else if (h === "#/donate") {
      if (MODE !== "checkout") { nav("#/"); return; }
      $("#view").innerHTML = donateHTML(true);
      bindDonate($("#view"));
    } else if (h === "#/checkout") {
      if (MODE !== "checkout" || !cart.length) { nav("#/"); return; }
      renderCheckout();
      setTimeout(maybeCrossSell, 350);
    } else if (h === "#/reserved") {
      renderReserved();
    } else if (h.startsWith("#/reserve")) {
      renderReservePage(h.split("/")[2]);
    } else if (h.startsWith("#/product/")) {
      renderProduct(h.split("/")[2]);
    } else if (h === "#/" || h === "" || h === "#") {
      renderHome();
    } else {
      return; // in-page anchors
    }
    if (!keepScroll && !h.startsWith("#shop")) window.scrollTo(0, 0);
  }

  /* ---------------- no cart (Square payment links) ---------------- */
  const saveCart = () => { store.set("uomsa_cart", cart); renderCart(); };
  const cartCount = () => cart.reduce((n, l) => n + l.qty, 0);
  const cartTotal = () => cart.reduce((n, l) => n + lineUnit(l) * l.qty, 0);
  const maxFor = (l) => (isDon(l) ? 1 : Math.min(10, stockOf(byId(l.id), l.size === "one" ? null : l.size) || 0));

  function addDonation(amount) {
    const d = cart.find(isDon);
    if (d) d.amount = amount; else cart.push({ id: DON, size: "one", qty: 1, amount });
    saveCart();
  }

  function addToCart(id, size, quiet = false) {
    const p = byId(id);
    const key = size || "one";
    const line = cart.find((l) => l.id === id && l.size === key);
    const have = stockOf(p, key === "one" ? null : key);
    if ((line?.qty || 0) + 1 > Math.min(10, have)) { toast(t("maxStock")); return !!line && quiet; }
    if (line) line.qty += 1; else cart.push({ id, size: key, qty: 1 });
    saveCart();
    if (!quiet) toast(t("addedCart"));
    return true;
  }

  function renderCart() {
    const btn = $("#cartButton");
    if (!btn) return;
    btn.hidden = MODE !== "checkout";
    cart = cart.filter(validLine);
    $("#cartCount").textContent = cartCount();
    btn.setAttribute("aria-label", `${t("cart")} ${cartCount()}`);
    const body = $("#drawerBody"), foot = $("#drawerFoot");
    $("#drawerTitle").textContent = t("yourCart");
    $("#drawerClose").textContent = t("close");
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><p>${t("emptyCart")}</p><a href="/" class="btn btn-outline" data-close>${t("keepShopping")}</a></div>`;
      foot.innerHTML = "";
    } else {
      body.innerHTML = cart.map((l, i) => {
        if (isDon(l)) return `<div class="line">
          ${lineThumb(l)}
          <div class="line-info">
            <p class="line-title">${esc(t("donName"))}</p>
            <p class="muted">${esc(t("donSub"))}</p>
            <div class="line-row"><button type="button" class="text-button small" data-rm="${i}">${t("removeL")}</button></div>
          </div>
          <p class="line-price">${money(l.amount)}</p>
        </div>`;
        const p = byId(l.id);
        return `<div class="line">
          <a href="${toPath("#/product/" + p.id)}" data-close><img src="${sm(p.images[0])}" alt=""></a>
          <div class="line-info">
            <p class="line-title">${esc(groupOf(p).name[lang])}</p>
            <p class="muted">${esc(p.color[lang])}${l.size !== "one" ? `, ${l.size}` : ""}</p>
            <div class="line-row">
              <div class="stepper" aria-label="${t("qty")}">
                <button type="button" data-dec="${i}" aria-label="−">−</button><span>${l.qty}</span>
                <button type="button" data-inc="${i}" aria-label="+" ${l.qty >= maxFor(l) ? "disabled" : ""}>+</button>
              </div>
              <button type="button" class="text-button small" data-rm="${i}">${t("removeL")}</button>
            </div>
          </div>
          <p class="line-price">${money(p.price * l.qty)}</p>
        </div>`;
      }).join("");
      foot.innerHTML = `
        <div class="subtotal"><span>${t("subtotalL")}</span><span>${money(cartTotal())}</span></div>
        <p class="muted small">${t("taxNote")}</p>
        <a class="btn btn-dark btn-block" href="/checkout" data-close>${t("checkoutBtn")}</a>`;
    }
    $$("[data-inc]", body).forEach((b) => b.addEventListener("click", () => { const l = cart[+b.dataset.inc]; if (l.qty < maxFor(l)) { l.qty++; saveCart(); } }));
    $$("[data-dec]", body).forEach((b) => b.addEventListener("click", () => { const l = cart[+b.dataset.dec]; if (--l.qty < 1) cart.splice(+b.dataset.dec, 1); saveCart(); }));
    $$("[data-rm]", body).forEach((b) => b.addEventListener("click", () => { cart.splice(+b.dataset.rm, 1); saveCart(); }));
    $$("[data-close]", $("#drawer")).forEach((a) => a.addEventListener("click", closeDrawer));
  }

  let lastFocus = null;
  function openDrawer() {
    lastFocus = document.activeElement;
    renderCart();
    $("#scrim").hidden = false;
    requestAnimationFrame(() => { $("#drawer").classList.add("is-open"); $("#scrim").classList.add("is-open"); });
    $("#drawer").inert = false;
    document.body.classList.add("no-scroll");
    $("#drawerClose").focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!$("#drawer").classList.contains("is-open")) return;
    $("#drawer").classList.remove("is-open");
    $("#scrim").classList.remove("is-open");
    $("#drawer").inert = true;
    document.body.classList.remove("no-scroll");
    setTimeout(() => ($("#scrim").hidden = true), 250);
    lastFocus?.focus?.({ preventScroll: true });
  }

  /* ---------- on-site payment with Square Web Payments SDK ---------- */
  let sqPayments = null;
  function loadSquareSdk() {
    if (window.Square) return Promise.resolve();
    return new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = SQ.sandbox ? "https://sandbox.web.squarecdn.com/v1/square.js" : "https://web.squarecdn.com/v1/square.js";
      s.onload = ok; s.onerror = fail;
      document.head.appendChild(s);
    });
  }
  const amountStr = (c) => (c / 100).toFixed(2);
  const newKey = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));

  async function renderCheckout() {
    const total = cartTotal();
    const saved = store.get("uomsa_buyer", {});
    $("#view").innerHTML = `
      <section class="wrap checkout">
        <div class="co-main">
          <a class="text-link back-link" href="/">← ${t("back")}</a>
          <h1>${t("coTitle")}</h1>
          <form id="coForm" novalidate>
            <h2>${t("coContact")}</h2>
            <div class="co-fields">
              <label class="req-field"><span>${t("coName")}</span><input name="name" autocomplete="name" required maxlength="80" value="${esc(saved.name || "")}"></label>
              <label class="req-field"><span>${t("coEmail")}</span><input name="email" type="email" inputmode="email" autocomplete="email" required maxlength="120" value="${esc(saved.email || "")}"></label>
              <label class="req-field"><span>${t("coPhone")}</span><input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="12" placeholder="613 555 0123" value="${esc(saved.phone || "")}"></label>
            </div>
            <p class="co-pickup muted">${t("coPickup")}</p>
            <h2>${t("coPay")}</h2>
            <div id="walletButtons" class="co-wallets"></div>
            <p class="co-or" id="coOr" hidden><span>${t("coOr")}</span></p>
            <div id="cardContainer" class="co-card"></div>
            <p class="co-error" id="coError" role="alert" hidden></p>
            <button type="submit" class="btn btn-dark btn-block" id="payBtn" disabled>${t("coPayBtn").replace("{total}", money(total))}</button>
            <p class="co-secure muted">${t("coSecure")}</p>
          </form>
        </div>
        <aside class="summary">
          <h2>${t("orderItems")}</h2>
          <ul>${cart.map((l) => sumLine(l, isDon(l) ? false : "always")).join("")}</ul>
          <div class="subtotal"><span>${t("total")}</span><span>${money(total)}</span></div>
          <p class="muted small">${t("taxNote")}</p>
        </aside>
      </section>`;

    const form = $("#coForm"), err = $("#coError"), payBtn = $("#payBtn");
    const phone = form.elements.phone;
    phone.addEventListener("input", () => { phone.value = phoneFormat(phoneDigits(phone.value)); });
    const showErr = (m) => { err.textContent = m; err.hidden = !m; };
    const key = newKey(); // same key for retries of this attempt → never charged twice

    let card = null;
    try {
      await loadSquareSdk();
      sqPayments = sqPayments || window.Square.payments(SQ.appId, SQ.locationId);
      try { await sqPayments.setLocale(lang === "fr" ? "fr-CA" : "en-US"); } catch (e) { console.warn("locale", e); }
      const cardStyle = {
          input: { fontSize: "16px", color: "#141414" },
          "input::placeholder": { color: "#a9a69f" },
          ".input-container": { borderColor: "#e4e0d8", borderRadius: "0px" },
          ".input-container.is-focus": { borderColor: "#1d3a2a" },
          ".input-container.is-error": { borderColor: "#8a3b2e" },
      };
      try { card = await sqPayments.card({ style: cardStyle }); }
      catch (e) { console.warn("card style", e); card = await sqPayments.card(); }
      await card.attach("#cardContainer");
      cleanup = () => { try { card.destroy(); } catch {} };
      payBtn.disabled = false;
    } catch (e) { console.error(e); showErr(t("errLoad")); return; }

    // Apple Pay / Google Pay (shown only when the device supports them)
    const req = sqPayments.paymentRequest({ countryCode: "CA", currencyCode: "CAD", total: { amount: amountStr(total), label: "UOMSA" } });
    const wallets = [];
    try { const gp = await sqPayments.googlePay(req); await gp.attach("#walletButtons", { buttonColor: "black", buttonSizeMode: "fill", buttonType: "plain" }); wallets.push(["gp", gp]); } catch { /* not available */ }
    try { const ap = await sqPayments.applePay(req); const b = document.createElement("button"); b.type = "button"; b.className = "apple-pay-btn"; b.setAttribute("aria-label", "Apple Pay"); $("#walletButtons").prepend(b); wallets.push(["ap", ap, b]); } catch { /* not available */ }
    if (wallets.length) $("#coOr").hidden = false;

    const buyer = () => ({ name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), phone: phoneDigits(form.elements.phone.value) });
    const valid = () => {
      const b = buyer();
      if (!b.name) { showErr(t("coErrName")); form.elements.name.focus(); return null; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email)) { showErr(t("coErrEmail")); form.elements.email.focus(); return null; }
      return b;
    };

    async function pay(method) {
      const b = valid(); if (!b) return;
      showErr("");
      store.set("uomsa_buyer", b);
      const label = payBtn.textContent;
      payBtn.disabled = true; payBtn.textContent = t("coPaying");
      try {
        const r = await method.tokenize();
        if (r.status !== "OK") throw Object.assign(new Error("tokenize"), { code: "card" });
        let verificationToken;
        try {
          const v = await sqPayments.verifyBuyer(r.token, { amount: amountStr(total), currencyCode: "CAD", intent: "CHARGE",
            billingContact: { givenName: b.name, email: b.email, countryCode: "CA" } });
          verificationToken = v?.token;
        } catch { /* verification not required */ }
        const res = await fetch("/api/pay", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: cart.map(({ id, size, qty, amount }) => (id === DON ? { id, amount } : { id, size, qty })), sourceId: r.token, verificationToken, buyer: b, idempotencyKey: key }) });
        const out = await res.json().catch(() => ({}));
        if (out.ok) {
          sstore.set("uomsa_last_order", { ...out, buyer: { name: b.name, email: b.email }, at: Date.now() });
          cart = []; saveCart();
          nav("#/thanks");
          return;
        }
        if (out.error === "out_of_stock") {
          const p = byId(out.id); if (p) p.stock[out.size || "one"] = out.available;
          cart.forEach((l) => { if (l.id === out.id && l.size === (out.size || "one")) l.qty = Math.min(l.qty, out.available); });
          cart = cart.filter((l) => l.qty > 0); saveCart();
          showErr(t("errStock").replace("{n}", out.available).replace("{size}", out.size === "one" ? "" : out.size));
          return setTimeout(() => route(true), 2500);
        }
        showErr({ declined: t("errDeclined"), cvv: t("errCvv"), expiry: t("errExpiry"), postal: t("errPostal"), card: t("errCard"), email: t("coErrEmail"), name: t("coErrName") }[out.error] || t("errGeneric"));
      } catch (e) {
        console.error(e);
        showErr(e.code === "card" ? t("errCard") : t("errGeneric"));
      } finally {
        payBtn.disabled = false; payBtn.textContent = label;
      }
    }
    form.addEventListener("submit", (e) => { e.preventDefault(); pay(card); });
    for (const [kind, m, btn] of wallets) {
      if (kind === "gp") $("#walletButtons").addEventListener("click", (e) => { if (!e.target.closest(".apple-pay-btn")) { e.preventDefault(); pay(m); } });
      if (kind === "ap") btn.addEventListener("click", (e) => { e.preventDefault(); pay(m); });
    }
  }

  /* ---------- cross-sell before paying (once per visit) ---------- */
  function maybeCrossSell() {
    if (sstore.get("uomsa_xs") || !cart.some((l) => !isDon(l))) return;
    const tote = byId("tote");
    const offerTote = tote && !cart.some((l) => l.id === "tote") && stockOf(tote, null) > 0;
    const offerDon = !cart.some(isDon);
    if (!offerTote && !offerDon) return;
    sstore.set("uomsa_xs", 1);
    const box = document.createElement("div");
    box.className = "xs";
    box.innerHTML = `
      <div class="xs-scrim" data-xs-close></div>
      <div class="xs-panel" role="dialog" aria-modal="true" aria-labelledby="xsTitle">
        <h2 id="xsTitle">${t("xsTitle")}</h2>
        <p class="muted">${t("xsText")}</p>
        ${offerTote ? `<div class="xs-row">
          <img src="${sm(tote.images[0])}" alt="">
          <div><p class="sum-name">${esc(groupOf(tote).name[lang])}</p><p class="muted">${tote.compareAt ? `<s>${money(tote.compareAt)}</s> ` : ""}${money(tote.price)}</p></div>
          <button type="button" class="btn btn-outline xs-add" data-xs="tote">${t("xsAdd")}</button>
        </div>` : ""}
        ${offerDon ? `<div class="xs-row">
          <span class="don-thumb"><img src="${asset("img/logo-green.png")}" alt=""></span>
          <div><p class="sum-name">${t("xsDonate")}</p><p class="muted">${t("xsDonateSub")}</p></div>
          <div class="xs-don">${DON_AMOUNTS.map((a) => `<button type="button" class="btn btn-outline xs-add" data-xs-don="${a}">+${money(a).replace(/[.,]00(?=\D|$)/, "")}</button>`).join("")}</div>
        </div>` : ""}
        <button type="button" class="btn btn-dark btn-block" data-xs-close>${t("xsContinue")}</button>
      </div>`;
    document.body.appendChild(box);
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => box.classList.add("is-open"));
    let changed = false;
    const close = () => {
      box.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      setTimeout(() => box.remove(), 200);
      if (changed) route(true);
    };
    const done = (b) => { b.disabled = true; b.textContent = t("xsAdded"); changed = true; };
    box.querySelectorAll("[data-xs-close]").forEach((b) => b.addEventListener("click", close));
    box.querySelector("[data-xs]")?.addEventListener("click", (e) => { if (addToCart("tote", "one", true)) done(e.currentTarget); });
    box.querySelectorAll("[data-xs-don]").forEach((b) => b.addEventListener("click", () => {
      addDonation(+b.dataset.xsDon);
      box.querySelectorAll("[data-xs-don]").forEach((x) => { x.disabled = true; });
      done(b);
    }));
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc); } });
  }

  async function loadConfig() {
    try {
      const res = await fetch("/api/config", { headers: { Accept: "application/json" } });
      const c = await res.json();
      if (c.checkout && c.appId && c.locationId) { MODE = "checkout"; SQ = c; }
    } catch { /* stays on payment links */ }
    renderCart();
  }

  /* live stock from Square, through the Cloudflare function */
  const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "XXXL", "one"];
  async function loadStock() {
    if (!CONFIG.stockEndpoint) return;
    try {
      const res = await fetch(CONFIG.stockEndpoint, { headers: { Accept: "application/json" } });
      const data = await res.json();
      if (!data.live || !data.stock) return;
      const changed = PRODUCTS.some((p) => Number.isInteger(data.prices?.[p.id]) && data.prices[p.id] !== p.price);
      CONFIG.showCounts = true;
      for (const p of PRODUCTS) {
        const price = data.prices?.[p.id];
        if (Number.isInteger(price) && price > 0) p.price = price;
        const live = data.stock[p.id];
        if (!live || !Object.keys(live).length) continue;
        p.stock = Object.fromEntries(Object.entries(live).sort((a, b) => SIZE_ORDER.indexOf(a[0]) - SIZE_ORDER.indexOf(b[0])));
      }
      const h = curRoute();
      if ((h === "#/" || h.startsWith("#/product") || h === "#shop" || (h === "#/checkout" && changed)) && $("#lightbox").hidden) route(true);
      renderCart();
    } catch { /* keep backup numbers */ }
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 2400);
  }

  /* ---------------- footer ---------------- */
  function renderSocials() {
    $("#socials").innerHTML = SOCIALS.map((s) =>
      `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">
         <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="${s.d}"/></svg>
       </a>`).join("");
    $("#socialsLabel").textContent = t("follow");
  }

  /* ---------------- init ---------------- */
  $("#langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "fr" : "en";
    store.set("uomsa_lang", lang);
    applyStaticText();
    renderSocials();
    route(true);
    renderCart();
  });
  window.addEventListener("popstate", () => route());
  window.addEventListener("hashchange", () => { if (location.hash.startsWith("#/")) nav(location.hash, true); });
  // internal links open without reloading the page
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || /^\/(api|shop\/img|\.well-known)/.test(url.pathname) || url.hash === "#shop") return;
    e.preventDefault();
    if (url.pathname + url.search !== location.pathname + location.search) nav(url.pathname + url.search);
    else route();
  });
  // old links (/shop/#/product/hoodie-beige) and /shop/ become clean addresses
  if (location.hash.startsWith("#/") || /^\/shop(\/|$)/.test(location.pathname)) {
    const h = location.hash.startsWith("#/") ? location.hash : curRoute();
    history.replaceState(null, "", toPath(h) + (new URLSearchParams(location.search).has("merci") ? location.search : ""));
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", () => stepLb(-1));
  $(".lb-next").addEventListener("click", () => stepLb(1));
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLb(); });
  document.addEventListener("keydown", (e) => {
    if ($("#lightbox").hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });
  let tx = null;
  $("#lightbox").addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $("#lightbox").addEventListener("touchend", (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) stepLb(dx < 0 ? 1 : -1); tx = null; });

  applyStaticText();
  renderSocials();
  $("#cartButton").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeDrawer());

  renderCart();
  // decide the mode before the first render, so product pages show the right buttons
  Promise.race([loadConfig(), new Promise((r) => setTimeout(r, 1500))]).then(() => { route(); loadStock(); });
})();
