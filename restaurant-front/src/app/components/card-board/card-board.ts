import { Component, inject, OnDestroy, signal } from '@angular/core';
import { Order } from '../../shared/models/order';
import { OrderService } from '../../shared/services/order.service';
import { OrderStatusEnum } from '../../shared/enums/order-status.enum';
import { UserService } from '../../shared/services/user.service';
import { UserRoleEnum } from '../../shared/enums/user-role.enum';

@Component({
  selector: 'app-card-board',
  imports: [],
  templateUrl: './card-board.html',
})
export class CardBoard implements OnDestroy {
  protected readonly listOrders = signal<Order[]>([]);
  protected readonly noOrders = signal(true);
  protected readonly editingOrder = signal<Order | null>(null);
  private readonly orderService: OrderService = inject(OrderService);
  private eventSource?: EventSource;
  protected readonly OrderStatusEnum = OrderStatusEnum;
  protected currentStatus = signal<string | null>(null)
  protected userService = inject(UserService);

  ngOnInit() {
    this.eventSource = new EventSource('/api/orders/getAll');
    this.eventSource.onmessage = (event) => {
      const orders: Order[] = JSON.parse(event.data);
      this.listOrders.set(orders);
      this.noOrders.set(orders.length === 0);
    };
  }

  ngOnDestroy() {
    this.eventSource?.close();
  }

  setStatusColor(statut: string) {
    switch (statut) {
      case 'Commandé':
        return 'bg-amber-200';
      case 'En préparation':
        return 'bg-orange-200';
      case 'Terminé':
        return 'bg-emerald-200';
      default:
        return 'bg-red-200';
    }
  }

  protected startEditing(order: Order) {
    this.editingOrder.set({ ...order, meal: [...order.meal] });
    this.currentStatus.set(order.statut);
  }

  protected updateEditedField(field: 'table' | 'comment', event: Event) {
    const input = event.target;
    const order = this.editingOrder();
    if (!(input instanceof HTMLInputElement) || !order) return;

    this.editingOrder.set({
      ...order,
      [field]: field === 'table' ? Number(input.value) : input.value,
    });
  }

  protected updateEditedStatus(status: Order['statut']) {
    const order = this.editingOrder();
    if (!order) return;
    this.currentStatus.set(status)
    this.editingOrder.set({
      ...order,
      statut: status,
    });
  }

  protected updateEditedMeal(index: number, event: Event) {
    const input = event.target;
    const order = this.editingOrder();
    if (!(input instanceof HTMLInputElement) || !order) return;

    const meal = [...order.meal];
    meal[index] = input.value;
    this.editingOrder.set({ ...order, meal });
  }

  protected saveOrderChanges() {
    const editedOrder = this.editingOrder();
    if (!editedOrder) return;

    this.orderService.updateOrder(editedOrder).subscribe({
      next: (updatedOrder) => {
        this.listOrders.update((orders) =>
          orders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)),
        );
        this.editingOrder.set(null);
      },
      error: (error) => {
        console.error('Erreur lors de la modification de la commande', error);
      },
    });
  }

  protected deleteOrder(idOrder: number) {
    return this.orderService.deleteOrderById(idOrder).subscribe({
      error(error) {
        console.log('impossible to delete the order ' + idOrder);
      },
    });
  }

  protected readonly UserRoleEnum = UserRoleEnum;
}
