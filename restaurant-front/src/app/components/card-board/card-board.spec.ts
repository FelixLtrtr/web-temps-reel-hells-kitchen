import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardBoard } from './card-board';
import { OrderService } from '../../shared/services/order.service';
import { Order } from '../../shared/models/order';
import { z } from 'zod';
import { of } from 'rxjs';

describe('CardBoard', () => {
  let component: CardBoard;
  let fixture: ComponentFixture<CardBoard>;
  let orderService: OrderService;

  const orders: Order[] = [
    Order.parse({
      id: 1,
      table: 12,
      meal: ['coca', 'burger', 'cookie'],
      comment: 'allergie aux arachides',
      orderedAt: z.iso.time().parse('12:00:00'),
      statut: 'Ordered',
    }),
    Order.parse({
      id: 2,
      table: 4,
      meal: ['salade', 'eau'],
      comment: 'Sans vinaigrette',
      orderedAt: z.iso.time().parse('12:02:00'),
      statut: 'In progress',
    }),
    Order.parse({
      id: 3,
      table: 7,
      meal: ['pizza', 'jus'],
      comment: '',
      orderedAt: z.iso.time().parse('12:04:00'),
      statut: 'Finished',
    }),
    Order.parse({
      id: 3,
      table: 7,
      meal: ['pizza', 'jus'],
      comment: '',
      orderedAt: z.iso.time().parse('12:04:00'),
      statut: 'Canceled',
    }),
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardBoard],
      providers: [
        {
          provide: OrderService,
          useValue: {
            getAllOrders: () => of(orders),
            updateOrder: (order: Order) => of(order),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CardBoard);
    orderService = TestBed.inject(OrderService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should edit an order and return to its display style after validation', async () => {
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    const editButton = fixture.nativeElement.querySelector('[aria-label="Edit order 1"]') as HTMLButtonElement;
    editButton.click();
    fixture.detectChanges();

    const tableInput = fixture.nativeElement.querySelector('input[aria-label="Table"]') as HTMLInputElement;
    const commentInput = fixture.nativeElement.querySelector('input[aria-label="Commentaire"]') as HTMLInputElement;
    const statusInput = fixture.nativeElement.querySelector('input[aria-label="Statut"]') as HTMLInputElement;
    const itemInput = fixture.nativeElement.querySelector('input[aria-label="Item 1"]') as HTMLInputElement;

    expect(tableInput).toBeTruthy();
    expect(commentInput).toBeTruthy();
    expect(statusInput).toBeTruthy();
    expect(itemInput).toBeTruthy();

    tableInput.value = '8';
    tableInput.dispatchEvent(new Event('input'));
    commentInput.value = 'Sans arachides';
    commentInput.dispatchEvent(new Event('input'));
    statusInput.value = 'In progress';
    statusInput.dispatchEvent(new Event('input'));
    itemInput.value = 'thé';
    itemInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const validateButton = [...fixture.nativeElement.querySelectorAll('button')]
      .find((button: HTMLButtonElement) => button.textContent.trim() === 'Validé') as HTMLButtonElement;
    validateButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('input[aria-label="Table"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('input[aria-label="Commentaire"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('input[aria-label="Statut"]')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Table 8');
    expect(fixture.nativeElement.textContent).toContain('thé');
    expect(fixture.nativeElement.textContent).toContain('Sans arachides');
  });

  it.each([
    ['Ordered', 'bg-amber-200'],
    ['In progress', 'bg-orange-200'],
    ['Finished', 'bg-emerald-200'],
    ['Canceled', 'bg-red-200'],
  ])('should return %s color for status', (status, expectedColor) => {
    expect(component.setStatusColor(status)).toBe(expectedColor);
  });
});
