import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MessageEntity } from './message-entity.js';
import { Message, MessageData, MessageInput } from './message.js';
import { OrderDTO } from '../orders/order.js';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(MessageEntity)
    private messageRepository: Repository<MessageEntity>,
  ) {}

  async createMessage(message: MessageInput): Promise<MessageData> {
    const messageEntity = new MessageEntity();

    messageEntity.id_user = message.idUser;
    messageEntity.user_pseudo = message.userPseudo;
    messageEntity.send_at = message.sendAt;
    messageEntity.body = message.body;

    const savedMessage = await this.messageRepository.save(messageEntity);

    return Message.parse({
      idMessage: savedMessage.id_message,
      idUser: savedMessage.id_user,
      userPseudo: savedMessage.user_pseudo,
      sendAt: savedMessage.send_at,
      body: savedMessage.body,
    });
  }

  findAllMessages(): Promise<MessageEntity[]> {
    return this.messageRepository.find();
  }

  async getAllMessages(): Promise<MessageData[]> {
    const messages = await this.findAllMessages();

    return messages.map((message) =>
      Message.parse({
        idMessage: message.id_message,
        idUser: message.id_user,
        userPseudo: message.user_pseudo,
        body: message.body,
        sendAt: message.send_at,
      }),
    );
  }
}