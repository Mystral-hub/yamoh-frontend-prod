# YAMOH — Audit des travaux restants avant mise en production

**Destinataire :** Mystral, Lead Developer Backend
**Date :** 1 décembre 2026
**Décision à ce stade :** **NO-GO production**
**Objectif :** cadrer les travaux backend, frontend, données, sécurité, tests et exploitation à terminer ou à valider avant d'ouvrir YAMOH aux utilisateurs.

Le détail des routes confirmées, des dépendances Frontend et des contrats
proposés à valider se trouve dans
[l'audit d'intégration Frontend/Backend](./frontend-backend-integration-audit.md).

## 1. Résumé exécutif

Le socle d'authentification, les comptes et le profil personnel existent. Le backend expose actuellement des opérations d'inscription, connexion, renouvellement et déconnexion, ainsi que la lecture/modification du compte et du profil courant.

Le document de décisions backend publié confirme un MVP comprenant préférences/intérêts, découverte, demandes/connexions, messagerie, blocage et signalement, en plus de l'authentification et du profil. Il prévoit aussi des photos, quatre événements de notification et la messagerie temps réel. La plupart de ces parcours visibles dans l'interface ne sont pas reliés à des endpoints ni à des données persistées dans la révision backend inspectée. Plusieurs actions restent des maquettes ou n'ont pas d'effet métier. Il faut donc implémenter et tester le périmètre validé, ou obtenir une décision explicite et mettre à jour le document de référence avant de retirer une fonction du MVP.

Les éléments de configuration de production, la base déployée, les sauvegardes, le déploiement, la récupération de compte et les contrôles de sécurité en exécution n'ont pas pu être vérifiés. Ce rapport n'affirme ni que le backend en production est déployé correctement, ni que YAMOH est juridiquement conforme.

## 2. Périmètre et références vérifiées

- **Frontend `tcl14/yamoh-frontend`**
  - `main` observée à `37982435f53cef4427f1d38420df9cd69575eb36`.
  - La branche `chore/production-readiness-audit`, à `38efe801782c508b6d31c05745cab0b7a45bdd58`, contient des protections de navigation frontend et leur rapport de préparation. Ces changements ne sont pas inclus dans `main` à la date de cet audit.
- **Backend `Mystral-hub/yamoh-backend`**
  - branche `main`, commit `dcc1b793fe8bdd8d5207804657898c18f0e078ee`, dernier commit listé au 1 décembre 2026.
  - Swagger live et documents `docs/decisions-phase-par-phase.md`, `docs/endpoints/` consultés; sources GitHub inspectées en lecture seule.
  - pas de checkout backend local, de credentials de staging, ni d'accès à PostgreSQL.
- **Vérification live non destructive :** `GET /api/health` a retourné un JSON avec `status: ok` le 1 décembre 2026 à `18:36:46Z`; le code HTTP n'a pas été relevé. Le code health ne vérifie pas PostgreSQL; les autres endpoints n'ont pas été exercés en production.
- **Exécution vérifiée du frontend sur la branche d'audit :**
  - `npm test` : 14 tests passent.
  - `npm run build` : TypeScript et Vite passent.
  - `npm audit` : zéro vulnérabilité connue signalée pour le lockfile frontend à la date de l'audit.
- Aucun appel à un endpoint métier de production, aucune migration, aucun déploiement et aucune modification de secrets ou de données de production n'ont été effectués.

## 3. État fonctionnel confirmé

