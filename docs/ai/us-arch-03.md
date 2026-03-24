Parfait — voici ton fichier **prêt à copier/coller** dans :

```text
docs/ai/us-arch-03.md
```

---

````md
# 🧩 US-ARCH-03 — Mettre en place la CI/CD et la documentation API

---

# 📌 Contexte

**EPIC :** EPIC 1 — Fondations techniques & architecture  
**USER STORY :** US-ARCH-03  

**Acteur :** équipe projet  

**Objectif :**  
Automatiser build, tests et documentation afin de sécuriser les livraisons et répondre aux livrables attendus.

---

# ✅ Critères d’acceptation

- GIVEN un push sur une branche  
  WHEN la pipeline se lance  
  THEN elle exécute lint, tests et build  

- GIVEN l’API  
  WHEN elle est démarrée  
  THEN Swagger/OpenAPI est disponible via `/api-docs`  

- GIVEN un PR  
  WHEN les checks échouent  
  THEN le merge doit être bloqué  

---

# 🔧 Sous-tâches techniques

## 1. Pipeline GitHub Actions

- Job install  
- Job lint  
- Job test  
- Job build  

### Validation attendue
- pipeline verte sur la branche principale  
- échec si lint/test/build échoue  

---

## 2. Documentation OpenAPI

- Décrire endpoints :
  - auth
  - reports
  - containers
  - routes
  - notifications  

- Ajouter schémas JSON  
- Exposer `/api-docs`  

### Validation attendue
- documentation accessible localement  
- endpoints documentés cohérents avec API  

---

## 3. Politique de branches et PR template

- Convention `feature/SPEC-*`  
- Template PR :
  - description
  - checklist
  - tests  
- Blocage merge si pipeline KO  

### Validation attendue
- standard utilisé par l’équipe  
- PR homogènes  

---

# 🧠 Points de conception importants

- pipeline simple au début (pas de sur-ingénierie)
- séparation claire des jobs
- reproductibilité locale ↔ CI
- cohérence entre OpenAPI et code réel
- standardisation des PR dès le début du projet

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
US-ARCH-03 : Mettre en place la CI/CD et la documentation API

ACTEUR :
équipe projet

OBJECTIF :
Automatiser build, tests et documentation API.

CRITÈRES :
- pipeline exécutant lint, test, build
- Swagger disponible sur /api-docs
- PR bloquées si checks échouent

SOUS-TÂCHES :
1. Pipeline GitHub Actions
2. Documentation OpenAPI
3. Politique de branches et PR template

CONTRAINTES :
- GitHub Actions
- projet Node.js / Express / TypeScript
- pipeline simple et maintenable
- cohérence avec setup existant (scripts npm)

ATTENDU :
- structure pipeline
- fichiers YAML nécessaires
- dépendances OpenAPI recommandées
- ordre d’implémentation
- conventions PR
- risques et points d’attention
````

---

# ⚙️ 2. DevOps — Pipeline CI/CD

```text
@EcoTrack DevOps

Implémente la pipeline CI/CD pour EcoTrack.

SOUS-TÂCHE :
Pipeline GitHub Actions

OBJECTIF :
Automatiser lint, test et build.

À FAIRE :
- créer workflow GitHub Actions
- jobs :
  - install
  - lint
  - test
  - build
- exécuter sur push et pull_request

CONTRAINTES :
- Node.js + TypeScript
- utiliser scripts npm existants
- pipeline simple et rapide
- cache dépendances si pertinent

ATTENDU :
- fichier .github/workflows/ci.yml
- description des jobs
- commandes exécutées
- stratégie de cache
- validation pipeline
```

---

# 📚 3. Backend Builder — Documentation OpenAPI

```text
@EcoTrack Backend Builder

Implémente la documentation OpenAPI pour EcoTrack.

SOUS-TÂCHE :
Documentation OpenAPI

OBJECTIF :
Documenter l’API et exposer /api-docs.

À FAIRE :
- intégrer Swagger / OpenAPI (swagger-ui-express ou équivalent)
- documenter :
  - auth
  - reports
  - containers
  - routes
  - notifications
- définir schémas JSON
- exposer endpoint /api-docs

CONTRAINTES :
- cohérence avec routes existantes
- éviter duplication code / doc
- garder doc maintenable

ATTENDU :
- dépendances à installer
- fichiers de config
- exemple de doc endpoint
- code d’intégration Express
- vérification locale
```

---

# 🧾 4. DevOps — PR Template & conventions

```text
@EcoTrack DevOps

Implémente les standards de collaboration pour EcoTrack.

SOUS-TÂCHE :
Politique de branches et PR template

OBJECTIF :
Standardiser les contributions.

À FAIRE :
- convention branches :
  feature/SPEC-*
- créer PR template :
  - description
  - checklist
  - tests
- config pour bloquer merge si CI KO

CONTRAINTES :
- simple et clair
- adapté à projet étudiant / startup

ATTENDU :
- contenu .github/pull_request_template.md
- recommandations Git workflow
- bonnes pratiques équipe
```

---

# 🔍 5. Reviewer

```text
@EcoTrack Reviewer

Review cette implémentation CI/CD et documentation.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-03 : Mettre en place la CI/CD et la documentation API

VÉRIFIE :
- pipeline complète (lint/test/build)
- robustesse GitHub Actions
- cohérence scripts npm ↔ CI
- qualité documentation OpenAPI
- accessibilité /api-docs
- standardisation PR
- maintenabilité globale

ATTENDU :
- problèmes critiques
- améliorations
- simplifications possibles
- risques DevOps
```

---

# 🧠 Workflow recommandé

1. Planner → comprendre pipeline + doc
2. DevOps → pipeline GitHub Actions
3. Backend Builder → OpenAPI
4. DevOps → PR template & conventions
5. Reviewer → validation globale

---

# 📁 Astuce

Tu continues ton système :

```text
docs/ai/us-arch-01.md
docs/ai/us-arch-02.md
docs/ai/us-arch-03.md
```
