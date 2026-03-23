# 🧩 US-ARCH-01 — Initialiser l’architecture backend EcoTrack

---

# 📌 Contexte

**EPIC :** EPIC 1 — Fondations techniques & architecture  
**USER STORY :** US-ARCH-01  

**Acteur :** équipe de développement  

**Objectif :**  
Disposer d’une architecture backend claire et modulaire afin d’accélérer le développement et limiter la dette technique.

---

# ✅ Critères d’acceptation

- GIVEN un dépôt backend vide  
  WHEN le projet est initialisé  
  THEN l’architecture doit contenir :
  - routes
  - controllers
  - services
  - repositories
  - middlewares
  - validators
  - models
  - jobs
  - docs
  - tests  

- GIVEN une nouvelle feature  
  WHEN un développeur l’implémente  
  THEN elle doit suivre la convention dossier/fichier définie  

- GIVEN l’API  
  WHEN elle démarre  
  THEN un endpoint `/health` doit répondre 200  

---

# 🔧 Sous-tâches techniques

## 1. Initialisation du projet Express + TypeScript

- Initialiser Node.js + Express + TypeScript  
- Configurer ESLint, Prettier, Husky, lint-staged  
- Ajouter `.env.example`  
- Ajouter scripts :
  - dev
  - build
  - test
  - lint  
- Ajouter endpoint `/health`  

---

## 2. Structuration hexagonale légère

- Créer couches :
  - routes
  - controllers
  - services
  - repositories  
- Définir convention DTO input/output  
- Gestion centralisée des erreurs  
- Une route exemple traverse toutes les couches  

---

## 3. Documentation d’architecture v1

- Décrire modules métier principaux  
- Documenter conventions de nommage  
- Décrire dépendances :
  - PostgreSQL
  - Redis (optionnel)
  - stockage images
  - FCM
  - email  

---

# 🤖 PROMPTS POUR LES AGENTS

---

# 🧠 1. Planner

```text
@EcoTrack Planner

Analyse cette user story EcoTrack et propose un plan d’implémentation complet.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-01 : Initialiser l’architecture backend EcoTrack

OBJECTIF :
Créer une architecture backend modulaire, scalable et maintenable.

CRITÈRES :
- architecture complète (routes, controllers, services, etc.)
- endpoint /health
- conventions respectées

SOUS-TÂCHES :
1. Initialisation projet
2. Structuration hexagonale
3. Documentation

ATTENDU :
- structure de dossiers
- fichiers initiaux
- dépendances npm
- ordre d’implémentation
- conventions
- risques
- tests
```

# ⚙️ 2. Backend Builder — Setup projet
@EcoTrack Backend Builder

```text
Implémente la sous-tâche suivante.

SOUS-TÂCHE :
Initialisation du projet Express + TypeScript

À FAIRE :
- Node.js + Express + TypeScript
- ESLint + Prettier + Husky
- scripts npm
- .env.example
- endpoint /health

ATTENDU :
- arborescence
- package.json
- tsconfig.json
- config lint
- code /health
- commandes à exécuter
```

# 🧱 3. Backend Builder — Architecture
@EcoTrack Backend Builder

```text
Implémente la structuration backend.

SOUS-TÂCHE :
Structuration hexagonale légère

À FAIRE :
- routes / controllers / services / repositories
- DTO input/output
- gestion erreurs
- exemple complet de flow

ATTENDU :
- arborescence claire
- exemple de route complète
- conventions de code
```

# 📚 4. Planner — Documentation
@EcoTrack Planner

```text
Prépare la documentation d’architecture.

SOUS-TÂCHE :
Documentation d’architecture v1

ATTENDU :
- structure README
- description des couches
- conventions de nommage
- dépendances techniques
```

# 🚀 5. DevOps
@EcoTrack DevOps

```text
Aide-moi à finaliser le setup dev.

FOCUS :
- scripts npm
- Husky
- lint-staged
- .env
- préparation CI

ATTENDU :
- scripts recommandés
- hooks git
- bonnes pratiques équipe
```

# 🔍 6. Reviewer
@EcoTrack Reviewer

```text
Review cette implémentation.

VÉRIFIE :
- architecture propre
- séparation des couches
- endpoint /health OK
- qualité TypeScript
- maintenabilité
- préparation pour futures features

ATTENDU :
- problèmes critiques
- améliorations
- dette technique
```

