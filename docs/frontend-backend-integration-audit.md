# YAMOH — Contrat d'intégration Frontend / Backend

> Document de travail basé sur le contrat backend fourni, le Swagger public et
> les documents/source du dépôt backend. Toute route marquée **PROPOSITION**
> est inexistante dans le Swagger observé et ne doit pas être appelée par le
> frontend avant validation et implémentation backend.

## 1. Sources de vérité et état de vérification

Ordre appliqué :

1. Swagger public courant : `https://yamoh-backend-production.up.railway.app/api/docs`
   (schéma JSON lu le 1 décembre 2026 à
   `https://yamoh-backend-production.up.railway.app/api/docs-json`).
2. Documentation publiée dans `Mystral-hub/yamoh-backend`, branche `main`,
   commit `dcc1b793fe8bdd8d5207804657898c18f0e078ee`, notamment
   `docs/decisions-phase-par-phase.md` et `docs/endpoints/`.
3. Implémentation de ce commit, consultée en lecture seule.
4. Les types Frontend ne constituent pas une preuve de contrat.

`GET /api/health` a retourné un JSON avec `status: "ok"` lors d'une vérification
ponctuelle le 1 décembre 2026 (code HTTP non relevé). Le code de health ne vérifie toutefois pas
PostgreSQL. Aucun endpoint nécessitant un compte, aucune mutation, aucune
migration et aucun flux privé n'ont été testés sur l'API de production.

## 2. Endpoints confirmés par Swagger

Toutes les routes ci-dessous sont présentes dans le Swagger courant et dans
l'implémentation observée. Sauf le health check, elles n'ont pas été exercées
sur l'API déployée pendant cet audit.

| Méthode et route | Auth | Contrat publié | Statut d'intégration Frontend |
|---|---|---|---|
| `GET /api/health` | Non | Réponse `status`, `service`, `timestamp` | Vérification live ponctuelle réussie; health liveness uniquement. |
| `POST /api/auth/signup` | Non | `email`, `password`, `firstName`, `lastName`, `dateOfBirth` (`YYYY-MM-DD`), `sex` (`FEMALE`/`MALE`); `201`; réponse `{user, session}` | Intégré au formulaire d'inscription et testé par mock frontend; pas de test live. Backend impose 21 ans. |
| `POST /api/auth/login` | Non | `email`, `password`; `200`; même réponse de session | Intégré et testé par mock frontend; pas de test live. |
| `POST /api/auth/refresh` | Non | `{refreshToken}`; `200`; rotation de session | Intégré dans le client API; tests mockés. |
| `POST /api/auth/logout` | Non | `{refreshToken}`; `204` | Intégré dans le service auth; tests mockés. |
| `GET /api/auth/me` | Bearer access token | Utilisateur courant et rôle (`user`/`admin`) | Route backend confirmée, mais pas utilisée pour réhydrater/valider la session au démarrage frontend. |
| `GET /api/users/me` | Bearer access token | Compte courant (`id`, `email`, `role`, dates) | Route backend confirmée; écran Paramètres non connecté. |
| `PATCH /api/users/me` | Bearer access token | Changer email ou mot de passe; `currentPassword` requis | Route backend confirmée; formulaire Paramètres non connecté. |
| `GET /api/profiles/me` | Bearer access token | Profil propre, âge calculé, localisation; date de naissance non incluse selon docs | Intégré à la page Profil et testé par mock frontend; pas de test live. |
| `PATCH /api/profiles/me` | Bearer access token | Champs documentés : prénom, nom, sexe, bio, pays/région/ville | Intégré; frontend recharge ensuite `GET /profiles/me`. Le contrat de réponse et le schéma Swagger ont des écarts listés plus bas. |

### Contrat de session observé

- Backend NestJS gère lui-même l'authentification; aucune intégration Supabase
  Auth n'a été confirmée dans la révision inspectée.
- Mot de passe haché par Argon2; JWT access annoncé à 15 minutes; refresh token
  opaque à 30 jours, hashé en base et renouvelé par rotation.
