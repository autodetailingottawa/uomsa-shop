# Boutique UOMSA (uomsa.ca/shop)

Les paiements passent par les **liens de paiement Square**. Il n'y a ni serveur, ni clé secrète, ni variable à configurer : la boutique est un simple dossier de fichiers.

```
shop/
  index.html  styles.css  app.js
  products.js   → prix, liens Square, stock par taille, photos, textes (FR/EN)
  img/  fonts/
```

## 1. Mettre en ligne (exec IT, 5 min)

Copier le dossier `shop/` dans le dossier **public** du site :

- **Next.js (YNS)** : `public/shop/`, puis ajouter ceci dans `next.config.js` pour que l'adresse `uomsa.ca/shop` marche :
  ```js
  async rewrites() {
    return [{ source: "/shop", destination: "/shop/index.html" }];
  },
  ```
  (S'il y a déjà un `rewrites()`, ajouter seulement la ligne `{ source: "/shop", ... }`.)
- **Site HTML simple** : mettre `shop/` à la racine. C'est tout.

Push, redéploiement, et la boutique est sur **uomsa.ca/shop**.

Les chemins des fichiers commencent par `/shop/`. Si le dossier est mis ailleurs, remplacer `/shop/` dans `index.html`.

## 2. Liens Square (déjà branchés)

| Produit | Lien |
|---|---|
| Hoodie vert | https://square.link/u/RHpXLcy2 |
| Hoodie beige | https://square.link/u/rvlPgOax |
| Quarter-zip vert | https://square.link/u/ED3hIA1G |
| Quarter-zip noir | https://square.link/u/lICYF41B |
| Tote bag | https://square.link/u/qtbx9vnC |

Le client choisit sa taille et paie sur la page Square.

**À régler dans chaque lien Square** (Square Dashboard → Payments → Payment links → modifier le lien) :
- Si l'option de redirection après le paiement existe, mettre : `https://uomsa-shop.pages.dev/shop?merci=1`. Le client revient alors sur la page « Commande confirmée » du site, avec le bouton pour réserver son ramassage.
- Le mode de récupération : ramassage.
- Vérifier le prix et les tailles (variantes) de chaque lien.

Pour changer un lien : modifier la ligne `link:` du produit dans `shop/products.js`.

## 3. Stock affiché sur le site (automatique)

Le site lit le stock **directement dans Square** à chaque visite (fonction `functions/api/stock.js`, hébergée par Cloudflare). On change le stock seulement dans Square, et le site suit.

Une seule chose à faire, une fois : dans Cloudflare → Workers & Pages → **uomsa-shop** → Settings → **Variables and Secrets**, ajouter un secret `SQUARE_ACCESS_TOKEN` (Square Developer Console → ton app → Credentials → **Production** → Access token), puis redéployer.

Les noms des articles dans Square doivent rester : « Green MSA hoodie », « Beige MSA hoodie 26/27 », « Green quarter zips », « Black quarter zips », « Tote bag » (ou « Tote bag price »). Si un nom change, mettre à jour la liste en haut de `functions/api/stock.js`. Les tailles sont lues depuis les variantes (Medium, Large, Extra large, 2 Extra large, 3 Extra large) ; la variante « Regular » est ignorée.

Sans le secret, le site utilise les chiffres de secours dans `shop/products.js`.

## 4. Formulaire « Ta taille n'est pas là ? » → Google Sheet

Lien à partager sur Instagram : **uomsa.ca/shop#/reserve** (ou `#/reserve/hoodie-green`, `hoodie-beige`, `qz-green`, `qz-black`, `tote`).

Installation (5 min, avec le compte Google de la MSA) :
1. Créer une Google Sheet avec un onglet nommé **Demandes**. En ligne 1 : `Date | Nom | Téléphone | Article | Taille | Qté | Langue | Notifié`.
2. **Extensions → Apps Script**, tout effacer, coller :
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     const sheet = SpreadsheetApp.getActive().getSheetByName("Demandes");
     const now = new Date();
     d.items.forEach(it => sheet.appendRow([now, d.name, "'" + d.phone, it.product, it.size, it.qty, d.lang, ""]));
     return ContentService.createTextOutput("ok");
   }
   ```
3. **Déployer → Nouveau déploiement → Application Web**. Exécuter en tant que : Moi. Accès : Tout le monde. Copier l'URL qui finit par `/exec`.
4. La coller dans `shop/products.js`, à la ligne `waitlistUrl: ""`.

Tant que `waitlistUrl` est vide, le formulaire montre le parcours en « mode aperçu » et n'enregistre rien.

## 5. Ramassage

Le bouton de la page de remerciement ouvre le Calendly « Hoodie pick up » (`pickupUrl` dans `products.js`).

## 4. Paiement directement sur le site (Square Web Payments)

Tant que les 3 variables ci-dessous n'existent pas, le site garde les liens de paiement Square.
Dès qu'elles sont ajoutées dans Cloudflare (Workers & Pages > uomsa-shop > Settings > Variables and Secrets, environnement Production) puis redéployées, le panier et le paiement sur le site s'activent tout seuls.

| Variable | Type | Où la trouver |
|---|---|---|
| SQUARE_APP_ID | Text | developer.squareup.com > app « UOMSA Site » > Credentials (Production) > Application ID |
| SQUARE_LOCATION_ID | Text | même app > Locations > ID de la boutique |
| SQUARE_ACCESS_TOKEN | **Secret** | même app > Credentials (Production) > Access token |

Apple Pay : app > Apple Pay > Add domain `uomsa-shop.pages.dev`, télécharger le fichier de vérification et le mettre dans `.well-known/apple-developer-merchantid-domain-association` à la racine du repo, puis cliquer Verify.
Google Pay fonctionne sans configuration.
