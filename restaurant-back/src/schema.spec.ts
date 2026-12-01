import { describe, expect, it } from 'vitest';
import { OrderDTO } from './orders/order.js';

describe('Data schemas', () => {
  it('initializes order dates and rejects fractional table numbers', () => {
    const input = {
      meal: ['Pizza'],
      table: 2,
      waiter: 'Alice',
      statut: 'Commandé',
    };
    expect(OrderDTO.parse(input).orderedAt).toBeInstanceOf(Date);
    expect(OrderDTO.safeParse({ ...input, table: 1.5 }).success).toBe(false);
    expect(OrderDTO.safeParse({ ...input, statut: 'unknown' }).success).toBe(
      false,
    );
  });
});
