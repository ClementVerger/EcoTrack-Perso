# Tests d'intégration auth

- Pour tester l'authentification, assurez-vous que la base est migrée et qu'un utilisateur actif existe.
- Les tests couvrent :
  - Succès login (access_token, refresh_token)
  - Erreur credentials
  - Erreur email inconnu
  - Payload invalide

## Lancer les tests

    npm run test:ci

## Dépannage

- Si erreur `Cannot find module 'jsonwebtoken'`, exécutez :
  npm install jsonwebtoken
- Vérifiez que la table `refresh_tokens` existe bien en base.
- Vérifiez que la variable d'environnement `JWT_SECRET` est définie (sinon valeur par défaut utilisée).