| Domaine | État observé | Conséquence |
|---|---|---|
| Authentification | Backend : signup, login, refresh, logout, `/auth/me`. Mots de passe hachés avec Argon2; refresh tokens stockés sous forme de hash et renouvelés. | Socle existant, mais configuration de production, récupération de compte, vérification email et test en environnement staging restent à traiter. |
| Utilisateurs et profil | Backend : `/users/me` GET/PATCH et `/profiles/me` GET/PATCH, avec garde bearer. Frontend : profil personnel connecté. | Le profil public d'un autre membre est encore présenté avec des données de démonstration; aucune route backend de lecture publique n'a été confirmée. |
| Découverte et préférences | Le document de décisions valide les filtres âge/sexe/localisation/intérêts et les exclusions sans score numérique. Les pages frontend restent locales; module backend `matching` vide. | Ni recherche réelle, ni préférence persistée, ni exclusions ne sont démontrées. |
| Connexions | Écrans visibles, pas d'endpoint backend confirmé; module `connections` vide dans la révision inspectée. | Envoi, acceptation, refus et annulation non persistés. |
| Messagerie | Les décisions MVP prévoient texte, images, réactions, historique paginé et WebSocket; module backend `messaging` vide. | Pas de conversation, d'historique, d'envoi ni de contrôle d'accès réels; aucun contrat WebSocket documenté. |
| Notifications | Les décisions backend définissent quatre types MVP; aucun module/endpoint confirmé. | Pas de notifications persistées ou marquées comme lues. Un document de contexte classe les notifications avancées en secondaire; harmoniser les deux références. |
| Sûreté et modération | Écrans de signalement/blocage visibles; module backend `moderation` vide. | Pas de blocage, de signalement ni de workflow de modération réel. |
| Administration | Pages frontend de démonstration; aucune API admin confirmée. Le backend possède bootstrap de compte et `RolesGuard`, mais aucun contrôleur admin dans Swagger. | Aucune action admin réellement opérante; la protection de navigation frontend n'est pas une autorisation serveur. |
| PostgreSQL | Prisma configuré; modèles observés : `User`, `RefreshSession`, `Profile`, `Location`; migrations présentes. | Pas de modèles constatés pour connexions, messages, notifications, préférences, photos, blocages ou signalements. Migrations non exécutées/vérifiées ici. |
| PWA | Manifest, icône et service worker existent. | Stratégie de cache à revoir avant d'exposer des données privées sur la même origine. |

## 4. Bloqueurs P0 — à résoudre avant d'ouvrir le MVP

### P0.1 — Aligner le périmètre MVP et les documents de référence

Le fichier backend `docs/decisions-phase-par-phase.md` présente comme approuvés : comptes/profils, préférences et intérêts, découverte, likes séparés des demandes, connexions, messagerie avec images et temps réel, notifications MVP (quatre événements), blocage et signalement. Il précise aussi que la vérification d'identité, les appels et plusieurs fonctions avancées sont hors MVP.

La référence de contexte fournie classe cependant les notifications avancées en secondaire; réconcilier ce point avec les quatre événements notifiés comme MVP. Confirmer également que ce document de décisions demeure la référence approuvée, puis planifier les fonctionnalités comme des exigences de release plutôt que comme des améliorations optionnelles. L'administration avancée n'est pas listée comme MVP, même si les écrans existent.

**Critère de sortie :** périmètre de release versionné, sans contradiction entre documents, avec états métier, permissions, règles de conservation et endpoints requis; chaque bouton visible du MVP mène à une opération réelle ou est retiré.

### P0.2 — Implémenter les fonctionnalités backend retenues et leur persistance

Pour chaque parcours MVP retenu :

- définir les contrats DTO/API, erreurs et permissions; publier un OpenAPI à jour;
- implémenter services, contrôleurs, règles métier et migrations Prisma nécessaires;
- appliquer l'autorisation sur chaque ressource (propriétaire, participant d'une conversation, rôles admin) côté serveur;
- gérer doublons, états concurrents, profils supprimés/incomplets, utilisateurs bloqués et transitions invalides;
- valider les entrées, tailles, limites et données personnelles;
- ajouter des tests unitaires et d'intégration s'appuyant sur une base de test réelle.

Les modules `matching`, `connections`, `messaging` et `moderation` de la révision inspectée sont des déclarations NestJS vides, pas des fonctionnalités. Les préférences, intérêts, likes, demandes, connexions, conversations, messages, notifications, blocages, signalements et photos prévus par les décisions ne sont pas présents dans le schéma Prisma observé.

**Critère de sortie :** parcours API testés de bout en bout sur un environnement jetable/staging, données vérifiées en PostgreSQL, et refus systématique des accès non autorisés.

### P0.3 — Verrouiller la configuration backend de production

Dans les sources inspectées, `JWT_SECRET` et `DATABASE_URL` sont facultatifs dans la validation de configuration. Le module JWT prévoit aussi une clé de développement par défaut. Ne pas démarrer en production si une valeur secrète de développement est utilisée ou si une variable obligatoire manque.

À faire :

