import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ZoneAttributes {
  id: number;
  name: string;
  geom?: object;
  parent_zone_id?: number;
  created_at?: Date;
  updated_at?: Date;
}

interface ZoneCreationAttributes extends Optional<ZoneAttributes, 'id'> {}

export class Zone extends Model<ZoneAttributes, ZoneCreationAttributes> implements ZoneAttributes {
  public id!: number;
  public name!: string;
  public geom?: object;
  public parent_zone_id?: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Zone.init(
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
    geom: {
      type: DataTypes.GEOMETRY,
      allowNull: true,
    },
    parent_zone_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'zones', key: 'id' },
    },
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'zones',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
);
