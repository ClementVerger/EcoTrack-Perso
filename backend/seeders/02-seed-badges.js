"use strict";

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert("badges", [
      { name: "eco_citizen", description: "Premier signalement", icon: "eco_citizen.png", criteria: JSON.stringify({ reports: 1 }), created_at: new Date(), updated_at: new Date() },
      { name: "collector", description: "10 collectes réalisées", icon: "collector.png", criteria: JSON.stringify({ collections: 10 }), created_at: new Date(), updated_at: new Date() },
      { name: "iot_master", description: "100 mesures IoT envoyées", icon: "iot_master.png", criteria: JSON.stringify({ sensor_measures: 100 }), created_at: new Date(), updated_at: new Date() },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete("badges", null, {});
  },
};
