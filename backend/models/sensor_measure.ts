import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface SensorMeasureAttributes {
  id: number;
  container_id: number;
  type: string;
  value: number;
  measured_at: Date;
  created_at?: Date;
}

interface SensorMeasureCreationAttributes extends Optional<SensorMeasureAttributes, 'id'> {}

export class SensorMeasure
  extends Model<SensorMeasureAttributes, SensorMeasureCreationAttributes>
  implements SensorMeasureAttributes
{
  public id!: number;
  public container_id!: number;
  public type!: string;
  public value!: number;
  public measured_at!: Date;
  public readonly created_at!: Date;
}

SensorMeasure.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    container_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'containers', key: 'id' },
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    value: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    measured_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    created_at: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'sensor_measures',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  },
);
