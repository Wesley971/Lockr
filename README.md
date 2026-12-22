# Lockr

Coffre-fort numérique full-stack en TypeScript : chaque utilisateur stocke, classe et partage ses documents personnels dans des groupes. Projet d'équipe (3 développeurs) réalisé pendant la formation CDA (titre professionnel niveau 6).

![Tableau de bord de Lockr : documents, groupes et activité](docs/screenshots/dashboard.jpg)

## L'application

- Comptes avec authentification JWT (access token court + refresh token en cookie HttpOnly).
- Documents (PDF, DOCX, images, MP3, MP4) : upload avec validation, aperçu, téléchargement en streaming, renommage, types personnalisés.
- Groupes publics ou privés avec rôles (créateur, modérateur, membre) et partage de documents avec date d'expiration.
- Notifications, journal d'activité et tableau de bord avec statistiques.

| Mes documents | Groupes |
| --- | --- |
| ![Liste des documents avec filtres et types](docs/screenshots/documents.jpg) | ![Groupes avec membres et rôles](docs/screenshots/groupes.jpg) |

## Ma contribution

- Authentification avec refresh token et intercepteur Axios qui évite les rafraîchissements en double.
- Module de journal d'activité paginé et filtrable côté API.
- Déploiement Docker sur AWS (EC2 + RDS).
- Organisation en tickets YouTrack (Epic, Story, Task), une branche par ticket, revues de code.

## Stack

**Front** : React 19, TypeScript, Vite, Tailwind CSS v4, DaisyUI, Zustand, TanStack Query, React Hook Form.
**Back** : NestJS 11, Prisma 7, MySQL / MariaDB, JWT, bcrypt, Multer.
**Infra** : Docker Compose, Nginx, AWS.

## Lancer en local

Prérequis : Node.js 22.12+ et Docker (pour MySQL).

```bash
cp .env.example .env
docker compose up -d mysql      # MySQL sur localhost:3307, attendre l'état « healthy » (docker compose ps)
cp .env.example back/.env       # puis adapter les deux lignes ci-dessous
```

Dans `back/.env`, l'API tourne hors de Docker, donc deux valeurs changent :

```bash
DATABASE_URL=mysql://lockr_user:change_me_in_prod@localhost:3307/lockdata?allowPublicKeyRetrieval=true
FRONTEND_URL=http://localhost:5173
```

```bash
cd back
npm install
npx prisma generate
node --env-file=.env node_modules/prisma/build/index.js migrate deploy
npm run start:dev               # API sur http://localhost:3000
```

Dans un second terminal, depuis la racine :

```bash
cd front
echo "VITE_API_URL=http://localhost:3000" > .env
npm install
npm run dev                     # http://localhost:5173
```

Ou tout d'un coup avec Docker (front, API, MySQL, phpMyAdmin) :

```bash
cp .env.example .env
docker compose up --build       # front sur http://localhost, API sur http://localhost:3000
```

---

Wesley Abdoul, développeur full stack TypeScript · [LinkedIn](https://www.linkedin.com/in/wesley-abdoul/) · [Portfolio](https://wesley971.github.io/Portfolio/)

© 2026 Wesley Abdoul et les co-auteurs du projet. Tous droits réservés. Code visible à titre de démonstration, réutilisation interdite sans l'accord écrit des auteurs.
