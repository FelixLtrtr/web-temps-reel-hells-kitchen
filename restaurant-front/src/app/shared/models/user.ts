import { z } from 'zod';
import { UserRoleEnum } from '../enums/user-role.enum';

export const User = z.object({
  pseudo: z.string(),
  password: z.string(),
  role: UserRoleEnum
});

export type User = z.infer<typeof User>
export const PublicUser = User.extend({ id: z.int() }).omit({ password: true });
export type PublicUser = z.infer<typeof PublicUser>;