- rendre les secrets et URLs requis en `NODE_ENV=production`, faire échouer le démarrage sans configuration valide;
- rendre atomique la rotation du refresh token : le code inspecté lit la session active, la révoque puis crée une nouvelle session en deux opérations; traiter le cas d'échec et la concurrence par transaction/mise à jour conditionnelle, puis tester le rejeu et les refresh simultanés;
- vérifier la révocation des refresh sessions, l'expiration des tokens et la stratégie après changement de mot de passe;
- contrôler les origines CORS de production : le bootstrap n'autorise qu'une valeur `FRONTEND_URL` avec credentials;
- vérifier HTTPS, en-têtes de sécurité, limitation de débit et protection contre les tentatives répétées; ces protections ne sont pas confirmées par le bootstrap et les dépendances inspectés;
- nettoyer le `.env.example` backend : il contient des identifiants d'exemple commentés qui ne doivent pas être confondus avec des credentials utilisables;
- vérifier qu'aucun secret ou token n'est journalisé.

**Critère de sortie :** test automatisé prouvant qu'un démarrage de production sans secret/base valides échoue sans exposer de valeur sensible.

### P0.4 — Finaliser le modèle de session et la vérification d'identité côté application

Le frontend conserve access token, refresh token et utilisateur dans `localStorage`, lisible par du JavaScript exécuté dans la page. Les gardes ajoutées sur `chore/production-readiness-audit` contrôlent uniquement la navigation; un utilisateur peut modifier ce stockage. Elles ne protègent aucune API.

À décider conjointement :

- évaluer un mécanisme de cookie `HttpOnly`, `Secure`, `SameSite` si le backend et les domaines le permettent, avec la protection CSRF adaptée;
- sinon documenter explicitement le risque `localStorage`, la mitigation XSS et les conséquences de compromission;
- réhydrater/valider la session au démarrage par `/auth/me` ou une stratégie équivalente, plutôt que de faire confiance au seul objet utilisateur local;
- maintenir les gardes backend pour tous les endpoints sensibles et tester les rôles/permissions au niveau de la ressource;
- intégrer en staging l'expiration, le refresh concurrent, la déconnexion, la révocation et les réponses 401/403.

**Important :** le contrôle admin frontend actuellement présent n'est qu'une amélioration UX; le rôle stocké côté client ne peut pas constituer une preuve d'autorisation.

### P0.5 — Définir les comptes, l'âge minimum et les obligations de protection des données

- confirmer les règles de vérification email, récupération/réinitialisation de mot de passe et traitement d'un compte compromis; ces parcours ne sont pas présents dans l'API observée;
- valider côté backend les limites d'âge et les champs d'inscription, sans se fier aux validations UI;
- définir export/suppression de compte, conservation et suppression des données, photos, messages, sessions et signalements;
- décider les obligations et textes applicables au Cameroun et aux pays ciblés avec un conseil juridique. Ce rapport ne vaut pas avis juridique ni preuve de conformité;
- ne pas afficher « email vérifié », « identité vérifiée », « connexion acceptée » ou autres états comme réels s'ils ne sont pas issus d'un système serveur vérifié.

**Critère de sortie :** règles et textes validés, parcours de consentement vérifiables et opérations de suppression testées sur des données de test.

### P0.6 — Implémenter le profil photo du MVP

Le document de décisions backend prévoit jusqu'à six photos par profil et cite Supabase Storage comme cible. Le schéma de profil ne contient pas de photo et aucune route d'upload n'est dans le Swagger. Les images des cartes actuelles sont des fichiers statiques de démonstration.

- choisir un stockage objet adapté et budgété (ou une solution existante);
- concevoir upload/suppression, tailles/formats, vérification du contenu, autorisations, URL et nettoyage;
- ne pas exposer les pièces d'identité ou images privées en accès public;
- tester suppression du compte et des fichiers liés.

### P0.7 — Valider la chaîne de livraison et les opérations de base de données

Le contexte projet indique une connexion Supabase PostgreSQL déjà testée et un déploiement Railway où `/api/health` a déjà fonctionné. Une lecture live récente a renvoyé `status: ok`; cela ne prouve ni disponibilité DB, ni exactitude de configuration de release. Aucun accès aux variables, journaux Railway ou PostgreSQL n'a été disponible pendant cet audit.

À confirmer avec le responsable de l'environnement :

- environnements dev/staging/prod séparés, secrets injectés hors Git, CORS et domaine frontend exacts;
- version Node, build/start commands, health/readiness checks et logs exploitables;
- stratégie de migration Prisma reproductible, sauvegarde automatique, durée de rétention et exercice de restauration;
- procédure de rollback applicatif et de migration compatible (pas de migration destructive sans plan);
- pool de connexions, limites Railway et comportement si la base est indisponible;
- exécution et résultat des migrations dans un staging avec données jetables avant prod.

