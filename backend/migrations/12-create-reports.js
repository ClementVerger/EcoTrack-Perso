"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("reports", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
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
        type: Sequelize.ENUM("citizen_full", "agent_anomaly"),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("pending", "in_progress", "resolved", "rejected"),
        allowNull: false,
        defaultValue: "pending",
      },
      description: {
        type: Sequelize.TEXT,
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
      resolved_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
    // Index sur type, status, created_at DESC
    await queryInterface.addIndex("reports", ["type", "status", { attribute: "created_at", order: "DESC" }]);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable("reports");
    await queryInterface.removeIndex("reports", ["type", "status", "created_at"]);
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_reports_type";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_reports_status";');
  },
};
