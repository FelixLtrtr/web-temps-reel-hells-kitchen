import { z } from 'zod';
import { OrderStatusEnum } from '../enums/order-status.enum';

export let Order = z.object({
  id: z.int(),
  table: z.int(),
  meal: z.array(z.string()),
  comment: z.string(),
  orderedAt: z.iso.time(),
  statut: OrderStatusEnum,
});

export type Order = z.infer<typeof Order>;
