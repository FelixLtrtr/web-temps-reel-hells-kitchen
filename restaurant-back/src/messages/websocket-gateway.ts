import {
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessageService } from './message.service.js';
import type { MessageInput } from './message.js';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:8082'],
    credentials: true,
  },
})

export class MessageGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly messageService: MessageService) {}

  handleConnection(client: Socket) {
    console.log(`Client connecté : ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client déconnecté : ${client.id}`);
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(@MessageBody() message: MessageInput) {
    const savedMessage = await this.messageService.createMessage(message);

    this.server.emit('newMessage', savedMessage);

    console.log(`Message envoyé`)
    return savedMessage;
  }
}
