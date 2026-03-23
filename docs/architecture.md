# Architecture Backend — EcoTrack

> Version : 1.0 — Mars 2026
> Mettre à jour ce document à chaque ajout de module ou changement d'architecture.

---

## Vue d'ensemble

EcoTrack utilise une **architecture hexagonale légère** organisée par **modules métier**.
Chaque module regroupe ses propres couches (routes, controller, service, repository, validator, DTO) dans un dossier dédié sous `src/modules/`.

Le code partagé (erreurs, middlewares, types) vit dans `src/shared/`.

---

## Couches applicatives

| Couche | Rôle | Pattern de fichier | Exemple |
|---|---|---|---|
| **Routes** | Déclaration des endpoints HTTP, branchement des middlewares de validation et du controller | `{module}.routes.ts` | `reports.routes.ts` |
| **Controllers** | Extraction des inputs validés, appel au service, formatage de la réponse HTTP | `{module}.controller.ts` | `reports.controller.ts` |
| **Services** | Logique métier, orchestration, mapping DTO | `{module}.service.ts` | `reports.service.ts` |
| **Repositories** | Accès base de données (requêtes SQL via `pg`) | `{module}.repository.ts` | `reports.repository.ts` |
| **Validators** | Schémas Zod pour body, params et query | `{module}.validator.ts` | `reports.validator.ts` |
| **DTOs** | Types `Row` (DB, snake_case) + `Output` (API, camelCase) + fonction mapper | `{module}.dto.ts` | `reports.dto.ts` |

### Règles par couche

- **Routes** : ne contiennent aucune logique, uniquement du wiring Express.
- **Controllers** : restent fins — pas de logique métier, juste la glue HTTP.
- **Services** : contiennent toute la logique métier et les règles de gestion.
- **Repositories** : requêtes SQL pures, aucune logique métier.
- **Validators** : appliqués avant le controller via le middleware `validate()`.

---

## Flux d'une requête

```
HTTP Request
  → Route (Express Router)
    → validate() middleware (Zod schema)
      → Controller (extrait les inputs, appelle le service)
        → Service (logique métier)
          → Repository (requête SQL)
        ← Service mappe Row → Output DTO
      ← Controller encapsule dans ApiResponse<T>
    ← errorHandler intercepte les exceptions
  → HTTP Response (JSON)
```

### Format de réponse standard

**Succès :**
```json
{
  "status": "success",
  "data": { ... }
}
```

**Erreur :**
```json
{
  "status": "error",
  "message": "Description de l'erreur"
}
```

**Erreur de validation :**
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": {
    "field": ["message d'erreur"]
  }
}
```

**Réponse paginée :**
```json
{
  "status": "success",
  "data": {
    "items": [...],
    "total": 42,
    "page": 1,
    "limit": 20,
    "totalPages": 3
  }
}
```

---

## Gestion des erreurs

Les erreurs sont centralisées dans `src/shared/errors/` :

| Classe | Code HTTP | Usage |
|---|---|---|
| `AppError` | configurable | Classe de base pour toutes les erreurs opérationnelles |
| `ValidationError` | 400 | Payload invalide (champs Zod en erreur) |
| `UnauthorizedError` | 401 | Authentification manquante ou invalide |
| `ForbiddenError` | 403 | Droits insuffisants (RBAC) |
| `NotFoundError` | 404 | Ressource introuvable |

Le middleware `errorHandler` intercepte toutes les erreurs et retourne un JSON stable.
Les erreurs non opérationnelles (bugs) retournent un message générique `Internal server error` en production.

---

## Conventions de nommage

### Fichiers

| Élément | Convention | Exemple |
|---|---|---|
| Dossier module | kebab-case, nom du domaine | `modules/reports/` |
| Fichier couche | `{module}.{couche}.ts` | `reports.service.ts` |
| Tests unitaires | `tests/unit/{module}.service.test.ts` | `reports.service.test.ts` |
| Tests intégration | `tests/integration/{module}.test.ts` | `reports.test.ts` |

### Types et interfaces

| Élément | Convention | Exemple |
|---|---|---|
| Interface DB row | `{Model}Row` avec champs snake_case | `ReportRow` |
| Interface API output | `{Model}Output` avec champs camelCase | `ReportOutput` |
| Fonction mapper | `to{Model}Output()` | `toReportOutput()` |
| Schéma Zod | `create{Model}Schema`, `list{Model}QuerySchema` | `createReportSchema` |
| Type inféré Zod | `Create{Model}Input`, `List{Model}Query` | `CreateReportInput` |
| Erreur custom | `{Nom}Error extends AppError` | `NotFoundError` |

### Routes API

| Convention | Exemple |
|---|---|
| Préfixe versionné | `/api/v1/{module}` |
| Exception : health | `/health` (pas de préfixe) |
| CRUD standard | `POST /`, `GET /`, `GET /:id` |

---

## Arborescence

```
backend/
├── src/
│   ├── app.ts                          # Setup Express (middlewares, routes)
│   ├── server.ts                       # Point d'entrée (listen)
│   ├── config/
│   │   ├── index.ts                    # Validation env avec Zod
│   │   └── database.ts                 # Pool pg + health check DB
│   ├── modules/
│   │   ├── health/
│   │   │   ├── health.routes.ts
│   │   │   ├── health.controller.ts
│   │   │   └── health.service.ts
│   │   └── reports/
│   │       ├── reports.routes.ts
│   │       ├── reports.controller.ts
│   │       ├── reports.service.ts
│   │       ├── reports.repository.ts
│   │       ├── reports.validator.ts
│   │       └── reports.dto.ts
│   ├── routes/
│   │   └── index.ts                    # Agrégateur de toutes les routes
│   └── shared/
│       ├── errors/
│       │   ├── AppError.ts
│       │   └── index.ts                # NotFound, Validation, Unauthorized, Forbidden
│       ├── middlewares/
│       │   ├── errorHandler.ts
│       │   ├── notFoundHandler.ts
│       │   ├── requestLogger.ts
│       │   └── validate.ts
│       └── types/
│           └── index.ts                # ApiResponse, PaginatedResponse
├── tests/
│   ├── unit/
│   │   ├── health.service.test.ts
│   │   └── reports.service.test.ts
│   └── integration/
│       ├── health.test.ts
│       └── reports.test.ts
├── package.json
├── tsconfig.json
├── eslint.config.js
├── jest.config.js
├── .prettierrc
├── .env.example
├── .gitignore
└── .husky/
    └── pre-commit
