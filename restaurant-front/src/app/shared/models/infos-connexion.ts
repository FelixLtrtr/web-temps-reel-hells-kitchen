import { UserRoleEnum } from '../enums/user-role.enum';
import { z } from 'zod';

export let User = z.object({
  firstName: z.string(),
  lastName: z.string(),
  password: z.string(),
  role: UserRoleEnum,
});
