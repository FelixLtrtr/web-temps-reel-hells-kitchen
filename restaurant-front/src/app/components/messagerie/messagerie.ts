import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageData, MessageInput } from '../../shared/models/message';
import { UserService } from '../../shared/services/user.service';
import { MessageService } from '../../shared/services/message.service';
import { Subscription } from 'rxjs';
import { PublicUser } from '../../shared/models/user';
import { z } from 'zod';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './messagerie.html',
})
export class Messagerie {
  private readonly userService = inject(UserService);
  private messageService = inject(MessageService);
  protected user: PublicUser | null = this.userService.currentUser();

  protected listeMessages = signal<MessageData[]>([]);
  private readonly subscriptions = new Subscription();
  protected message = '';

  ngOnInit(): void {
    this.subscriptions.add(
      this.messageService.onNewMessage().subscribe((message) => {
        this.addMessages([message]);
        console.log(message);
      }),
    );

    this.subscriptions.add(
      this.messageService.getMessages().subscribe({
        next: (history) => this.addMessages(history),
        error: (error: unknown) =>
          console.error('Impossible de charger l’historique des messages.', error),
      }),
    );
  }

  private addMessages(incoming: MessageData[]): void {
    this.listeMessages.update((current) => {
      const messagesById = new Map(current.map((message) => [message.idMessage, message]));
      for (const message of incoming) {
        messagesById.set(message.idMessage, message);
      }
      return [...messagesById.values()];
    });
  }

  onSubmit(form: NgForm): void {
    const message = form.value.message;
    if (!message || !this.user) {
      return;
    }

    this.messageService.sendMessage(
      MessageInput.parse({
        idUser: this.user.id,
        userPseudo: this.user.pseudo,
        sendAt: z.iso.time().parse(new Date().toTimeString().slice(0, 8)),
        body: this.message,
      }),
    );

    form.resetForm();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
