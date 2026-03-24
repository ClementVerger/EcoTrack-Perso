// Script simple pour vérifier la présence des routes principales dans la doc OpenAPI
// (à améliorer pour une vraie synchronisation automatique)
const fs = require('fs');
const yaml = require('yamljs');
const path = require('path');

const openapiPath = path.join(__dirname, '../docs/openapi.yaml');
const openapi = yaml.load(openapiPath);

const expectedPaths = ['/auth/login', '/reports', '/containers', '/routes', '/notifications'];
const missing = expectedPaths.filter(p => !openapi.paths[p]);

if (missing.length > 0) {
  console.error('Routes manquantes dans la doc OpenAPI :', missing);
  process.exit(1);
} else {
  console.log('Toutes les routes principales sont documentées dans OpenAPI.');
}
