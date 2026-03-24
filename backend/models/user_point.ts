// L'initialisation et les associations sont gérées dans models/index.ts
import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface UserPointAttributes {
  id: number;
  user_id: number;
  points: number;
  reason?: string;
  created_at?: Date;
}

interface UserPointCreationAttributes extends Optional<UserPointAttributes, 'id'> {}

export class UserPoint
  extends Model<UserPointAttributes, UserPointCreationAttributes>
  implements UserPointAttributes
{
  public id!: number;
  public user_id!: number;
  public points!: number;
  public reason?: string;
  public readonly created_at!: Date;
}

export function initUserPoint(sequelize: Sequelize) {
  UserPoint.init(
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
      points: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      reason: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      created_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'user_points',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false,
    },
  );
  return UserPoint;
}
