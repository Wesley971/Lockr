<div align="center">

# 🔐 Lockr

**Coffre-fort numérique full-stack TypeScript**

![Portfolio](https://img.shields.io/badge/Portfolio-CDA%20Niveau%206-5BE6F0?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

</div>

---

## Présentation

**Lockr** est une application web full-stack de gestion sécurisée de documents personnels. Elle permet à chaque utilisateur de stocker, organiser et partager ses fichiers au sein de groupes, avec un système d'authentification robuste basé sur JWT dual-token.

Ce projet a été développé dans le cadre du **CDA (Concepteur Développeur d'Applications) — Titre Professionnel Niveau 6** en tant que projet portfolio démontrant la maîtrise d'un cycle de développement complet : conception, implémentation, containerisation et déploiement.

---

## Fonctionnalités principales

- **Authentification sécurisée** — Inscription, connexion, refresh automatique du token, déconnexion ; access token court (5 min) + refresh token (7 j) en cookie HttpOnly
- **Gestion de documents** — Upload de fichiers avec validation client (extension + taille max 20 Mo) ; formats supportés : PDF, DOC, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG, JPEG, WEBP, GIF, SVG, MP3, WAV, AAC, M4A, MP4, MOV, ZIP, RAR ; visualisation, téléchargement en streaming, renommage, suppression
- **Types de documents personnalisés** — Création de catégories de classement propres à chaque utilisateur
- **Groupes** — Création de groupes publics ou privés, gestion des membres avec rôles (créateur, modérateur, membre), partage de documents avec date d'expiration optionnelle
- **Notifications** — Système de notifications en temps réel déclenché par les actions du groupe (ajout de membre, partage de document…)
- **Journal d'activité** — Historique paginé des actions effectuées par l'utilisateur
- **Profil utilisateur** — Modification des informations personnelles, upload d'une photo de profil, initiales dynamiques comme avatar par défaut
- **Recherche d'utilisateurs** — Debounce 300 ms côté frontend, filtre `LIKE` Prisma sur email, prénom et nom côté backend ; membres déjà présents exclus du résultat
- **Dashboard** — Vue synthétique avec statistiques, activité récente et documents récents

---

## Stack technique

### Frontend
| Technologie | Version | Rôle |
|---|---|---|
| React | 19 | UI déclarative |
| TypeScript | 5.9 | Typage statique |
| Vite | 7 | Bundler et serveur de dev |
| Tailwind CSS | v4 | Styling utilitaire via plugin Vite |
| DaisyUI | 5 | Composants UI accessibles |
| Zustand | 5 | Gestion d'état global (auth, toasts) |
| TanStack Query | 5 | Fetching, cache et synchronisation serveur |
| React Router | 7 | Routage SPA |
| React Hook Form | 7 | Gestion des formulaires |
| Axios | 1.13 | Client HTTP |
| Recharts | 3 | Graphiques du dashboard |
| Lucide React | 0.577 | Icônes |

### Backend
| Technologie | Version | Rôle |
|---|---|---|
| NestJS | 11 | Framework applicatif Node.js |
| TypeScript | 5.7 | Typage statique |
| Prisma ORM | 7 | Accès base de données et migrations |
| MySQL | 8 | Base de données relationnelle |
| `@nestjs/jwt` | 11 | Génération et validation des JWT |
| `@nestjs/event-emitter` | 3 | Communication inter-modules (notifications) |
| Multer | — | Upload de fichiers multipart |
| bcrypt | 6 | Hachage des mots de passe |
| cookie-parser | 1.4 | Lecture du refresh token HttpOnly |
| class-validator / class-transformer | — | Validation et transformation des DTOs |

### Infrastructure
| Technologie | Rôle |
|---|---|
| Docker + Docker Compose | Orchestration des services |
| Nginx (Alpine) | Serveur statique frontend + routage SPA |
| phpMyAdmin | Interface d'administration MySQL (optionnel) |

---

## Architecture du projet

```
Lockr/
├── .env.example                  # Variables d'environnement à dupliquer en .env
├── docker-compose.yml            # Orchestration des 4 services
│
├── front/                        # Application React
│   ├── Dockerfile                # Build multi-stage (Node → Nginx)
│   ├── nginx.conf                # Config SPA (try_files → index.html)
│   ├── vite.config.ts
│   └── src/
│       ├── api/                  # Fonctions Axios (auth, documents, groups…)
│       ├── components/           # Composants par domaine (auth, dashboard, groups…)
│       ├── hooks/                # Hooks métier (useAuth, useDocuments, useGroups…)
│       ├── pages/                # Pages routées (Dashboard, Documents, Groups…)
│       ├── stores/               # Zustand (useAuthStore, useToastStore)
│       ├── types/                # Interfaces TypeScript (IDocument, IGroup, IUser…)
│       └── index.css             # Design system Aurora (@theme Tailwind v4)
│
└── back/                         # API NestJS
    ├── Dockerfile                # Build multi-stage (Node builder → Node runtime)
    ├── prisma/
    │   ├── schema.prisma         # Schéma de données (9 modèles, 6 enums)
    │   └── migrations/           # Migrations versionnées
    └── src/
        ├── auth/                 # Signup, signin, refresh, logout + guards JWT
        ├── user/                 # CRUD utilisateur + upload photo
        ├── documents/            # CRUD documents + upload/streaming fichiers
        ├── groups/               # Groupes, membres, documents partagés
        ├── notifications/        # Notifications utilisateur
        ├── activity-log/         # Journal d'activité paginé
        └── main.ts               # Bootstrap NestJS (CORS, cookie-parser, pipes)
```

---

## Installation et lancement

### Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) ≥ 4.x avec Docker Compose v2
- (lancement local uniquement) Node.js ≥ 22 et npm ≥ 10

---

### Variables d'environnement

Copiez le fichier `.env.example` à la racine en `.env` et renseignez chaque valeur :

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `MYSQL_ROOT_PASSWORD` | Mot de passe root MySQL |
| `MYSQL_DATABASE` | Nom de la base de données |
| `MYSQL_USER` | Utilisateur MySQL applicatif |
| `MYSQL_PASSWORD` | Mot de passe de cet utilisateur |
| `DATABASE_URL` | URL de connexion Prisma (`mysql://user:pass@mysql:3306/db`) |
| `PORT` | Port d'écoute du backend (défaut : `3000`) |
| `JWT_SECRET` | Secret global JWT (rétrocompatibilité) |
| `ACCESSSECRET` | Secret de signature des access tokens |
| `ACCESSEXPIRE` | Durée de vie des access tokens (ex. `5m`) |
| `REFRESHSECRET` | Secret de signature des refresh tokens |
| `REFRESHEXPIRE` | Durée de vie des refresh tokens (ex. `7d`) |
| `JWTALGORITHM` | Algorithme JWT (ex. `HS512`) |
| `FRONTEND_URL` | URL du frontend pour la politique CORS (ex. `http://localhost`) |
| `PMA_HOST` | Hôte MySQL pour phpMyAdmin (ex. `mysql`) |

---

### Lancement avec Docker (recommandé)

```bash
# Construire les images et démarrer tous les services en arrière-plan
docker compose up --build -d

# Suivre les logs en temps réel
docker compose logs -f

# Arrêter les services
docker compose down

# Arrêter et supprimer les volumes (base de données et fichiers uploadés)
docker compose down -v
```

L'application est accessible sur **http://localhost** une fois que le healthcheck du backend est passé.

> Le service backend exécute automatiquement `prisma migrate deploy` au démarrage, avant de lancer l'API.

---

### Lancement en local (développement)

**1. Backend**

```bash
cd back

# Installer les dépendances
npm install

# Générer le client Prisma
npx prisma generate

# Appliquer les migrations (MySQL doit être accessible)
npx prisma migrate deploy

# Démarrer en mode watch
npm run start:dev
```

**2. Frontend**

```bash
cd front

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le frontend est accessible sur **http://localhost:5173** et proxifie les requêtes vers le backend sur le port `3000`.

---

## Choix techniques notables

### JWT dual-token (access + refresh HttpOnly)
L'access token est un Bearer token de courte durée (5 min) transmis dans les headers. Le refresh token (7 j) est stocké en cookie HttpOnly pour le protéger des attaques XSS. Le frontend gère le renouvellement silencieux via un intercepteur Axios qui, en cas de `401`, appelle `GET /auth/refresh` puis rejoue la requête initiale.

### Zustand avec hydratation gardée
L'état d'authentification est initialisé une seule fois au montage via un hook `useAuthInit` qui appelle le endpoint de refresh. Un flag booléen `isHydrated` expose l'état de chargement aux composants pour éviter tout flash de contenu non-authentifié.

### Prisma Migrations
Le schéma de données est entièrement versionné via `prisma migrate`. En production (Docker), la commande `prisma migrate deploy` applique uniquement les migrations en attente sans régénérer le schéma, ce qui garantit la reproductibilité des déploiements.

### Design system Aurora (Tailwind v4 `@theme`)
La charte graphique est définie en une seule source de vérité dans `index.css` via le bloc `@theme` de Tailwind v4. Elle expose une palette de surfaces sombres (`--color-surface-*`), la couleur signature aurora (`#5BE6F0`) et les polices `Space Grotesk` (titres), `Manrope` (corps de texte) et `JetBrains Mono` (code).

### Communication inter-modules via EventEmitter
Plutôt que d'injecter directement le service `NotificationsService` dans `GroupsService`, les modules émettent des événements typés (`EventEmitter2`). Cela préserve la cohésion des modules et évite les dépendances circulaires.

### Recherche utilisateurs avec debounce
La recherche de membres à ajouter dans un groupe est debounce côté client (300 ms) et filtre avec un `LIKE` Prisma sur `email`, `firstName` et `lastName`. Les utilisateurs déjà membres du groupe sont exclus du résultat côté backend.

### Séparation `document-utils.ts` / `document-utils.tsx`
Les utilitaires de documents sont scindés en deux fichiers : `document-utils.ts` contient les fonctions pures sans JSX (`getFileTypeClasses`, `getFileTypeLabel`, `getFileIconClasses`, `getDocTypeClasses`, `formatSize`) ; `document-utils.tsx` expose uniquement le composant `FileTypeIcon`. Les imports dans les consommateurs pointent vers le fichier approprié selon ce qu'ils utilisent.

### Modales custom (overlay `fixed inset-0`)
Les modales documents (upload, renommage, suppression) ont été migrées de `<dialog>` DaisyUI vers un overlay React contrôlé (`fixed inset-0 z-50 backdrop-blur-sm bg-black/50`). L'état d'ouverture est géré par trois booléens dans `useDocumentActions`, éliminant tout appel impératif à `getElementById` / `showModal()`.

---

## Auteur

**Wesley Abdoul** — Développeur Full Stack TypeScript

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Wesley%20Abdoul-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/votre-profil)
[![GitHub](https://img.shields.io/badge/GitHub-wesleyabdoul-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/votre-profil)

---

<div align="center">
  <sub>Projet portfolio — CDA Niveau 6 · 2025</sub>
</div>
