import { z } from 'zod';
import { UserRoleEnum } from './user-role.enum.js';

export const User = z.object({
  pseudo: z.string(),
  password: z.string(),
  role: UserRoleEnum
});

export type User = z.infer<typeof User>;

export const LoginCredentials = User.pick({ pseudo: true, password: true });
export type LoginCredentials = z.infer<typeof LoginCredentials>;

export const UserSchema = User.extend({ id: z.int() });
export type UserData = z.infer<typeof UserSchema>;

export const PublicUser = UserSchema.omit({ password: true });
export type PublicUser = z.infer<typeof PublicUser>;
