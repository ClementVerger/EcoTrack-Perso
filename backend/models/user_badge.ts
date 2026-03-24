// L'initialisation et les associations sont gérées dans models/index.ts
import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface UserBadgeAttributes {
  id: number;
  user_id: number;
  badge_id: number;
  awarded_at: Date;
  created_at?: Date;
}

interface UserBadgeCreationAttributes extends Optional<UserBadgeAttributes, 'id'> {}

export class UserBadge
  extends Model<UserBadgeAttributes, UserBadgeCreationAttributes>
  implements UserBadgeAttributes
{
  public id!: number;
  public user_id!: number;
  public badge_id!: number;
  public awarded_at!: Date;
  public readonly created_at!: Date;
}

export function initUserBadge(sequelize: Sequelize) {
  UserBadge.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
      },
      badge_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'badges', key: 'id' },
      },
      awarded_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      created_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'user_badges',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false,
    },
  );
  return UserBadge;
}
