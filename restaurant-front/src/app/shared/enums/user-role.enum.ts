import { z } from 'zod';

export const UserRoleEnum = z.enum(['Serveur', 'Cuisinier', 'Manager']);
export type UserRoleEnum = z.infer<typeof UserRoleEnum>;
