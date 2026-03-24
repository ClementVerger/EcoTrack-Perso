# 🧩 US-AUTH-01 — Authentifier un utilisateur avec JWT

---

# 📌 Contexte

**EPIC :** EPIC 2 — Authentification & sécurité  
**USER STORY :** US-AUTH-01

**Acteur :** utilisateur EcoTrack

**Objectif :**  
Permettre à un utilisateur de se connecter avec email/mot de passe afin d’accéder à ses fonctionnalités selon son rôle.

---

# ✅ Critères d’acceptation

- GIVEN un compte actif  
  WHEN je fournis un email et un mot de passe valides  
  THEN je reçois un access token JWT et un refresh token

- GIVEN un mot de passe invalide  
  WHEN je tente de me connecter  
  THEN une erreur 401 est retournée

- GIVEN 5 tentatives échouées  
  WHEN la limite est atteinte  
  THEN le compte ou l’IP est temporairement bloqué

---

# 🔧 Sous-tâches techniques

## 1. API POST /api/auth/login

**Description précise :** authentification standard.

### Payload
```json
{
  "email": "user@ecotrack.fr",
  "password": "********"
}
````

### À faire

* vérifier hash bcrypt
* générer JWT signé + refresh token
* retourner :

```json
{
  "access_token": "...",
  "refresh_token": "...",
  "expires_in": 3600,
  "user": {
    "id": "uuid",
    "role": "citizen"
  }
}
```

### Validation attendue

* login fonctionnel pour les 4 rôles

---

## 2. API POST /api/auth/refresh

### À faire

* vérifier refresh token stocké et valide
* émettre un nouvel access token
* faire la rotation du refresh token

### Validation attendue

* ancien refresh token invalidé après rotation

---

## 3. Blocage anti-bruteforce

### À faire

* compter les tentatives par IP + email
* utiliser une fenêtre glissante
* appliquer un lock temporaire

### Validation attendue

* retour 429 ou 423 après seuil

---

# 🧠 Points de conception importants

* séparer clairement login, refresh et protections anti-abus
* ne jamais révéler si l’email existe ou non dans les erreurs
* stocker les refresh tokens de manière sûre
* prévoir la compatibilité future avec MFA
* préparer l’intégration avec RBAC via `role` dans le token ou dans le contexte user
* centraliser les erreurs d’authentification
* tracer les événements sensibles sans exposer d’informations sensibles

---

# ⚠️ Questions d’architecture à trancher

* refresh token stocké en base, en table dédiée, ou via stratégie hashée
* durée de vie access token / refresh token
* code de réponse pour lock temporaire : `429` ou `423`
* stratégie exacte de blocage : par IP, par email, ou combinaison des deux
* gestion des comptes désactivés ou inactifs
* payload minimal vs enrichi dans la réponse login

---

# 🤖 PROMPTS POUR LES AGENTS

---

# 🧠 1. Planner

```text
@EcoTrack Planner

Analyse cette user story EcoTrack et propose un plan d’implémentation complet.

EPIC :
EPIC 2 — Authentification & sécurité

USER STORY :
US-AUTH-01 : Authentifier un utilisateur avec JWT

ACTEUR :
utilisateur EcoTrack

OBJECTIF :
Permettre la connexion avec email/mot de passe afin d’accéder aux fonctionnalités selon le rôle.

CRITÈRES D’ACCEPTATION :
- compte actif + credentials valides => access token JWT + refresh token
- mot de passe invalide => erreur 401
- 5 tentatives échouées => blocage temporaire

SOUS-TÂCHES :
1. API POST /api/auth/login
2. API POST /api/auth/refresh
3. Blocage anti-bruteforce

CONTRAINTES :
- Node.js / Express / TypeScript
- JWT + refresh token
- bcrypt pour vérification mot de passe
- compatibilité future MFA
- cohérence avec RBAC
- erreurs stables et sécurisées
- logs d’audit sans fuite sensible

ATTENDU :
- fichiers impactés
- ordre d’implémentation
- services et middlewares nécessaires
- stratégie refresh token
- stratégie anti-bruteforce
- risques sécurité
- tests à écrire
```

---

# 🧱 2. Backend Builder — Login

```text
@EcoTrack Backend Builder

Implémente cette sous-tâche EcoTrack.

EPIC :
EPIC 2 — Authentification & sécurité

USER STORY :
US-AUTH-01 : Authentifier un utilisateur avec JWT

SOUS-TÂCHE CIBLE :
API POST /api/auth/login

