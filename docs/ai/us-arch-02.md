# 🧩 US-ARCH-02 — Concevoir le modèle de données OLTP initial

---

# 📌 Contexte

**EPIC :** EPIC 1 — Fondations techniques & architecture  
**USER STORY :** US-ARCH-02

**Acteur :** architecte logiciel

**Objectif :**  
Concevoir un schéma de données initial cohérent afin de supporter les utilisateurs, conteneurs, mesures, tournées, signalements, notifications et la gamification.

---

# ✅ Critères d’acceptation

- GIVEN le besoin métier EcoTrack  
  WHEN le modèle logique est produit  
  THEN il couvre au minimum :
  - users
  - roles
  - zones
  - containers
  - sensor_measures
  - reports
  - routes
  - route_steps
  - collections
  - notifications
  - badges
  - user_points

- GIVEN PostgreSQL/PostGIS  
  WHEN les migrations sont générées  
  THEN elles s’exécutent sans erreur

- GIVEN les contraintes de performance  
  WHEN les index sont appliqués  
  THEN les requêtes cœur doivent être optimisables sous les cibles du CDC

---

# 🔧 Sous-tâches techniques

## 1. DDL Sequelize / migrations initiales

- Générer les tables principales :
  - `users`
  - `roles` ou enum rôle
  - `zones`
  - `containers`
  - `sensor_measures`
  - `reports`
  - `routes`
  - `route_steps`
  - `collections`
  - `notifications`
  - `user_points`
  - `badges`
  - `user_badges`

### Validation attendue
- migrations idempotentes sur base vide
- schéma cohérent avec les besoins métier
- relations principales présentes

---

## 2. Contraintes et index

- FK sur zone/container/user/route
- Index sur :
  - `containers(zone_id, status)`
  - `sensor_measures(container_id, measured_at DESC)`
  - `reports(type, status, created_at DESC)`
- Index géospatial PostGIS sur la position conteneur si utilisée

### Validation attendue
- aucune table critique sans PK
- FK cohérentes
- index métier présents
- requêtes cœur préparées pour les futurs endpoints

---

## 3. Seed de référence

- 4 rôles :
  - citizen
  - agent
  - manager
  - admin
- 3 zones
- 10 conteneurs
- 4 comptes de démonstration

### Validation attendue
- environnement de démo initialisable facilement
- données minimales exploitables pour auth, reports, routes, dashboard

---

# 🧠 Points de conception importants

## Domaines métier à couvrir

- **Utilisateurs et rôles**
  - authentification
  - RBAC
  - profil

- **Zones et conteneurs**
  - rattachement à une zone
  - géolocalisation éventuelle
  - état courant
  - type de déchet

- **Mesures IoT**
  - historisation
  - lecture du dernier niveau
  - support dashboard

- **Signalements**
  - table `reports` commune citizen / agent
  - type de report
  - statut
  - photo
  - géolocalisation
  - priorité

- **Tournées**
  - route
  - étapes
  - validations de collecte

- **Notifications**
  - type
  - canal
  - destinataire
  - statut d’envoi / lecture

- **Gamification**
  - badges
  - points
  - historique des crédits

---

# ⚠️ Questions d’architecture à trancher

- `roles` en table dédiée ou enum SQL / enum applicatif
- géolocalisation via colonnes `latitude` / `longitude` ou type PostGIS
- `reports` commun citizen + agent ou séparation en plusieurs tables
- statut des tournées et des reports sous forme d’enum ou table de référence
- stockage des notifications en mode historique complet ou minimal
- stratégie d’idempotence pour certains événements métier futurs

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
US-ARCH-02 : Concevoir le modèle de données OLTP initial

ACTEUR :
architecte logiciel

OBJECTIF :
Concevoir un schéma de données initial cohérent pour supporter utilisateurs, conteneurs, mesures IoT, tournées, signalements, notifications et gamification.

CRITÈRES D’ACCEPTATION :
- le modèle couvre au minimum users, roles, zones, containers, sensor_measures, reports, routes, route_steps, collections, notifications, badges, user_points
- les migrations PostgreSQL/PostGIS s’exécutent sans erreur
- les contraintes et index permettent d’optimiser les requêtes cœur

SOUS-TÂCHES :
1. DDL Sequelize / migrations initiales
2. Contraintes et index
3. Seed de référence

CONTRAINTES :
- Stack cible : Node.js, Express, TypeScript, PostgreSQL/PostGIS
- Le modèle doit préparer les futures US auth, reports, tournées, dashboard, notifications et gamification
- Préférer une structure simple, maintenable et industrialisable
- Éviter les abstractions inutiles
- Tenir compte des performances et de la cohérence métier

ATTENDU :
- modèle logique recommandé
- liste des tables et champs principaux
- relations et cardinalités
- enums / statuts recommandés
- stratégie d’indexation
- ordre d’implémentation des migrations
- risques de conception
- tests DB minimaux à prévoir
```

---

# 🧱 2. Backend Builder — Modèle de données / migrations

```text
@EcoTrack Backend Builder

