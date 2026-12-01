import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from '../../shared/services/message.service';
import {UserService} from "../../shared/services/user.service";
import {UserRoleEnum} from "../../shared/enums/user-role.enum";

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './actions.html',
})
export class Actions {
  protected readonly router = inject(Router);
  protected messagesNonLus = signal(false);
  protected actionsOuvertes = signal(false);

  protected messageService = inject(MessageService);
  protected userService = inject(UserService);
  protected readonly UserRoleEnum = UserRoleEnum;

  ngOnInit() {
    this.messageService.onNewMessage().subscribe((message) => {
      if (this.userService.currentUser()?.id !== message.idUser) {
        this.messagesNonLus.set(true);
      }
    });
  }

  basculerActions(): void {
    this.actionsOuvertes.update((ouvertes) => !ouvertes);
  }

  naviguerVersMessagerie(): void {
    this.router.navigateByUrl('/messagerie');
    this.messagesNonLus.set(false);
    this.actionsOuvertes.set(false);
  }
}
