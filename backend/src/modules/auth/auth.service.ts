import { User, Role } from '../../../models';
import * as refreshTokenRepository from './refreshToken.repository.js';
import bcrypt from 'bcryptjs';
import { UnauthorizedError } from '../../shared/errors/index.js';
import { signJwt } from '../../shared/utils/jwt.js';
import { v4 as uuidv4 } from 'uuid';
import type { LoginInput } from './auth.validator.js';

const ACCESS_TOKEN_EXPIRES_IN = 3600; // 1h

export async function login(input: LoginInput) {
  // Recherche utilisateur par email avec le rôle
  const user = await User.findOne({
    where: { email: input.email },
    include: [{ model: Role, attributes: ['name'] }],
  });
  // Ne jamais révéler si l’email existe ou non
  if (!user || !user.is_active || !user.Role) {
    throw new UnauthorizedError('Identifiants invalides');
  }
  // Vérification du mot de passe
  const valid = await bcrypt.compare(input.password, user.password_hash);
  if (!valid) {
    throw new UnauthorizedError('Identifiants invalides');
  }
  // Génération JWT
  const payload = { sub: user.id, role: user.Role.name };
  const accessToken = signJwt(payload, { expiresIn: ACCESS_TOKEN_EXPIRES_IN });
  // Génération refresh token
  const refreshToken = uuidv4();
  await refreshTokenRepository.save({
    userId: user.id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 30 * 24 * 3600 * 1000), // 30 jours
  });
  // Audit log (à compléter selon infra log)
  // logEvent('auth.login.success', { userId: user.id, ip: ... })
  return {
    access_token: accessToken,
    refresh_token: refreshToken,
    expires_in: ACCESS_TOKEN_EXPIRES_IN,
    user: {
      id: user.id,
      role: user.Role.name,
    },
  };
}
