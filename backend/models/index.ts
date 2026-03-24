import sequelize from '../src/config/database.js';
import { initUser, User } from './user';
import { initRole, Role } from './role';
import { initBadge, Badge } from './badge';
import { initNotification, Notification } from './notification';
import { initReport, Report } from './report';
import { initRoute, Route } from './route';
import { initRouteStep, RouteStep } from './route_step';
import { initUserBadge, UserBadge } from './user_badge';
import { initUserPoint, UserPoint } from './user_point';
import { initRefreshToken, RefreshToken } from './refresh_token';
import { initZone, Zone } from './zone';
import { initContainer, Container } from './container';

// Initialisation des modèles (une seule fois, avec la même instance Sequelize)
initRole(sequelize);
initUser(sequelize);
initBadge(sequelize);
initNotification(sequelize);
initReport(sequelize);
initRoute(sequelize);
initRouteStep(sequelize);
initUserBadge(sequelize);
initUserPoint(sequelize);
initRefreshToken(sequelize);
initZone(sequelize);
initContainer(sequelize);

// Associations
User.belongsTo(Role, { foreignKey: 'role_id' });
User.hasMany(Report, { foreignKey: 'user_id' });
User.hasMany(Notification, { foreignKey: 'user_id' });
User.hasMany(UserBadge, { foreignKey: 'user_id' });
User.hasMany(UserPoint, { foreignKey: 'user_id' });
User.hasMany(RefreshToken, { foreignKey: 'user_id' });

Role.hasMany(User, { foreignKey: 'role_id' });

Report.belongsTo(User, { foreignKey: 'user_id' });

// ... autres associations si besoin

export {
  sequelize,
  User,
  Role,
  Badge,
  Notification,
  Report,
  Route,
  RouteStep,
  UserBadge,
  UserPoint,
  RefreshToken,
  Zone,
  Container,
};
