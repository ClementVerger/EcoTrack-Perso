import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface ContainerAttributes {
  id: number;
  code: string;
  type: string;
  location?: object;
  zone_id: number;
  status: 'active' | 'inactive' | 'maintenance';
  installed_at?: Date;
  created_at?: Date;
  updated_at?: Date;
}

interface ContainerCreationAttributes extends Optional<ContainerAttributes, 'id'> {}

export class Container
  extends Model<ContainerAttributes, ContainerCreationAttributes>
  implements ContainerAttributes
{
  public id!: number;
  public code!: string;
  public type!: string;
  public location?: object;
  public zone_id!: number;
  public status!: 'active' | 'inactive' | 'maintenance';
  public installed_at?: Date;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

export function initContainer(sequelize: Sequelize) {
  Container.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      location: {
        type: DataTypes.GEOMETRY,
        allowNull: true,
      },
      zone_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'zones', key: 'id' },
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'maintenance'),
        allowNull: false,
        defaultValue: 'active',
      },
      installed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'containers',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );
  return Container;
}
