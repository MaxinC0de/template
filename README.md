# Landing Template — Next.js + Keystatic

Site vitrine one-page modifiable sans toucher au code React.

## Sections réordonnables

Dans Keystatic → **Sections de la page** :

- **Glisser-déposer** pour changer l'ordre (hero, services, galerie, à propos, contact)
- **Désactiver** une section avec « Section visible »
- **Variantes** par bloc :
  - Hero : centré / image à droite
  - Services : 3 cartes / 2 cartes / liste
  - Galerie : grille 3 ou 2 colonnes
  - À propos : centré / image + texte
  - Contact : bouton email / formulaire

Paramètres globaux (hors stack) : nom du site, thème, email contact, pied de page.

## Démarrage

```bash
npm install
npm run dev
```

- **Site** : http://localhost:3000
- **Admin contenu** : http://localhost:3000/keystatic

## Modifier le contenu

1. Lance `npm run dev`
2. Ouvre `/keystatic` → **Contenu du site**
3. Modifie textes, images, palette (Warm / Emerald / Ocean), ordre des sections
4. Enregistre → rafraîchis `/` (ou clique **Retour au site**)

Le contenu est stocké dans `src/content/site.yaml`.

## Formulaire contact (optionnel)

1. Crée un formulaire sur [Formspree](https://formspree.io)
2. Copie `.env.example` → `.env.local`
3. Renseigne `NEXT_PUBLIC_FORMSPREE_ID`
4. Dans Keystatic → coche **Autoriser le formulaire Formspree**
5. Sur la section Contact → variante **Formulaire**

Sans Formspree : bouton email (mailto).

## Images

- Upload via Keystatic ou remplace les fichiers dans `public/images/`
- Noms par défaut : `01-portrait.jpg` … `06-group.jpg`

## Déploiement (Vercel)

1. Push sur GitHub
2. Import sur Vercel
3. Variable d'env `NEXT_PUBLIC_FORMSPREE_ID` si formulaire activé
4. Pour éditer en prod : modifier en local + push, ou brancher Keystatic GitHub mode

## Stack

Next.js 16 · TypeScript · Tailwind · shadcn/ui · Keystatic

## Structure

```
src/content/site.yaml              ← contenu éditable
src/lib/sections/                  ← types, parsing, schémas Keystatic
src/components/sections/           ← blocs + variantes + SectionRenderer
public/images/                     ← assets
```
