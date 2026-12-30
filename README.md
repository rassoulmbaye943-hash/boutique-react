# boutique-react

Mini-boutique en React et TypeScript : un catalogue de produits, une recherche, un filtre par catégorie et un panier avec total.

## Lancer le projet

```bash
npm install
npm run dev
```

## Comparaison avec l'atelier 1

### 1. Combien de fois écriviez-vous `afficherPanier()` ou `afficherCatalogue()` ?

Dans l'atelier 1 :

- `afficherPanier()` : 7 fois
- `afficherCatalogue()` : 3 fois

Dans l'atelier 2 :

- `afficherPanier()` : 0 fois
- `afficherCatalogue()` : 0 fois

### 2. Quels fichiers sont identiques dans les deux ateliers, et pourquoi ?

`types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts` sont repris tels quels, ainsi que le style (`style.css` de l'atelier 1, devenu `index.css`, avec une seule ligne ajoutée pour les boutons du panier).

Parce qu'ils ne fonctionnent sans modification et ne contiennent aucun `document` ni `createElement` : ce sont des données et des calculs en TypeScript pur. Dans l'atelier 1, on avais séparé les calculs (`panier.ts`, `outils.ts`) de l'affichage (`main.ts`). Seul l'affichage a été réécrit avec React.

### 3. Un avantage de React et une difficulté

**Avantage** : l'écran se met à jour automatiquement quand l'état change. Je n'ai plus à penser à rappeler une fonction d'affichage après chaque modification, et il y a beaucoup moins de code pour construire la page, car le JSX décrit directement ce qu'on veut voir. Découper la page en petits composants rend aussi `App.tsx` plus facile à lire.

**Difficulté** : faire descendre une fonction jusqu'au bon composant. L'état du panier est dans `App`, mais le bouton est dans `CarteProduit` : la fonction `ajouter` doit passer par `Catalogue`, et il faut ajouter la prop `onAjouter` dans chaque composant et dans chaque type. Il m'a aussi fallu comprendre qu'on ne stocke pas dans un état ce qu'on peut calculer (le total, les produits affichés).