Implémente cette sous-tâche EcoTrack.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-02 : Concevoir le modèle de données OLTP initial

SOUS-TÂCHE CIBLE :
DDL Sequelize / migrations initiales

OBJECTIF :
Créer le schéma initial de la base EcoTrack.

À FAIRE :
- définir les tables principales :
  users, roles ou enum rôle, zones, containers, sensor_measures, reports, routes, route_steps, collections, notifications, user_points, badges, user_badges
- proposer les colonnes principales
- définir PK, FK, timestamps
- prévoir les champs utiles pour les futures features auth, reports, routes, dashboard et gamification
- respecter les conventions du projet existant si elles sont déjà présentes

CONTRAINTES :
- architecture simple et maintenable
- schéma cohérent avec PostgreSQL
- compatible avec futures migrations
- privilégier une table reports commune pour citizen_full et agent_anomaly si cohérent
- préparer l’utilisation future de PostGIS si nécessaire

ATTENDU :
- liste des fichiers de migration / model à créer
- contenu proposé pour chaque table principale
- ordre recommandé des migrations
- points de vigilance sur nullabilité, FK et enums
- tests minimum de migration
```

---

# 📈 3. Backend Builder — Contraintes et index

```text
@EcoTrack Backend Builder

Implémente cette sous-tâche EcoTrack.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-02 : Concevoir le modèle de données OLTP initial

SOUS-TÂCHE CIBLE :
Contraintes et index

OBJECTIF :
Garantir cohérence métier et performance du modèle de données.

À FAIRE :
- ajouter les PK / FK nécessaires
- proposer les contraintes métier importantes
- ajouter les index sur :
  - containers(zone_id, status)
  - sensor_measures(container_id, measured_at DESC)
  - reports(type, status, created_at DESC)
- proposer index complémentaires si utiles
- prévoir l’index géospatial PostGIS si l’usage cartographique est retenu

CONTRAINTES :
- ne pas sur-indexer inutilement
- privilégier les requêtes futures les plus probables
- garantir l’intégrité référentielle
- tenir compte des volumes à venir sur sensor_measures et reports

ATTENDU :
- contraintes SQL ou ORM recommandées
- index recommandés
- justification rapide de chaque index
- points d’attention sur performance et maintenance
```

---

# 🌱 4. Backend Builder — Seed de référence

```text
@EcoTrack Backend Builder

Implémente cette sous-tâche EcoTrack.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-02 : Concevoir le modèle de données OLTP initial

SOUS-TÂCHE CIBLE :
Seed de référence

OBJECTIF :
Créer un jeu de données minimal de démonstration pour EcoTrack.

À FAIRE :
- 4 rôles : citizen, agent, manager, admin
- 3 zones
- 10 conteneurs
- 4 comptes de démonstration
- données cohérentes avec les futures US auth, reports, dashboard et tournées

CONTRAINTES :
- données réalistes
- mots de passe de démo clairement identifiés
- cohérence entre users, zones et conteneurs
- éviter les seeds trop volumineux

ATTENDU :
- structure du seed
- ordre d’insertion
- dépendances entre données
- validations manuelles à faire après exécution
```

---

# 🚀 5. DevOps / DB setup

```text
@EcoTrack DevOps

Aide-moi à sécuriser le setup base de données pour cette user story EcoTrack.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-02 : Concevoir le modèle de données OLTP initial

FOCUS :
- PostgreSQL / PostGIS
- exécution des migrations
- exécution des seeds
- configuration .env
- scripts npm utiles pour DB

ATTENDU :
- variables d’environnement recommandées
- scripts package.json pour migration / seed
- bonnes pratiques d’exécution locale
- préparation CI pour migrations
- points de vigilance équipe
```

---

# 🔍 6. Reviewer

```text
@EcoTrack Reviewer

Review cette conception et/ou implémentation de modèle de données.

EPIC :
EPIC 1 — Fondations techniques & architecture

USER STORY :
US-ARCH-02 : Concevoir le modèle de données OLTP initial

VÉRIFIE :
- cohérence globale du schéma
- compatibilité avec auth, reports, tournées, notifications, dashboard et gamification
- qualité des PK / FK
- cohérence des nullabilités
- qualité des indexes
- risques de dette technique
- risques de performance
- points de conception à corriger avant les futures US

ATTENDU :
- problèmes critiques
- incohérences métier
- améliorations recommandées
- simplifications possibles
- tables ou champs manquants
```

---

# 🧠 Workflow recommandé

1. Planner → valider le modèle logique global
2. Backend Builder → sous-tâche migrations initiales
3. Backend Builder → sous-tâche contraintes et index
4. Backend Builder → sous-tâche seed de référence
5. DevOps → fiabiliser exécution locale / CI
6. Reviewer → audit final du schéma

---