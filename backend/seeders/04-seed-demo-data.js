"use strict";

const bcrypt = require("bcryptjs");

module.exports = {
  up: async (queryInterface) => {
    // Récupère les ids des rôles existants
    const roles = await queryInterface.sequelize.query('SELECT id, name FROM roles;');
    const roleMap = {};
    for (const row of roles[0]) {
      roleMap[row.name] = row.id;
    }

    // Récupère les ids des zones existantes
    const zones = await queryInterface.sequelize.query('SELECT id, name FROM zones;');
    const zoneMap = {};
    for (const row of zones[0]) {
      zoneMap[row.name] = row.id;
    }

    // Comptes utilisateurs de démo
    const password = await bcrypt.hash("demo1234", 8);
    await queryInterface.bulkInsert("users", [
      { email: "citizen@demo.fr", password_hash: password, role_id: roleMap["citizen"], zone_id: zoneMap["Zone centrale"] || zoneMap["Centre-ville"], is_active: true, created_at: new Date(), updated_at: new Date() },
      { email: "agent@demo.fr", password_hash: password, role_id: roleMap["agent"], zone_id: zoneMap["Quartier Nord"], is_active: true, created_at: new Date(), updated_at: new Date() },
      { email: "manager@demo.fr", password_hash: password, role_id: roleMap["manager"], zone_id: zoneMap["Zone centrale"] || zoneMap["Centre-ville"], is_active: true, created_at: new Date(), updated_at: new Date() },
      { email: "admin@demo.fr", password_hash: password, role_id: roleMap["admin"], zone_id: zoneMap["Zone centrale"] || zoneMap["Centre-ville"], is_active: true, created_at: new Date(), updated_at: new Date() },
    ]);

    // Conteneurs
    const containers = [];
    for (let i = 1; i <= 10; i++) {
      containers.push({
        code: `CONT${i.toString().padStart(3, "0")}`,
        type: i % 2 === 0 ? "verre" : "papier",
        location: null,
        zone_id: i <= 4 ? (zoneMap["Zone centrale"] || zoneMap["Centre-ville"]) : i <= 7 ? zoneMap["Quartier Nord"] : zoneMap["Quartier Sud"],
        status: "active",
        installed_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      });
    }
    await queryInterface.bulkInsert("containers", containers);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete("containers", null, {});
    await queryInterface.bulkDelete("users", null, {});
    await queryInterface.bulkDelete("zones", null, {});
    await queryInterface.bulkDelete("roles", null, {});
  },
};
