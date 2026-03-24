import { User } from '../../../models';

export async function findByEmail(email: string) {
  return User.findOne({ where: { email } });
}
