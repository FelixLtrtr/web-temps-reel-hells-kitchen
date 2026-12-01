import { Controller, Get } from '@nestjs/common';
import { MessageService } from './message.service.js';
import { MessageData } from './message.js';

@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Get('getAll')
  findAll(): Promise<MessageData[]> {
    return this.messageService.getAllMessages();
  }
}