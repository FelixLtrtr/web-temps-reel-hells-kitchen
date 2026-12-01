import { OrderStatus } from './order-status.js';
import { z } from 'zod';

export let ItemDTO = z.object({
  id_item: z.int(),
  id_command: z.int(),
  item: z.string(),
});

export type ItemDTO = z.infer<typeof ItemDTO>;