- L'API retourne `user: {id, email, role}` et `session: {accessToken,
  refreshToken, expiresAt}` sur signup/login/refresh.
- Le Frontend stocke actuellement utilisateur et deux tokens dans
  `localStorage`. C'est l'implémentation présente, pas une décision de sécurité
  validée.

## 3. Écarts entre Swagger, documentation et implémentation

À résoudre ou faire confirmer par Mystral avant de figer les types Frontend :

1. Le Swagger courant ne décrit pas les schémas de réponses JSON (descriptions
   vides pour plusieurs réponses), ni les structures d'erreur communes.
2. `UpdateLocationDto` apparaît comme objet vide dans le Swagger courant, alors
   que la documentation publiée et les validateurs backend définissent pays,
   région et ville.
3. Le Swagger ne documente pas les formats/contraintes de tous les champs de
   requête autant que les DTO et `docs/endpoints/`.
4. La documentation `/profiles/me` promet un profil sans date de naissance.
   `GET /profiles/me` construit explicitement cette forme, mais l'implémentation
   de `PATCH /profiles/me` retourne directement l'objet Prisma mis à jour avec
   ses champs scalaires. Il faut sérialiser la mutation comme le GET (ou faire
   confirmer explicitement le contrat) afin de ne pas exposer `dateOfBirth` et
   `userId` dans la réponse.
5. La documentation Users et le code doivent préciser sans ambiguïté les codes
   `400` (champ/password manquant ou requête invalide) et `401` (mot de passe
   actuel erroné); la documentation actuelle emploie une formulation
   contradictoire.
6. La rotation refresh lit, révoque puis crée une session en opérations
   séparées dans l'implémentation observée. Elle devrait être atomique et
   testée sous concurrence/rejeu.
7. Le document backend de référence indique que les opérations critiques
   doivent utiliser des transactions Prisma; l'acceptation d'une demande doit
   créer connexion et conversation initiale atomiquement.

Le format d'erreur commun (`message`, code stable, erreurs de validation, etc.)
doit être décidé par le Backend et ajouté au Swagger avant que le Frontend ne
code des traitements spécifiques.

## 4. Cartographie des interfaces existantes

| Interface/fonction | Dépendance backend requise | État observé |
|---|---|---|
| Inscription/connexion/déconnexion | Endpoints Auth confirmés ci-dessus | Connecté au client API; tests frontend mockés. |
| Réhydratation utilisateur | `GET /api/auth/me` confirmé | À connecter au démarrage; frontend se fie actuellement au stockage local. |
| Profil personnel | `GET/PATCH /api/profiles/me` confirmés | Connecté. |
| Compte/email/mot de passe | `GET/PATCH /api/users/me` confirmés | Écrans Paramètres non connectés; suppression de compte décidée mais route absente du Swagger. |
| Préférences et onboarding | Contrat/modèle API absent | État local; aucun intérêt/préférence persisté dans le schéma observé. |
| Profil public | Route de lecture par identifiant absente | `/profile/:id` affiche un profil local de démonstration; ne pas inventer d'appel API. |
| Photos | Stockage/route d'upload absents du Swagger | Images statiques; Supabase Storage figure comme choix cible dans le contexte, sans upload backend confirmé. |
| Découverte | Endpoint et filtres absents du Swagger | Profils et filtres locaux; aucun résultat backend. |
| Likes/demandes/connexions | Endpoints absents du Swagger | Boutons et données locaux; pas de persistance. |
| Conversations/messages | HTTP et WebSocket absents du Swagger | Données locales; l'envoi du formulaire ne persiste pas. |
| Notifications | Endpoints absents du Swagger | UI présente, état local. Les décisions backend valident quatre événements MVP. |
| Blocage/signalement | Endpoints absents du Swagger | UI présente, aucune action backend. |
| Vérification d'identité | Hors MVP dans les décisions publiées | L'écran frontend contient des états/statuts simulés; les retirer ou les rendre explicitement indisponibles. |
| Administration | Aucune route admin dans Swagger | Pages de démonstration. Un guard NestJS et un bootstrap admin existent, mais aucun contrôleur admin n'a été confirmé. |

Le fichier frontend `src/services/api/endpoints.ts` contient aussi des chemins
`/discovery`, `/matching` et `/connections`. Ils ne sont pas dans le Swagger
courant et ne doivent pas être interprétés comme des routes valides; les appels
correspondants ne doivent pas être ajoutés avant confirmation backend.

## 5. Besoins API absents — propositions à valider

Les éléments ci-dessous traduisent les décisions publiées en besoins
d'intégration. **Ce ne sont pas des routes implémentées ni des contrats
approuvés.** Les noms, méthodes, payloads, réponses et erreurs sont des
propositions pour discussion avec le responsable Backend. Ne pas les ajouter
aux appels Frontend avant leur présence dans Swagger et leur vérification dans
le code.

### 5.1 Préférences / onboarding

- **Besoin :** récupérer et enregistrer préférences de recherche, intérêts et
  intentions, puis reprendre l'onboarding après reconnexion.
- **Routes candidates :** `GET/PATCH /api/profiles/me/preferences`.
- **Payload candidat :** sexe recherché, âge minimum/maximum, pays/région/ville,
  identifiants des centres d'intérêt et intentions relationnelles.
- **Réponse candidate :** préférences persistées avec identifiant/date de mise
  à jour; `400` validation, `401` session invalide.
- **Permissions/règles :** le compte ne lit/modifie que ses préférences;
  limites cohérentes avec l'âge minimum 21 ans.

### 5.2 Profil public, photos et découverte

- **Profil public — route candidate :** `GET /api/profiles/{profileId}`.
  Réponse candidate : prénom, âge calculé, sexe, bio, ville publique, photos,
  centres d'intérêt; jamais la date de naissance complète, email ou données
  internes. `404` profil non visible/inexistant; `401` selon décision sur la
  découverte authentifiée.
- **Découverte — route candidate :** `GET /api/matching/discovery` avec
  `page`, `limit` et filtres décidés (âge, sexe recherché, pays/région/ville,
  intérêts). Réponse collection conforme aux décisions backend :
  `{data: [...], meta: {page, limit, total, totalPages}}`.
- **Filtres obligatoires des décisions :** utilisateurs bloqués, demandes
  existantes, connexions, profils vus/masqués; aucun score numérique de
  compatibilité.
- **Photos — flux candidat :** route backend autorisée créant une intention
  d'upload à courte durée, upload via URL signée Supabase Storage puis
  confirmation backend/association au profil. Le backend doit décider l'API
  exacte. Maximum 6 photos, une principale, formats JPEG/PNG/WebP/HEIC/HEIF;
  limites techniques finales à valider. Ne jamais exposer de clé Supabase
  privilégiée dans le bundle React.
- **Réponse/erreurs à spécifier :** objet photo avec identifiant, statut,
  URL d'affichage adaptée, ordre/principal; limites, format invalide,
  dépassement de quota, upload expiré et suppression.

### 5.3 Likes, demandes et connexions

- **Like — route candidate :** création et consultation des likes; ressource
  séparée d'une demande de connexion conformément aux décisions.
- **Demande — route candidate :** création avec destinataire, consultation des
  demandes reçues/envoyées paginées, acceptation, refus et annulation.
- **États approuvés :** `PENDING`, `ACCEPTED`, `REJECTED`, `CANCELLED`.
- **Réponses candidates :** identifiant, expéditeur/destinataire, état et dates;
  acceptation retourne l'identifiant de connexion et la conversation initiale.
- **Erreurs candidates :** `400` auto-demande/transition invalide, `401`,
  `403`, `404`, `409` doublon ou état déjà modifié, `429`.
- **Règles/permissions :** seul le destinataire accepte/refuse; seul
  l'expéditeur annule; bloquer les doublons, auto-demandes et interactions
  entre personnes bloquées. Acceptation + connexion + conversation doivent
  être atomiques. Mystral doit choisir et documenter les routes/méthodes
  exactes.

### 5.4 Messagerie

- **Routes HTTP candidates :** liste des conversations; messages d'une
  conversation paginés (`page`, `limit`); envoi d'un message texte ou référence
  d'image; réaction simple.
- **Réponse candidate :** conversation/membre autorisé, messages paginés avec
  identifiant, auteur, contenu, horodatage et état utile au frontend.
- **Permissions :** participants uniquement, conversation possible seulement
  après connexion acceptée; blocage/retrait de connexion doit empêcher toute
  nouvelle écriture selon les décisions.
- **Limite décidée :** image de conversation 5 MB maximum. L'upload doit passer
  par le flux de stockage approuvé, pas par une clé secrète frontend.
- **Temps réel :** les décisions annoncent WebSocket. Swagger REST ne précise
  ni transport, ni URL/namespace, ni authentification de handshake, ni noms
  d'événements, ni reprise/reconnexion; ces éléments doivent être fournis par
  le Backend avant intégration.
- **Erreurs à spécifier :** `401`, `403` conversation inaccessible, `404`,
  `413` image trop volumineuse (ou code retenu par Backend), `422` contenu
  invalide, `429`, `503`.

### 5.5 Notifications, blocage et signalement

- **Notifications — routes candidates :** liste paginée et non lues, puis
  marquage comme lue. Événements MVP décidés : nouveau like, demande reçue,
  demande acceptée, nouveau message. Réponse collection selon l'enveloppe
  paginée standard. Les décisions sur notifications avancées et le document de
  contexte doivent être harmonisés.
- **Blocage — routes candidates :** créer et lister les blocages. La suppression
  d'un blocage/unblock n'est pas définie par les décisions; ne pas l'implémenter
  sans validation.
- **Signalement — route candidate :** cible/motif/description optionnelle;
  lors d'un signalement depuis une conversation, capture immuable côté backend
  des dix derniers messages visibles, motif obligatoire, accès administratif
  contrôlé et trace d'audit. Le client ne doit pas pouvoir soumettre ou
  falsifier cette capture.
- **Motifs décidés :** harcèlement, fraude, sollicitation sexuelle, menace,
  faux profil, contenu inapproprié, autre.
- **Erreurs/permissions :** cas de blocage/auto-blocage, cible absente,
  doublon, accès au dossier et limitation de débit à spécifier dans Swagger.

### 5.6 Compte et récupération

- `PATCH /api/users/me` permet selon les docs publiées email et mot de passe
  avec `currentPassword`; brancher un formulaire réel, valider le code
  d'erreur et invalider les sessions si le Backend le décide.
- Suppression de compte avec confirmation du mot de passe actuel figure dans
  les décisions, mais aucun endpoint de suppression n'est dans le Swagger.
  Route, délai, période de grâce, données/messages/photos à supprimer ou
  anonymiser et réponse restent à décider.
- Récupération et réinitialisation de mot de passe / vérification email ne
  figurent pas dans les routes Swagger observées. Confirmer leur place dans le
  lancement; ne pas laisser le bouton « Mot de passe oublié » sans action.

## 6. Contrat d'erreur et états UI attendus

Les décisions backend listent les codes communs `400`, `401`, `403`, `409`,
`422`, `429` et `503`, mais le Swagger actuel n'en expose pas les schémas
complets et les routes ne sont pas toutes implémentées.

Pour chaque nouvel endpoint, le Backend doit confirmer :

- format JSON stable d'erreur et code applicatif éventuel;
- distinction validation, session expirée, permission insuffisante, conflit,
  limite de débit et indisponibilité;
- quels messages peuvent être affichés à l'utilisateur sans exposer de données;
- réponse vide/listes vides, chargement, retry sûr et annulation;
- idempotence des mutations et comportement sur double clic/rejeu.

## 7. Règles d'intégration frontend

1. Utiliser uniquement les routes présentes dans le Swagger courant et
   confirmées dans l'implémentation.
2. Une proposition de ce document n'autorise pas un appel API réel.
3. Ne jamais accéder directement à Prisma/PostgreSQL depuis React.
4. Ne jamais inclure `DATABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` ou autre secret
   dans les variables `VITE_*` ou le bundle frontend.
5. Ne déclarer une fonctionnalité intégrée qu'après test sur environnement de
   test/staging, documentation de payload/réponse/erreurs et test automatisé.
6. Après toute évolution backend, mettre à jour Swagger, docs endpoint,
   exemples frontend et ce tableau dans la même livraison.

## 8. Prochaine action de coordination

Demander à Mystral de confirmer les écarts de la section 3 et de choisir
l'ordre d'implémentation des propositions 5.1–5.6. Une fois les contrats
publiés et implémentés, le Frontend pourra connecter les écrans sans inventer
de routes ni contourner les permissions serveur.
