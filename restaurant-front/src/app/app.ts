import { Component, computed, inject } from '@angular/core';
import { Header } from './components/header/header';
import { Actions } from './components/actions/actions';
import { RouterOutlet } from '@angular/router';
import { UserService } from './shared/services/user.service';

@Component({
  selector: 'app-root',
  imports: [Header, Actions, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  private readonly userService = inject(UserService);
  protected readonly username = computed(
    () => this.userService.currentUser()?.pseudo ?? 'Utilisateur',
  );
  protected readonly status = computed(
    () => this.userService.currentUser()?.role ?? 'Non connecté',
  );
}
