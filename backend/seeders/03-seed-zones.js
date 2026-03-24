"use strict";

module.exports = {
  up: async (queryInterface) => {
    // 1. Insérer la zone centrale seule
    const result = await queryInterface.bulkInsert(
      "zones",
      [
        { name: "Zone centrale", geom: null, parent_zone_id: null, created_at: new Date(), updated_at: new Date() },
      ],
      { returning: ["id"] }
    );
    // Gestion des différents formats de retour Sequelize
    let zoneCentraleId;
    if (Array.isArray(result) && result.length > 0) {
      zoneCentraleId = result[0].id || result[0];
    } else if (result && typeof result === 'object' && 'id' in result) {
      zoneCentraleId = result.id;
    } else {
      zoneCentraleId = result;
    }

    // 2. Insérer les quartiers enfants avec le bon parent_zone_id
    await queryInterface.bulkInsert("zones", [
      { name: "Quartier Nord", geom: null, parent_zone_id: zoneCentraleId, created_at: new Date(), updated_at: new Date() },
      { name: "Quartier Sud", geom: null, parent_zone_id: zoneCentraleId, created_at: new Date(), updated_at: new Date() },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete("zones", null, {});
  },
};
