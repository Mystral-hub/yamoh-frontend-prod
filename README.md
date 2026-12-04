# YAMOH - Frontend

Frontend React et TypeScript de YAMOH, une plateforme de rencontres basée sur les affinités, destinée dans un premier temps aux utilisateurs de Douala.

Ce dépôt contient les écrans publics, le parcours d'inscription et d'onboarding, les écrans principaux de l'application et les vues d'administration.

## Fonctionnalités

- Pages publiques : Landing, Connexion et Inscription
- Onboarding : identité, préférences et présentation
- Découverte et consultation des profils
- Gestion des demandes de connexion
- Messagerie textuelle
- Notifications
- Paramètres et sécurité
- Tableau de bord administrateur
- Responsive Desktop, tablette et mobile
- Application web progressive avec manifeste et service worker

## Technologies

- React 18
- TypeScript
- Vite
- React Router
- React Hook Form
- Zod
- Zustand
- TanStack Query
- Axios
- Lucide React
- Tailwind CSS 4 avec plugin Vite
- Tokens de marque CSS pour les couleurs, la typographie, les rayons et les ombres

## Backend

Le frontend communique avec une API REST NestJS :

- API : https://yamoh-backend-production.up.railway.app/api
- Documentation Swagger : https://yamoh-backend-production.up.railway.app/api/docs

L'inscription, la connexion, la déconnexion et le renouvellement des sessions utilisent les contrats `auth` de l'API. Les profils utilisent `/profiles/me`. Les fonctionnalités Discovery, Messagerie et Administration disposent actuellement d'écrans structurés mais attendent les endpoints correspondants du backend.

## Prérequis

- Node.js 18 ou une version récente
- npm

## Installation

```bash
git clone https://github.com/tcl14/yamoh-frontend.git
cd yamoh-frontend
npm install
```

Tailwind CSS est intégré globalement avec son plugin Vite et utilisé pour les interfaces de l'application. Les couleurs, la typographie, les rayons et les ombres de la marque sont exposés comme tokens Tailwind dans `src/styles/variables.css`. `src/styles/globals.css` contient uniquement les styles de base partagés.

## Configuration

Copiez `.env.example` vers les fichiers d'environnement adaptés :

```bash
cp .env.example .env.development
cp .env.example .env.production
```

Configurez l'adresse du backend :

```env
VITE_API_BASE_URL=https://yamoh-backend-production.up.railway.app/api
```

Ne commitez jamais les valeurs sensibles ou les fichiers `.env` locaux.

## Démarrage

```bash
npm run dev
```

L'application est ensuite disponible à l'adresse indiquée par Vite, généralement `http://localhost:5173`.

## Build de production

```bash
npm run build
npm run preview
```

Le dossier de sortie est `dist/`.

## Routes principales

| Route | Écran |
|---|---|
| `/` | Landing |
| `/login` | Connexion |
| `/signup` | Inscription |
| `/onboarding/identity` | Identité |
| `/onboarding/preferences` | Préférences |
| `/onboarding/presentation` | Présentation |
| `/discovery` | Découverte |
| `/profile` | Mon profil |
| `/profile/:id` | Profil d'un membre |
| `/connections` | Connexions |
| `/messages` | Messagerie |
| `/notifications` | Notifications |
| `/settings` | Paramètres |
| `/security` | Sécurité |
| `/admin` | Tableau de bord administrateur |
| `/admin/reports` | Signalements |
| `/admin/reports/:id` | Dossier de signalement |
| `/admin/users` | Utilisateurs |
| `/admin/verifications` | Vérifications d'identité |

## Structure

```text
src/
├── app/
│   ├── App.tsx
│   └── routes.tsx
├── assets/
├── components/
│   └── layout/
├── features/
│   ├── admin/
│   ├── auth/
│   ├── connections/
│   ├── discovery/
│   ├── onboarding/
│   ├── profile/
│   └── settings/
├── pages/
├── services/
│   ├── api/
│   └── storage/
└── styles/
    ├── globals.css
    └── variables.css
```

## Variables d'environnement

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | URL de base du backend NestJS |

## Collaboration Git

- `main` contient la version stable.
- Les développements doivent être réalisés sur une branche dédiée.
- Exemple :

```bash
git switch -c feature/nom-de-la-fonctionnalite
git add .
git commit -m "feat: ajout de la fonctionnalité"
git push origin feature/nom-de-la-fonctionnalite
```

- Une Pull Request vers `main` est requise pour l'intégration.
- Exécuter `npm run build` avant chaque soumission.

## Validation

Le projet doit être vérifié avec :

```bash
npm test
npm run build
npm run dev
```

Les captures Desktop, tablette et mobile doivent être comparées visuellement aux maquettes Figma avant toute validation UI finale.

## État du projet

- Pages publiques et écrans applicatifs : présents dans le frontend
- Authentification : inscription, connexion, renouvellement et déconnexion connectés à l'API
- Profil personnel : lecture et modification connectées à `/profiles/me`
- Routes membre : protégées côté interface; le backend reste la source d'autorité
- Routes d'administration : filtrées par rôle côté interface; aucune API admin n'a été confirmée
- Onboarding, découverte, connexions, messagerie, notifications, paramètres et administration : interfaces présentes, mais données et actions métier non persistées ou sans endpoints backend confirmés
- Préparation à la production : incomplète; voir [l'audit initial](./docs/production-readiness-audit.md), le [rapport de handoff à Mystral](./docs/audit-production-handoff-fr.md) et la [cartographie d'intégration API](./docs/frontend-backend-integration-audit.md)

## Licence

Projet YAMOH — usage interne de l'équipe de développement.
