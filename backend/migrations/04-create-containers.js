"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("containers", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      code: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      location: {
        type: Sequelize.GEOMETRY,
        allowNull: true,
      },
      zone_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "zones",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      status: {
        type: Sequelize.ENUM("active", "inactive", "maintenance"),
        allowNull: false,
        defaultValue: "active",
      },
      installed_at: {
        type: Sequelize.DATE,
        allowNull: true,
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
    // Index sur zone_id, status
    await queryInterface.addIndex("containers", ["zone_id", "status"]);
    // Index géospatial PostGIS sur location
    await queryInterface.sequelize.query('CREATE INDEX IF NOT EXISTS containers_location_gix ON containers USING GIST (location);');
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable("containers");
    await queryInterface.sequelize.query('DROP INDEX IF EXISTS containers_location_gix;');
    await queryInterface.removeIndex("containers", ["zone_id", "status"]);
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_containers_status";');
  },
};
