import { DataTypes, Model, Optional } from 'sequelize';
// L'initialisation et les associations sont gérées dans models/index.ts

interface CollectionAttributes {
  id: number;
  route_id: number;
  agent_id: number;
  started_at?: Date;
  ended_at?: Date;
  status: 'planned' | 'ongoing' | 'completed';
  created_at?: Date;
  updated_at?: Date;
}

interface CollectionCreationAttributes extends Optional<CollectionAttributes, 'id'> {}

export class Collection
  extends Model<CollectionAttributes, CollectionCreationAttributes>
  implements CollectionAttributes
{
  public id!: number;
  public route_id!: number;
  public agent_id!: number;
  public started_at?: Date;
  public ended_at?: Date;
  public status!: 'planned' | 'ongoing' | 'completed';
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Collection.init(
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
    agent_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    started_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    ended_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('planned', 'ongoing', 'completed'),
      allowNull: false,
      defaultValue: 'planned',
    },
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'collections',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
);
