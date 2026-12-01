import { z } from 'zod';

export const OrderStatus = z.enum(['Commandé', 'En préparation', 'Annulée', 'Terminé'])