import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import {ItemEntity} from "./item-entity.js";
import { OrderDTO } from './order.js';

@Entity('commands')
export class OrderEntity {
  @PrimaryGeneratedColumn({ type: 'int' })
  id_command: OrderDTO['id'];

  @Column({ type: 'int' })
  num_table: OrderDTO['table'];

  @OneToMany(() => ItemEntity, (itemEntity) => itemEntity.id_command, {
    cascade: ['insert'],
  })
  meal: Relation<ItemEntity[]>;

  @Column({ type: 'varchar', nullable: true })
  comment: OrderDTO['comment'];

  @Column({ type: 'time' })
  ordered_at: OrderDTO['orderedAt'];

  @Column({ type: 'varchar'})
  status: OrderDTO['statut'];
}