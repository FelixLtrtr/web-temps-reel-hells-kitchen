import { OrderEntity } from './order-entity.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import {ItemEntity} from "./item-entity.js";
import {OrderDTO} from "./order.js";
import {z} from "zod";

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>,
  ) {}

  createOrder(orderDTO : OrderDTO): Promise<OrderEntity> {
    const order = new OrderEntity();
    order.num_table = orderDTO.table;
    order.meal = orderDTO.meal.map((item) => {
      const meal = new ItemEntity();
      meal.item = item;
      return meal;
    });
    order.comment = orderDTO.comment;
    order.ordered_at = orderDTO.orderedAt;
    order.status = orderDTO.statut;
    return this.orderRepository.save(order);
  }

  findAllOrders(): Promise<OrderEntity[]> {
    return this.orderRepository.find({
      relations: { meal: true }
    });
  }

  async getAllOrders(): Promise<OrderDTO[]> {
    const orders = await this.findAllOrders();

    return orders.map((order) =>
      OrderDTO.parse({
        id: order.id_command,
        table: order.num_table,
        meal: order.meal.map((meal) => meal.item),
        comment: order.comment ?? z.string().parse(''),
        orderedAt: order.ordered_at,
        statut: order.status,
      }),
    );
  }

  async updateOrder(orderDTO: OrderDTO): Promise<OrderDTO> {
    const updatedOrder = await this.orderRepository.manager.transaction(async (manager) => {
      const orderRepository = manager.getRepository(OrderEntity);
      const order = await orderRepository.findOne({
        where: { id_command: orderDTO.id },
        relations: { meal: true },
      });

      if (!order) {
        throw new NotFoundException(`Commande ${orderDTO.id} non trouvée`);
      }

      if (order.meal.length > 0) {
        await manager.getRepository(ItemEntity).remove(order.meal);
      }

      order.num_table = orderDTO.table;
      order.meal = orderDTO.meal.map((item) => {
        const meal = new ItemEntity();
        meal.item = item;
        return meal;
      });
      order.comment = orderDTO.comment;
      order.status = orderDTO.statut;

      return orderRepository.save(order);
    });

    return OrderDTO.parse({
      id: updatedOrder.id_command,
      table: updatedOrder.num_table,
      meal: updatedOrder.meal.map((item) => item.item),
      comment: updatedOrder.comment ?? '',
      orderedAt: updatedOrder.ordered_at,
      statut: updatedOrder.status,
    });
  }

  async deleteOrder(idOrder: number): Promise<void> {
    await this.orderRepository.delete(idOrder)
  }
}
