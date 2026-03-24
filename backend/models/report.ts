import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

interface ReportAttributes {
  id: number;
  user_id: number;
  container_id: number;
  type: 'citizen_full' | 'agent_anomaly';
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  description?: string;
  created_at?: Date;
  updated_at?: Date;
  resolved_at?: Date;
}

interface ReportCreationAttributes extends Optional<ReportAttributes, 'id'> {}

export class Report
  extends Model<ReportAttributes, ReportCreationAttributes>
  implements ReportAttributes
{
  public id!: number;
  public user_id!: number;
  public container_id!: number;
  public type!: 'citizen_full' | 'agent_anomaly';
  public status!: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  public description?: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
  public resolved_at?: Date;
}

export function initReport(sequelize: Sequelize) {
  Report.init(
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
      container_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'containers', key: 'id' },
      },
      type: {
        type: DataTypes.ENUM('citizen_full', 'agent_anomaly'),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('pending', 'in_progress', 'resolved', 'rejected'),
        allowNull: false,
        defaultValue: 'pending',
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      created_at: DataTypes.DATE,
      updated_at: DataTypes.DATE,
      resolved_at: DataTypes.DATE,
    },
    {
      sequelize,
      tableName: 'reports',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );
  return Report;
}
