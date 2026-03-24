# EcoTrack Backend

API REST pour la gestion des déchets et des opérations terrain.

---

## 🚦 Statut CI

![CI](https://github.com/<OWNER>/<REPO>/actions/workflows/ci.yml/badge.svg)

## 📚 Documentation API

La documentation Swagger est accessible sur :

- http://localhost:3000/api-docs (en local)

## 🔒 Protection de branche

Activez la règle GitHub :

- Settings > Branches > Add rule > Require status checks to pass before merging
- Sélectionnez "CI" comme check obligatoire
- 1 review obligatoire avant merge sur main

## 🛠️ Synchronisation doc/code

- Pour vérifier la présence des routes principales dans la doc OpenAPI :

```sh
npm run check:openapi
```

Ajoutez ce script dans package.json :

```json
"check:openapi": "node ./scripts/check-openapi-sync.js"
```

---

## Prérequis

- **Node.js** 20+
- **PostgreSQL** 15+
- **npm** 10+

---

## Installation

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement et l'adapter
cp .env.example .env
# → Modifier DATABASE_URL avec vos identifiants PostgreSQL

# Lancer en développement (hot-reload)
npm run dev
```

---

## Scripts disponibles

| Script       | Commande             | Description                                    |
| ------------ | -------------------- | ---------------------------------------------- |
| `dev`        | `npm run dev`        | Serveur de développement avec hot-reload (tsx) |
| `build`      | `npm run build`      | Compilation TypeScript → `dist/`               |
| `start`      | `npm start`          | Lancement du build compilé                     |
| `test`       | `npm test`           | Exécution des tests (Jest)                     |
| `test:watch` | `npm run test:watch` | Tests en mode watch                            |
| `lint`       | `npm run lint`       | Vérification ESLint                            |
| `lint:fix`   | `npm run lint:fix`   | Correction automatique ESLint                  |
| `format`     | `npm run format`     | Formatage Prettier                             |

---

## Variables d'environnement

| Variable       | Type                                    | Défaut                  | Obligatoire | Description                    |
| -------------- | --------------------------------------- | ----------------------- | ----------- | ------------------------------ |
| `NODE_ENV`     | `development` \| `production` \| `test` | `development`           | Non         | Environnement d'exécution      |
| `PORT`         | number                                  | `3000`                  | Non         | Port d'écoute                  |
| `DATABASE_URL` | string (URL)                            | —                       | **Oui**     | Chaîne de connexion PostgreSQL |
| `CORS_ORIGIN`  | string                                  | `http://localhost:5173` | Non         | Origine CORS autorisée         |

Toutes les variables sont validées au démarrage via un schéma Zod. Le serveur refuse de démarrer si `DATABASE_URL` est manquante ou invalide.

---

## Architecture

Le backend suit une **architecture hexagonale légère** organisée par modules métier.

```
src/
├── app.ts              # Setup Express
├── server.ts           # Point d'entrée
├── config/             # Configuration et base de données
├── modules/            # Modules métier (health, reports, ...)
│   └── {module}/
│       ├── {module}.routes.ts
│       ├── {module}.controller.ts
│       ├── {module}.service.ts
│       ├── {module}.repository.ts
│       ├── {module}.validator.ts
│       └── {module}.dto.ts
├── routes/             # Agrégateur de routes
└── shared/             # Code partagé (erreurs, middlewares, types)
```

Flux d'une requête : **Route → Validation (Zod) → Controller → Service → Repository → DB**

📖 Documentation détaillée : [docs/architecture.md](../docs/architecture.md)

---

## Tests

```bash
npm test              # Tous les tests
npm run test:watch    # Mode watch
```

| Type        | Dossier              | Approche                                          |
| ----------- | -------------------- | ------------------------------------------------- |
| Unitaires   | `tests/unit/`        | Services testés en isolation (mocks repositories) |
| Intégration | `tests/integration/` | Routes HTTP testées via supertest (mocks DB)      |

---

## Conventions

- Nommage fichiers : `{module}.{couche}.ts` (ex : `reports.service.ts`)
- DB rows : `{Model}Row` (snake_case) → API outputs : `{Model}Output` (camelCase)
- Validation : schémas Zod appliqués avant le controller
- Réponses : format `ApiResponse<T>` avec `status: 'success' | 'error'`
- Routes API : préfixe `/api/v1/{module}`

📖 Conventions détaillées : [docs/architecture.md](../docs/architecture.md#conventions-de-nommage)
