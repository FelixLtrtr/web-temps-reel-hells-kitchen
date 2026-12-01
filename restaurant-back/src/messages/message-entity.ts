import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { MessageData } from './message.js';

@Entity('messages')
export class MessageEntity {
  @PrimaryGeneratedColumn()
  id_message: number;

  @Column({ type: 'int' })
  id_user: MessageData['idUser'];

  @Column({ type: 'varchar' })
  user_pseudo: MessageData['userPseudo'];

  @Column({ type: 'time' })
  send_at: MessageData['sendAt'];

  @Column({ type: 'varchar' })
  body: MessageData['body'];
}
