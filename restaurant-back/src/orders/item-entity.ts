import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { OrderEntity } from './order-entity.js';
import { ItemDTO } from './item.js';

@Entity('items_ordered')
export class ItemEntity {
  @PrimaryGeneratedColumn({ type: 'int' })
  id_item: ItemDTO['id_item'];

  @ManyToOne(() => OrderEntity, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_command', referencedColumnName: 'id_command' })
  id_command: Relation<OrderEntity>;

  @Column({ type: 'varchar', length: 50 })
  item: ItemDTO['item'];
}
