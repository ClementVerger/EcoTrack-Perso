import { v4 as uuidv4 } from 'uuid';
import { RefreshToken } from '../../../models';

export async function save({
  userId,
  token,
  expiresAt,
}: {
  userId: number;
  token: string;
  expiresAt: Date;
}) {
  return RefreshToken.create({
    id: uuidv4(),
    user_id: userId,
    token,
    expires_at: expiresAt,
    revoked: false,
  });
}
