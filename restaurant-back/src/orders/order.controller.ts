import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Sse,
  MessageEvent, SseSignal
} from '@nestjs/common';
import { OrderService } from './order.service.js';
import { OrderDTO } from './order.js';
import { exhaustMap, finalize, map, Observable, timer } from 'rxjs';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post('create')
  createOrder(@Body() order: OrderDTO) {
    return this.orderService.createOrder(OrderDTO.parse(order));
  }

  @Sse('getAll')
  async getAllMessages(@SseSignal() signal: AbortSignal): Promise<Observable<MessageEvent>> {
    return timer(0, 1000).pipe(
      exhaustMap(() => this.orderService.getAllOrders()),
      map((orders) => ({ data: orders })),
      finalize(() => {
        console.log('client SSE déconnecté')
      })
    );
  }

  @Delete('delete/:id')
  deleteOrder(@Param('id', ParseIntPipe) idOrder: number) {
    return this.orderService.deleteOrder(idOrder);
  }

  @Put('update/:id')
  updateOrder(
    @Param('id', ParseIntPipe) idOrder: number,
    @Body() order: Omit<OrderDTO, 'id'>,
  ) {
    return this.orderService.updateOrder(
      OrderDTO.parse({ ...order, id: idOrder }),
    );
  }
}