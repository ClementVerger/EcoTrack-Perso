"use strict";

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert("roles", [
      { name: "admin", description: "Administrateur", created_at: new Date(), updated_at: new Date() },
      { name: "agent", description: "Agent terrain", created_at: new Date(), updated_at: new Date() },
      { name: "citizen", description: "Citoyen", created_at: new Date(), updated_at: new Date() },
      { name: "manager", description: "Manager", created_at: new Date(), updated_at: new Date() },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete("roles", null, {});
  },
};
