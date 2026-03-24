import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface RouteStepAttributes {
  id: number;
  route_id: number;
  order: number;
  container_id: number;
  created_at?: Date;
  updated_at?: Date;
}

interface RouteStepCreationAttributes extends Optional<RouteStepAttributes, 'id'> {}

export class RouteStep
  extends Model<RouteStepAttributes, RouteStepCreationAttributes>
  implements RouteStepAttributes
{
  public id!: number;
  public route_id!: number;
  public order!: number;
  public container_id!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

export function initRouteStep(sequelize: Sequelize) {
  RouteStep.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      route_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'routes', key: 'id' },
      },
      order: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      container_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'containers', key: 'id' },
      },
      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'route_steps',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );
  return RouteStep;
}
