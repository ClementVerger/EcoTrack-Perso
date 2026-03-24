"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("sensor_measures", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      container_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "containers",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      value: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      measured_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
    // Index sur container_id, measured_at DESC
    await queryInterface.addIndex("sensor_measures", ["container_id", { attribute: "measured_at", order: "DESC" }]);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable("sensor_measures");
    await queryInterface.removeIndex("sensor_measures", ["container_id", "measured_at"]);
  },
};
