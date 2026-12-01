import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessageEntity } from './message-entity.js';
import { MessageService } from './message.service.js';
import { MessageGateway } from './websocket-gateway.js';
import { MessageController } from './message.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([MessageEntity])],
  controllers: [MessageController],
  providers: [MessageService, MessageGateway],
})
export class ChatModule {}
