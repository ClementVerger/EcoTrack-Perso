import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface NotificationAttributes {
  id: number;
  user_id: number;
  type: 'info' | 'alert' | 'reward';
  payload: object;
  status: 'sent' | 'read' | 'failed';
  sent_at?: Date;
  read_at?: Date;
  created_at?: Date;
  updated_at?: Date;
}

interface NotificationCreationAttributes extends Optional<NotificationAttributes, 'id'> {}

export class Notification
  extends Model<NotificationAttributes, NotificationCreationAttributes>
  implements NotificationAttributes {
  // Les propriétés sont définies par Sequelize, inutile de les redéclarer ici pour éviter les warnings
}

export function initNotification(sequelize: Sequelize) {
  Notification.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // L'initialisation et les associations sont gérées dans models/index.ts
      },
      type: {
        type: DataTypes.ENUM('info', 'alert', 'reward'),
        allowNull: false,
      },
      payload: {
        type: DataTypes.JSONB,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('sent', 'read', 'failed'),
        // references: { model: 'users', key: 'id' }, // Commented out to avoid circular dependency
        defaultValue: 'sent',
      },
      sent_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      read_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'notifications',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );
  return Notification;
}
