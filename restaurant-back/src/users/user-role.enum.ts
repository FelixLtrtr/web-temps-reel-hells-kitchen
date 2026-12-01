import { z } from 'zod';

export const UserRoleEnum = z.enum(['Serveur', 'Cuisinier', 'Manager']);