**Critère de sortie :** répétition documentée d'un déploiement staging, d'une migration non destructive, d'une sauvegarde et d'une restauration.

## 5. Travaux frontend et intégration à réaliser

- Connecter les écrans du MVP aux endpoints réellement implémentés; créer des services uniquement après accord sur les contrats backend.
- Retirer les tableaux de démonstration et comportements factices; ne pas vider un champ ou afficher un succès si la mutation serveur n'a pas réussi.
- Persister identité, préférences et présentation d'onboarding, avec reprise après reconnexion, si ce parcours fait partie du MVP.
- Implémenter les vraies vues découverte, profil public, demandes de connexion, liste/historique de messages et notifications, ou les désactiver.
- Connecter les paramètres et la sécurité : aujourd'hui toggles et actions sont locaux; le bouton « mot de passe oublié » ne mène à aucun parcours; les actions compte/déconnexion ne sont pas connectées depuis ces écrans.
- Corriger les contenus génériques de production dans `index.html` et le manifest (titre « Mon application », descriptions et couleurs génériques).
- Configurer `VITE_API_BASE_URL` explicitement par environnement. La valeur de repli du client est `http://localhost:3000/api`; un déploiement sans variable correcte appellera le localhost du navigateur.
- Configurer le fallback SPA côté hébergeur pour que le rechargement direct de `/profile`, `/messages`, etc. renvoie `index.html`.
- Réexaminer `public/sw.js` : il met en cache tous les GET same-origin réussis et supprime à l'activation tous les caches d'origine sauf le sien. Exclure les réponses API/authentifiées et définir stratégie versioning/actualisation/hors-ligne qui n'expose pas de données privées.
- Actualiser Swagger : réponses et erreurs sont peu décrites; `UpdateLocationDto` apparaît vide malgré les champs documentés. Vérifier la réponse `PATCH /profiles/me`, qui retourne actuellement l'objet Prisma brut plutôt que la forme sans date de naissance du GET.
- Harmoniser les docs de codes d'erreur Users (mot de passe courant manquant/invalide vs incorrect) et la procédure de récupération de compte.
- Mettre à jour le README backend, qui décrit encore un squelette, et compléter les exemples d'intégration frontend pour chaque endpoint réellement livré.
- Fusionner les gardes frontend de `chore/production-readiness-audit` via revue/PR si elles sont acceptées; elles ne sont actuellement pas dans `main`.

## 6. Qualité, sécurité et tests de sortie

Les 14 tests frontend actuels couvrent quelques règles d'âge, le renouvellement API, le profil et les gardes de navigation. Ils ne constituent pas une couverture des parcours utilisateurs. Le build frontend passe et `npm audit` n'a signalé aucune vulnérabilité connue dans le lockfile frontend lors de cet audit.

Les tests e2e backend consultés remplacent Prisma et plusieurs services par des doubles; ils vérifient les contrôleurs/contrats simulés, pas la persistance réelle PostgreSQL.

Avant release :

1. Ajouter des tests backend intégration pour signup/login/refresh/logout, profil, validations et autorisations, utilisant une base PostgreSQL de test isolée.
2. Ajouter des parcours E2E Playwright sur staging ou sur un environnement jetable pour inscription, onboarding, connexion, profil, découverte, demandes, connexions, messagerie temps réel, blocage et signalement selon le périmètre MVP.
3. Tester 401, 403, token expiré/révoqué, refresh en concurrence, défaillance réseau/API, états vides et reprises.
4. Ajouter une pipeline CI : installation reproductible, lint/typecheck, tests, build frontend/backend, Prisma validate/migrate sur base temporaire.
5. Vérifier manuellement accessibilité clavier/focus/labels/erreurs/contrastes et responsive avant validation design.
6. Vérifier absence de secrets dans l'historique Git, les bundles, logs et sources; lancer l'audit de dépendances backend dans son dépôt et définir les mises à jour régulières.
7. Ajouter observabilité et alertes opérationnelles sans journaliser tokens, mots de passe, contenu privé ou données personnelles inutiles.

## 7. P1 — Recommandé avant l'ouverture publique

- Rate limiting et contrôles anti-abus sur signup/login, récupération de compte et signalements.
- Gestion de support/modération : triage des signalements, SLA, actions, audit des décisions et procédures d'escalade.
- Système réel d'email pour vérification/récupération si ces parcours sont retenus; ne pas simuler l'envoi.
- Pagination/filtres côté serveur, index DB et tests de charge adaptés au volume de lancement.
- Gestion de consentement, mentions de confidentialité et contacts opérationnels.
- Plan d'incident, contacts responsables, rotation de secrets et revue périodique des accès.

