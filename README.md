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

Prérequis : Node.js 22+ et une base MySQL 8.

```bash
cp .env.example .env            # puis renseigner les valeurs

cd back
npm install
npx prisma migrate deploy
npm run start:dev               # API sur http://localhost:3000

cd ../front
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

Wesley Abdoul, développeur full stack TypeScript · [LinkedIn](https://www.linkedin.com/in/wesley-abdoul-ab2b36313) · [Portfolio](https://wesley971.github.io/Portfolio/)

© 2026 Wesley Abdoul et les co-auteurs du projet. Tous droits réservés. Code visible à titre de démonstration, réutilisation interdite sans l'accord écrit des auteurs.
