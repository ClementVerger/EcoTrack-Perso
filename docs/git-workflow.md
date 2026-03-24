# Git Workflow — EcoTrack

## Convention de branches

- Fonctionnalités : `feature/SPEC-<num>-<slug>`
  - Exemple : `feature/SPEC-13-us-arch-03-mettre-en-place-la-ci-cd-et-la-documentation-api`
- Corrections de bugs : `fix/SPEC-<num>-<slug>`
- Refactoring : `refactor/SPEC-<num>-<slug>`
- Hotfix : `hotfix/<slug>`

## Processus Pull Request

1. Créez une branche à partir de `main` ou `develop`.
2. Commitez régulièrement avec des messages explicites.
3. Ouvrez une PR vers `main` ou `develop`.
4. Remplissez le template PR.
5. Attendez la validation CI/CD (merge bloqué si CI KO).
6. Demandez une review à un membre de l’équipe.
7. Merge uniquement si la CI est verte et la review validée.

## Bonnes pratiques

- Petites PRs, atomiques et faciles à relire.
- Pas de commit de secrets, credentials ou données sensibles.
- Garder la documentation à jour.
- Rebaser régulièrement pour éviter les conflits.
- Utiliser des messages de commit clairs et explicites.
- Supprimer les branches fusionnées.

## Protection de branche

- Merge interdit si la CI échoue (configuré sur GitHub > Settings > Branches).
- 1 review obligatoire avant merge sur `main`.
