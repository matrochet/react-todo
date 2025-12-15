# React Todo (FR)

Une todo list simple, propre et lisible, construite avec React + Vite, Tailwind CSS et Framer Motion.

Cette application est un mini projet React orienté production. Elle utilise des composants fonctionnels, les hooks React, Tailwind CSS pour une UI moderne de type SaaS Dashboard, et la persistance locale via localStorage. Elle est déployée en production avec un pipeline simple via Vite.

## Prérequis

- Node.js 18+
- npm 9+

## Installation

```pwsh
npm install
```

## Développement

```pwsh
npm run dev
```

Puis ouvrez `http://localhost:5173/`.

## Build de production

```pwsh
npm run build
```

## Fonctionnalités

- Thème sombre/clair persistant
- Ajout, édition, suppression, bascule terminé/actif
- Filtres (Tous / Actives / Terminées)
- Actions groupées (Tout cocher / Supprimer terminées)
- Animations fluides (Framer Motion)
- Mode compact (densité de liste réduite)

## Utilisation rapide

- Ajouter une tâche: saisissez le texte puis cliquez sur « Ajouter » ou appuyez sur Entrée.
- Modifier: double-cliquez sur une tâche, éditez le texte, Entrée pour valider.
- Basculer terminé: cliquez sur l’élément (zone large) pour cocher/décocher.
- Supprimer: bouton « Supprimer » sur l’item.
- Filtres: utilisez les boutons « Tous / Actives / Terminées ».
- Actions groupées: « Tout cocher » et « Supprimer terminées ».
- Thème: bouton en haut à droite (clair/sombre), persistant.
- Mode compact: bouton à droite du titre « Liste des tâches ».

## Accessibilité

- ARIA pour les listes et contrôles.
- Focus visibles et navigables au clavier.
- Zones cliquables étendues pour réduire les erreurs de clic.

## Persistance

Les tâches sont stockées dans `localStorage` sous la clé `todos`. Le thème est stocké sous la clé `theme`.

## Architecture

- State: `App.jsx` gère la liste, le filtre, et les actions.
- Composants: `TodoItem.jsx` (item avec édition), `Card.jsx` (conteneur stylé).
- Animations: Framer Motion pour ajouts/suppressions/filtrages fluides.
- Styles: Tailwind (dark mode par classe `dark`).

## Scripts

```pwsh
npm run dev     # démarrage du serveur de dev
npm run build   # build de prod dans dist/
```

## Nettoyage du template

Ce projet a été dérivé d’un template Vite. Les parties TypeScript/React Compiler du README d’origine ne s’appliquent plus. Vous pouvez supprimer les sections non pertinentes si besoin.

## Structure

- `src/App.jsx` — composant principal
- `src/components/TodoItem.jsx` — item de tâche
- `src/components/Card.jsx` — conteneur stylé

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
