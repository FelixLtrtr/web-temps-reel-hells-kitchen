import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {
  protected readonly http = inject(HttpClient);

  public deleteOrderById(idOrder: number): Observable<void> {
    return this.http.delete<void>(`/api/orders/delete/${idOrder}`)
  }

  public createNewOrder(order: Order): Observable<Order> {
    return this.http.post<Order>('/api/orders/create', order)
  }

  public updateOrder(order: Order): Observable<Order> {
    return this.http.put<Order>(`/api/orders/update/${order.id}`, order);
  }
}
