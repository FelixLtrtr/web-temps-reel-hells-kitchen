import { inject, Injectable, OnDestroy } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';
import { MessageData, MessageInput } from '../models/message';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root',
})
export class MessageService implements OnDestroy {
  private socket: Socket;
  protected readonly http = inject(HttpClient)

  constructor() {
    this.socket = io('http://localhost:8083', {
      autoConnect: true,
    });
  }

  sendMessage(message: MessageInput): void {
    this.socket.emit('sendMessage', message);
  }

  onNewMessage(): Observable<MessageData> {
    return new Observable<MessageData>((subscriber) => {
      const handler = (message: MessageData) => subscriber.next(message);
      this.socket.on('newMessage', handler);

      return () => {
        this.socket.off('newMessage', handler);
      };
    });
  }

  getMessages(): Observable<MessageData[]> {
    return this.http.get<MessageData[]>(`/api/messages/getAll`);
  }

  ngOnDestroy(): void {
    this.socket.disconnect();
  }
}
