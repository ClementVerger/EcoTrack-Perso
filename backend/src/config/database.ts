import SequelizePkg from 'sequelize';
const { Sequelize } = SequelizePkg;
import { config } from './index.js';

// Création de l'instance Sequelize
const sequelize = new Sequelize(config.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});

export default sequelize;

export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await sequelize.authenticate();
    return true;
  } catch {
    return false;
  }
}
