import { z } from 'zod';
import { OrderStatus } from './order-status.js';

export let OrderDTO = z.object({
  id: z.int(),
  table: z.int(),
  meal: z.array(z.string()),
  comment: z.string(),
  orderedAt: z.iso.time(),
  statut: OrderStatus,
});

export type OrderDTO = z.infer<typeof OrderDTO>;
