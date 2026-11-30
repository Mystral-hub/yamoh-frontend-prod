 # Mon application — React PWA

Socle front-end minimal basé sur React, TypeScript et Vite, avec une interface responsive, un manifeste PWA et un service worker avec cache hors ligne.

## Démarrer

```bash
npm install
npm run dev
```

## Vérifier la version de production

```bash
npm run build
npm run preview
```

Le service worker est enregistré uniquement en production. Pour tester l’installation PWA et le mode hors ligne, utilisez `npm run build` puis `npm run preview` sur `localhost` ou un site servi en HTTPS.
