import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface BadgeAttributes {
  id: number;
  name: string;
  description?: string;
  icon?: string;
  criteria?: object;
  created_at?: Date;
  updated_at?: Date;
}

interface BadgeCreationAttributes extends Optional<BadgeAttributes, 'id'> {}

export class Badge
  extends Model<BadgeAttributes, BadgeCreationAttributes>
  implements BadgeAttributes
{
  public id!: number;
  public name!: string;
  public description?: string;
  public icon?: string;
  public criteria?: object;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

export function initBadge(sequelize: Sequelize) {
  Badge.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      icon: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      criteria: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'badges',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );
  return Badge;
}
