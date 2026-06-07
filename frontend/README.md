# Bibliothèque ENSAM — Frontend

Interface web de gestion de la bibliothèque. Direction artistique **« Editorial-Tech »** :
typographie serif (Fraunces) + sans (Inter), palette papier chaud, accent terracotta,
thème clair/sombre, micro-animations.

## Stack

- **React 18** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (design tokens via `@theme`, dark mode par classe)
- **React Router** · **TanStack Query** · **Axios** (refresh JWT automatique)
- **Recharts** (visualisations) · **Framer Motion** (animations) · **lucide-react** (icônes)

## Démarrage

```bash
# 1. Backend (depuis la racine du projet) : Postgres + Spring Boot
docker compose up -d
./mvnw spring-boot:run        # http://localhost:8080

# 2. Frontend (depuis ce dossier)
npm install
npm run dev                   # http://localhost:5173
```

Compte de démonstration : **admin@bibliotheque.ma** / **password**

## Scripts

| Commande            | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Serveur de développement (HMR)       |
| `npm run build`     | Typecheck + build de production      |
| `npm run preview`   | Aperçu du build de production        |
| `npm run typecheck` | Vérification TypeScript seule        |

## Configuration

L'URL du backend est lue depuis `.env` :

```
VITE_API_URL=http://localhost:8080
```

Le backend autorise déjà le CORS pour `http://localhost:5173`.

## Architecture

```
src/
├── components/
│   ├── brand/       Logo & monogramme
│   ├── dashboard/   Tuiles de stats, panneaux analytiques
│   ├── layout/      AppShell, Sidebar, Topbar, navigation
│   └── ui/          Primitives (Button, Input, Card, Badge…)
├── features/
│   ├── auth/        Contexte d'auth + appels API
│   ├── dashboard/   Hooks de données (TanStack Query)
│   └── theme/       Contexte de thème clair/sombre
├── hooks/           useCountUp…
├── lib/             Client API (axios + refresh), utils, queryClient
├── pages/           Login, Dashboard, placeholders, 404
├── routes/          ProtectedRoute
└── types/           Types alignés sur les DTO du backend
```

## État

✅ Fondations · design system · auth JWT (avec refresh) · tableau de bord (données réelles)
🚧 À venir : Livres, Catégories, Emprunts, Utilisateurs, Exports
