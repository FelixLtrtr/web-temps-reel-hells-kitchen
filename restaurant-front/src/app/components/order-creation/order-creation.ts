import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Order } from '../../shared/models/order';
import { z } from 'zod';
import { OrderService } from '../../shared/services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-creation',
  imports: [FormsModule],
  templateUrl: './order-creation.html',
})
export class OrderCreation {
  table: number | null = null;
  meal = [''];
  comment: string = '';

  router = inject(Router);

  orderService: OrderService = inject(OrderService);
  addMeal(): void {
    this.meal.push('');
  }
  deleteMeal(item: number): void {
    this.meal.splice(item, 1);
  }

  public onSubmit(form: NgForm) {
    let order: Order = Order.parse({
      id: 0,
      table: this.table,
      meal: this.meal,
      comment: this.comment,
      orderedAt: z.iso.time().parse(new Date().toTimeString().slice(0, 8)),
      statut: 'Commandé',
    });

    this.router.navigate(['tableau-des-commandes']);

    return this.orderService.createNewOrder(order).subscribe({
      error(error) {
        console.log('Impossible de créer la commande');
      },
    });
  }
}