```

---

## Dépendances techniques

### Runtime

| Dépendance | Rôle | Version |
|---|---|---|
| **express** | Framework HTTP | ^5.2 |
| **pg** | Client PostgreSQL natif | ^8.20 |
| **zod** | Validation de schémas | ^4.3 |
| **helmet** | Headers de sécurité HTTP | ^8.1 |
| **cors** | Gestion Cross-Origin | ^2.8 |
| **morgan** | Logging des requêtes HTTP | ^1.10 |
| **dotenv** | Chargement des variables d'environnement | ^17.3 |

### Développement

| Dépendance | Rôle | Version |
|---|---|---|
| **typescript** | Typage statique | ^5.9 |
| **tsx** | Dev server avec hot-reload | ^4.21 |
| **jest** + **ts-jest** | Framework de tests | ^30 / ^29 |
| **supertest** | Tests HTTP d'intégration | ^7.2 |
| **eslint** + **@typescript-eslint** | Linting | ^10 / ^8 |
| **prettier** | Formatage du code | ^3.8 |
| **husky** + **lint-staged** | Git hooks pré-commit | ^9 / ^16 |

### Dépendances futures (prévues)

| Dépendance | Rôle | Statut |
|---|---|---|
| **Redis** | Cache, sessions, rate limiting | Optionnel |
| **Stockage images** | Upload photos signalements | À définir (S3, local, Cloudinary) |
| **FCM** | Notifications push mobile | Prévu |
| **Nodemailer / SendGrid** | Notifications email | Prévu |
| **bcrypt / argon2** | Hash mots de passe | Prévu (module auth) |
| **jsonwebtoken** | Authentification JWT | Prévu (module auth) |

---

## Modules métier

### Implémentés

| Module | Description | Routes |
|---|---|---|
| **health** | Vérification santé de l'API et de la base de données | `GET /health` |
| **reports** | Signalements citoyens (conteneur plein) et agents (anomalie) | `POST /api/v1/reports`, `GET /api/v1/reports`, `GET /api/v1/reports/:id` |

### Prévus

| Module | Description |
|---|---|
| **auth** | Inscription, connexion, JWT, refresh tokens |
| **users** | Gestion des profils utilisateurs |
| **containers** | CRUD des conteneurs de déchets |
| **collections** | Opérations de collecte terrain |
| **notifications** | Envoi push (FCM) et email |

---

## Configuration

Les variables d'environnement sont validées au démarrage via un schéma Zod (`src/config/index.ts`).
Si une variable obligatoire est manquante ou invalide, le serveur refuse de démarrer.

| Variable | Type | Défaut | Description |
|---|---|---|---|
| `NODE_ENV` | `development` \| `production` \| `test` | `development` | Environnement d'exécution |
| `PORT` | number | `3000` | Port d'écoute du serveur |
| `DATABASE_URL` | string (URL) | — | Chaîne de connexion PostgreSQL |
| `CORS_ORIGIN` | string | `http://localhost:5173` | Origine autorisée pour CORS |

---

## Tests

- **Tests unitaires** (`tests/unit/`) : testent les services en isolation avec mocks des repositories.
- **Tests d'intégration** (`tests/integration/`) : testent les routes HTTP complètes via supertest avec mocks de la couche DB.

Commandes :
```bash
npm test              # Exécuter tous les tests
npm run test:watch    # Mode watch
```