OBJECTIF :
Implémenter l’authentification standard par email/mot de passe.

PAYLOAD :
{
  "email": "user@ecotrack.fr",
  "password": "********"
}

À FAIRE :
- valider le payload
- rechercher l’utilisateur
- vérifier que le compte est actif
- vérifier le hash bcrypt
- générer un JWT signé
- générer un refresh token
- retourner :
  {
    "access_token": "...",
    "refresh_token": "...",
    "expires_in": 3600,
    "user": {
      "id": "uuid",
      "role": "citizen"
    }
  }

CONTRAINTES :
- ne pas révéler si email ou mot de passe est incorrect
- respecter architecture route/controller/service/repository
- centraliser les erreurs
- préparer compatibilité avec MFA plus tard
- ajouter logs d’audit adaptés
- ajouter tests unitaires et intégration

ATTENDU :
- fichiers créés/modifiés
- code de route/controller/service
- validation
- stratégie token
- codes HTTP
- tests
- vérifications manuelles
```

---

# 🔄 3. Backend Builder — Refresh token

```text
@EcoTrack Backend Builder

Implémente cette sous-tâche EcoTrack.

EPIC :
EPIC 2 — Authentification & sécurité

USER STORY :
US-AUTH-01 : Authentifier un utilisateur avec JWT

SOUS-TÂCHE CIBLE :
API POST /api/auth/refresh

OBJECTIF :
Permettre l’émission d’un nouvel access token à partir d’un refresh token valide.

À FAIRE :
- valider le payload ou le mode de transmission du refresh token
- vérifier que le refresh token est stocké et valide
- vérifier qu’il n’est pas expiré ou révoqué
- émettre un nouvel access token
- faire la rotation du refresh token
- invalider l’ancien refresh token après rotation

CONTRAINTES :
- stratégie sécurisée de stockage des refresh tokens
- éviter le rejeu
- cohérence avec login
- gestion d’erreur stable
- ajouter tests de rotation et rejet ancien token

ATTENDU :
- fichiers créés/modifiés
- logique de refresh
- stratégie de rotation
- erreurs gérées
- tests unitaires et intégration
- vérifications manuelles
```

---

# 🛡️ 4. Backend Builder — Anti-bruteforce

```text
@EcoTrack Backend Builder

Implémente cette sous-tâche EcoTrack.

EPIC :
EPIC 2 — Authentification & sécurité

USER STORY :
US-AUTH-01 : Authentifier un utilisateur avec JWT

SOUS-TÂCHE CIBLE :
Blocage anti-bruteforce

OBJECTIF :
Limiter les tentatives de connexion abusives.

À FAIRE :
- compter les tentatives échouées par IP + email
- utiliser une fenêtre glissante
- appliquer un lock temporaire après 5 échecs
- retourner 429 ou 423 selon la stratégie retenue
- journaliser les blocages

CONTRAINTES :
- protection efficace mais simple
- éviter les contournements évidents
- ne pas bloquer abusivement les utilisateurs légitimes
- cohérence avec futures politiques rate limiting globales

ATTENDU :
- middleware ou service recommandé
- stratégie de stockage du compteur
- logique de lock
- durée du lock proposée
- tests de dépassement de seuil
- vérifications manuelles
```

---

# 🚀 5. DevOps / sécurité runtime

```text
@EcoTrack DevOps

Aide-moi à sécuriser le runtime pour cette user story EcoTrack.

EPIC :
EPIC 2 — Authentification & sécurité

USER STORY :
US-AUTH-01 : Authentifier un utilisateur avec JWT

FOCUS :
- variables d’environnement JWT
- secrets de signature
- durée de vie des tokens
- stockage refresh token
- préparation CI et environnements

ATTENDU :
- variables .env recommandées
- bonnes pratiques de rotation de secrets
- recommandations pour dev / test / prod
- points de vigilance sécurité
```

---

# 🔍 6. Reviewer

```text
@EcoTrack Reviewer

Review cette implémentation d’authentification JWT.

EPIC :
EPIC 2 — Authentification & sécurité

USER STORY :
US-AUTH-01 : Authentifier un utilisateur avec JWT

VÉRIFIE :
- conformité aux critères d’acceptation
- sécurité login
- sécurité refresh token
- absence de fuite d’information
- robustesse anti-bruteforce
- cohérence architecture
- qualité des codes d’erreur
- tests manquants
- compatibilité future avec RBAC et MFA

ATTENDU :
- problèmes critiques
- risques sécurité
- améliorations recommandées
- simplifications possibles
- tests manquants
```

---