## 8. P2 — Décisions différables si hors MVP

- Réduction/nettoyage des dépendances déclarées mais non importées dans le code source observé (Axios, TanStack Query, Zustand, React Hook Form et Zod), après décision d'architecture.
- Optimisations de cache, performance et observabilité plus avancée selon trafic réel.

## 9. Proposition de séquencement pour l'équipe

1. **Mystral + produit :** confirmer que `docs/decisions-phase-par-phase.md` est le périmètre MVP actif, harmoniser les documents contradictoires et valider les contrats API proposés.
2. **Backend :** compléter endpoints/modèles/migrations/permissions prioritaires et corriger le démarrage production (secrets/configuration).
3. **Frontend + backend :** intégrer uniquement les endpoints confirmés, supprimer les maquettes du périmètre annoncé.
4. **QA :** tests DB, tests API, E2E et vérifications manuelles sur staging.
5. **Ops + propriétaire du service :** répétition migration, backup/restore, rollback, domaine, CORS, logs, alertes et smoke tests.
6. **Go/no-go :** revue des critères ci-dessus, résolution des P0, décision explicite de release. Aucun déploiement de production n'est inclus dans cet audit.

## 10. Questions à trancher par Mystral

1. `docs/decisions-phase-par-phase.md` est-il toujours la référence approuvée, notamment pour notifications MVP et messagerie temps réel/images ?
2. Le backend restera-t-il sur les domaines Railway actuels ? Quels sont les domaines staging/frontend et la politique CORS ?
3. Quelle stratégie de session est retenue : cookie HttpOnly avec CSRF ou tokens côté frontend avec risque accepté et mitigations ?
4. Supabase Storage et un service email sont-ils déjà configurés/budgétés ? Qui fournit le contrat d'upload signé ?
5. Quel environnement PostgreSQL de staging peut être utilisé pour les tests d'intégration et de migration ?
6. Qui valide textes de consentement, conservation/suppression des données et avis juridique ?

## 11. Conclusion

**État : non prêt pour la production.** Le socle Auth/Users/Profile est une base utile, mais il manque les fonctions métier persistées attendues d'une application de rencontres, la validation de la configuration de production, les tests contre une vraie base, et les garanties d'exploitation/sécurité.

La prochaine étape utile est de valider le périmètre MVP avec Mystral, puis de transformer les P0 en tickets backend/frontend avec critères d'acceptation et tests de sortie.

## Annexe — Sources principales consultées

### Backend `Mystral-hub/yamoh-backend` à `dcc1b793fe8bdd8d5207804657898c18f0e078ee`

- `src/main.ts`, `src/app.module.ts` — prefix API, validation globale, CORS et validation de configuration.
- `src/modules/auth/auth.module.ts`, `auth.service.ts`, `auth.controller.ts`, `internal-auth.guard.ts` — JWT, cycle des sessions, endpoints et garde bearer.
- `src/modules/profiles/profiles.controller.ts`, `profiles.service.ts`, `dto/update-profile.dto.ts` — opérations et validations du profil.
- `src/modules/matching/matching.module.ts`, `connections.module.ts`, `messaging.module.ts`, `moderation.module.ts` — modules sans contrôleurs/services métier dans cette révision.
- `docs/decisions-phase-par-phase.md`, `docs/endpoints/auth.md`, `profiles.md`, `users.md` — décisions approuvées et contrats publiés.
- `prisma/schema.prisma` — modèles persistés observés.
- `test/app.e2e-spec.ts` — tests e2e NestJS avec services et Prisma substitués par des doubles.

### Frontend `tcl14/yamoh-frontend`

- `src/app/routes.tsx`, `src/app/guards/RouteGuards.tsx` — routes et gardes présentes sur la branche d'audit.
- `src/services/api/endpoints.ts`, `src/services/api/apiClient.ts` — endpoints déclarés et client HTTP.
- `src/features/discovery/pages/DiscoveryPage.tsx`, `src/features/connections/pages/MessagesPage.tsx`, `src/features/onboarding/pages/PreferencesPage.tsx`, `src/features/settings/pages/SettingsPage.tsx` — exemples d'écrans avec état local/données illustratives.
- `public/sw.js`, `public/manifest.webmanifest`, `index.html` — cache PWA et métadonnées de l'application.
