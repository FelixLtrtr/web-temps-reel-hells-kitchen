import { Module } from '@nestjs/common';
import { OrderService } from './order.service.js';
import { OrderController } from './order.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from './order-entity.js';
import { ItemEntity } from './item-entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderEntity, ItemEntity])
  ],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}