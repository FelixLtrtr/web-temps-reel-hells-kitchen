import { z } from 'zod';

export const OrderStatusEnum = z.enum(['Commandé', 'En préparation', 'Annulée', 'Terminé']);
export type OrderStatusEnum = z.infer<typeof OrderStatusEnum>;
