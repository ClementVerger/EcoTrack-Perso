"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("zones", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      geom: {
        type: Sequelize.GEOMETRY,
        allowNull: true,
      },
      parent_zone_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: "zones",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
    // Index géospatial PostGIS sur geom
    await queryInterface.sequelize.query('CREATE INDEX IF NOT EXISTS zones_geom_gix ON zones USING GIST (geom);');
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable("zones");
    await queryInterface.sequelize.query('DROP INDEX IF EXISTS zones_geom_gix;');
  },
};
