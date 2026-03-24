import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface RouteAttributes {
  id: number;
  name: string;
  zone_id: number;
  created_at?: Date;
  updated_at?: Date;
}

interface RouteCreationAttributes extends Optional<RouteAttributes, 'id'> {}

export class Route
  extends Model<RouteAttributes, RouteCreationAttributes>
  implements RouteAttributes
{
  public id!: number;
  public name!: string;
  public zone_id!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

export function initRoute(sequelize: Sequelize) {
  Route.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      zone_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'zones', key: 'id' },
      },
      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'routes',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );
  return Route;
}
